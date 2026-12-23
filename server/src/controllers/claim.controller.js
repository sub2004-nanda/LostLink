import Claim from '../models/Claim.js';
import Item from '../models/Item.js';
import { ApiError } from '../utils/ApiError.js';
import { findOwnItem } from './item.controller.js';

export async function createClaim(req, res) {
  const item = await Item.findById(req.params.id);
  if (!item) throw new ApiError(404, 'Item not found');
  if (item.reportedBy.equals(req.user._id)) throw new ApiError(403, 'You cannot claim your own report');
  if (item.status !== 'open') throw new ApiError(409, 'This item is no longer open');
  if (await Claim.exists({ item: item._id, claimant: req.user._id })) {
    throw new ApiError(409, 'You have already sent a claim for this item');
  }
  const claim = await Claim.create({ item: item._id, claimant: req.user._id, proof: req.body.proof });
  res.status(201).json({ claim });
}

export async function itemClaims(req, res) {
  const item = await findOwnItem(req.params.id, req.user);
  res.json({ claims: await Claim.find({ item: item._id }).populate('claimant', 'name').sort({ createdAt: -1 }) });
}

export async function myClaims(req, res) {
  res.json({ claims: await Claim.find({ claimant: req.user._id }).populate('item', 'name type status').sort({ createdAt: -1 }) });
}

export async function decideClaim(req, res) {
  const claim = await Claim.findById(req.params.id);
  if (!claim) throw new ApiError(404, 'Claim not found');
  await findOwnItem(claim.item, req.user);
  if (claim.status !== 'pending') throw new ApiError(409, 'This claim was already decided');

  if (req.body.status === 'approved') {
    // Conditional update: only one claim can take an open item.
    const taken = await Item.findOneAndUpdate({ _id: claim.item, status: 'open' }, { status: 'claimed' });
    if (!taken) throw new ApiError(409, 'This item is no longer open');
    await Claim.updateMany(
      { item: claim.item, _id: { $ne: claim._id }, status: 'pending' },
      { status: 'rejected', decidedAt: new Date() },
    );
  }
  claim.set({ status: req.body.status, decidedAt: new Date() });
  await claim.save();
  res.json({ claim });
}

export async function contacts(req, res) {
  const claim = await Claim.findById(req.params.id).populate('claimant');
  const item = claim && (await Item.findById(claim.item).populate('reportedBy'));
  if (!item) throw new ApiError(404, 'Claim not found');
  const allowed = [claim.claimant, item.reportedBy].some((u) => u._id.equals(req.user._id));
  if (!allowed || claim.status !== 'approved') throw new ApiError(403, 'Contacts are not available');
  const pick = ({ name, email, phone }) => ({ name, email, phone });
  res.json({ reporter: pick(item.reportedBy), claimant: pick(claim.claimant) });
}
