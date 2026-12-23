const pairs = (text) =>
  text.toLowerCase().split(/\s+/).flatMap((w) => Array.from({ length: Math.max(w.length - 1, 0) }, (_, i) => w.slice(i, i + 2)));

export function similarity(a, b) {
  const left = pairs(a);
  const right = pairs(b);
  const total = left.length + right.length;
  let shared = 0;
  for (const pair of left) {
    const i = right.indexOf(pair);
    if (i >= 0) {
      shared += 1;
      right.splice(i, 1);
    }
  }
  return total ? (2 * shared) / total : 0;
}

export function score(a, b) {
  const [lost, found] = a.type === 'lost' ? [a, b] : [b, a];
  if (lost.date - found.date > 864e5) return 0;
  return Math.round(similarity(a.name, b.name) * 50) +
    (a.category === b.category ? 30 : 0) + (a.location === b.location ? 20 : 0);
}
