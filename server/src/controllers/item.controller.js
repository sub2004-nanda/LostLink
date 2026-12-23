import { matchedData } from 'express-validator';
import Claim from '../models/Claim.js';
import Item from '../models/Item.js';
import { ApiError } from '../utils/ApiError.js';
import { score } from '../utils/matching.js';

export async function findOwnItem(id, user) {
  const item = await Item.findById(id).select('+hiddenDetail');
  if (!item) throw new ApiError(404, 'Item not found');
  if (!item.reportedBy.equals(user._id)) throw new ApiError(403, 'This is not your report');
  return item;
}

export async function listItems(req, res) {
  const { q, page = 1, ...rest } = matchedData(req, { locations: ['query'] });
  const filter = Object.fromEntries(Object.entries(rest).filter(([, v]) => v));
  if (q) {
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: regex }, { description: regex }];
  }
  const limit = 12;
  const [items, total] = await Promise.all([
    Item.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Item.countDocuments(filter),
  ]);
  res.json({ items, page: Number(page), pages: Math.ceil(total / limit) || 1 });
}

export async function myItems(req, res) {
  res.json({ items: await Item.find({ reportedBy: req.user._id }).sort({ createdAt: -1 }) });
}

export async function getItem(req, res) {
  const item = await Item.findById(req.params.id).select('+hiddenDetail').populate('reportedBy', 'name');
  if (!item) throw new ApiError(404, 'Item not found');
  const isOwner = Boolean(item.reportedBy?._id.equals(req.user._id));
  const data = item.toObject();
  if (!isOwner) delete data.hiddenDetail;
  const myClaim = await Claim.findOne({ item: item._id, claimant: req.user._id });
  res.json({ item: data, isOwner, myClaim });
}

export async function createItem(req, res) {
  const item = await Item.create({ ...matchedData(req, { locations: ['body'] }), reportedBy: req.user._id });
  res.status(201).json({ item });
}

export async function updateItem(req, res) {
  const item = await findOwnItem(req.params.id, req.user);
  item.set(matchedData(req, { locations: ['body'] }));
  await item.save();
  res.json({ item });
}

export async function setStatus(req, res) {
  const item = await findOwnItem(req.params.id, req.user);
  item.status = req.body.status;
  await item.save();
  // Reopening withdraws an approval; returning closes pending claims.
  const stale = item.status === 'open' ? 'approved' : 'pending';
  await Claim.updateMany({ item: item._id, status: stale }, { status: 'rejected', decidedAt: new Date() });
  res.json({ item });
}

export async function deleteItem(req, res) {
  const item = await findOwnItem(req.params.id, req.user);
  await Claim.deleteMany({ item: item._id });
  await item.deleteOne();
  res.status(204).end();
}

export async function matches(req, res) {
  const item = await findOwnItem(req.params.id, req.user);
  if (item.status !== 'open') return res.json({ matches: [] });
  const others = await Item.find({
    type: item.type === 'lost' ? 'found' : 'lost',
    status: 'open',
    reportedBy: { $ne: req.user._id },
  }).sort({ createdAt: -1 }).limit(500);
  const found = others
    .map((other) => ({ item: other, score: score(item, other) }))
    .filter((m) => m.score >= 40)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
  res.json({ matches: found });
}

export async function stats(req, res) {
  const count = async (base) => {
    const [total, lost, found, returned] = await Promise.all(
      [{}, { type: 'lost' }, { type: 'found' }, { status: 'returned' }].map((f) => Item.countDocuments({ ...base, ...f })),
    );
    return { total, lost, found, returned };
  };
  res.json({ all: await count({}), mine: await count({ reportedBy: req.user._id }) });
}
