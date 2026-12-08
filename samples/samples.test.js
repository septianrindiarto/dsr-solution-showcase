// Run: node --test samples/samples.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { splitAmount } from './split-amount.js';
import { fillTemplate, unknownTags } from './template-tags.js';
import { groupByCode } from './group-bookings.js';
import { swr, invalidate } from './swr-cache.js';

test('split keeps whole numbers and the exact total', () => {
  const parts = splitAmount(100, [1, 1, 1]);
  assert.deepEqual(parts, [34, 33, 33]);
  assert.equal(parts.reduce((a, b) => a + b, 0), 100);
  assert.deepEqual(splitAmount(0, [5, 5]), [0, 0]);
});

test('template tags', () => {
  const values = { UNIT: 'Toyota Avanza', DATE: '', DESTINATION: 'Bandung' };
  assert.equal(fillTemplate('Rental of {UNIT} on {DATE} to {DESTINATION}', values), 'Rental of Toyota Avanza on - to Bandung');
  assert.deepEqual(unknownTags('{UNIT} {DTAE}', Object.keys(values)), ['DTAE']);
});

test('rows grouped into bookings', () => {
  const g = groupByCode([
    { code: 'B1', price: 500, status: 'confirmed' },
    { code: 'B1', price: 700, status: 'confirmed' },
    { code: 'B2', price: 300, status: 'cancelled' },
  ]);
  assert.equal(g.length, 2);
  assert.equal(g[0].cars, 2);
  assert.equal(g[0].total, 1200);
  assert.equal(g[1].cancelled, true);
});

test('stale-while-revalidate cache', async () => {
  const seen = [];
  await swr('bookings:list', async () => [1], (d) => seen.push(d));
  await swr('bookings:list', async () => [1, 2], (d) => seen.push(d));
  assert.deepEqual(seen, [[1], [1], [1, 2]]);
  invalidate('bookings:');
  const again = [];
  await swr('bookings:list', async () => [3], (d) => again.push(d));
  assert.deepEqual(again, [[3]]);
});
