// Split an amount over weighted parts so the parts are whole numbers and always
// add up to the exact total (largest-remainder method). Used when one charge has
// to be shown across several invoice lines without a rounding difference.

/**
 * @param {number} amount   whole amount to split (e.g. rupiah)
 * @param {number[]} weights relative size of each part
 * @returns {number[]} whole parts, same order as weights, summing to amount
 */
export function splitAmount(amount, weights) {
  const total = weights.reduce((sum, w) => sum + w, 0);
  if (!amount || !total) return weights.map(() => 0);
  const exact = weights.map((w) => (amount * w) / total);
  const parts = exact.map(Math.floor);
  let left = amount - parts.reduce((sum, p) => sum + p, 0);
  // Hand the leftover units to the parts that lost the most to rounding.
  exact
    .map((x, i) => ({ i, rest: x - Math.floor(x) }))
    .sort((a, b) => b.rest - a.rest)
    .forEach(({ i }) => { if (left > 0) { parts[i] += 1; left -= 1; } });
  return parts;
}
