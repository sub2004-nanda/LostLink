// Run with the server up: node scripts/test-flow.mjs
import assert from 'node:assert/strict';

const api = process.env.API_URL || 'http://localhost:5000/api';
async function call(expected, method, path, token, body) {
  const res = await fetch(api + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const data = res.status === 204 ? {} : await res.json();
  assert.equal(res.status, expected, `${method} ${path}: ${JSON.stringify(data)}`);
  console.log('PASS', expected, method, path.split('?')[0]);
  return data;
}
const signup = async (name) =>
  (await call(201, 'POST', '/auth/register', null, { name, email: `${name}${Date.now()}@example.com`, password: 'test-password-123' })).token;

const finder = await signup('finder');
const owner = await signup('owner');
const base = { category: 'Wallet', location: 'Library', date: new Date().toISOString().slice(0, 10), description: 'Test wallet report' };
const found = (await call(201, 'POST', '/items', finder, { ...base, type: 'found', name: 'leather wallet', hiddenDetail: 'red sticker' })).item;
const lost = (await call(201, 'POST', '/items', owner, { ...base, type: 'lost', name: 'black leather wallet' })).item;
await call(400, 'POST', '/items', owner, { type: 'lost' });
const search = await call(200, 'GET', '/items?q=leather&category=Wallet&location=Library');
assert.ok(search.items.some((i) => i._id === found._id));
assert.ok(search.items.every((i) => !('hiddenDetail' in i)));
assert.equal((await call(200, 'GET', `/items/${found._id}`, owner)).item.hiddenDetail, undefined);
await call(403, 'PATCH', `/items/${found._id}`, owner, { name: 'hijacked' });
const { matches } = await call(200, 'GET', `/items/${lost._id}/matches`, owner);
assert.ok(matches.some((m) => m.item._id === found._id && m.score >= 70));
await call(403, 'POST', `/items/${found._id}/claims`, finder, { proof: 'This is my own report' });
const { claim } = await call(201, 'POST', `/items/${found._id}/claims`, owner, { proof: 'It has a red sticker inside' });
await call(409, 'POST', `/items/${found._id}/claims`, owner, { proof: 'Sending a second claim' });
await call(403, 'GET', `/claims/${claim._id}/contact`, owner);
await call(403, 'PATCH', `/claims/${claim._id}`, owner, { status: 'approved' });
await call(200, 'PATCH', `/claims/${claim._id}`, finder, { status: 'approved' });
await call(200, 'GET', `/claims/${claim._id}/contact`, owner);
await call(200, 'PATCH', `/items/${found._id}/status`, finder, { status: 'returned' });
assert.equal((await call(200, 'GET', '/stats', finder)).mine.returned, 1);
await call(204, 'DELETE', `/items/${found._id}`, finder);
await call(204, 'DELETE', `/items/${lost._id}`, owner);
console.log('All checks passed. Two test users remain in the database.');
