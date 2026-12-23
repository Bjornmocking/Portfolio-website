// Run with: npm test
import assert from 'node:assert/strict';
import { it } from 'node:test';
import { periodParts, shortPeriod } from './period';

it('shortens the period of a sprint for the column heads', () => {
  assert.equal(shortPeriod('15 oktober t/m 4 november 2026'), '15 okt t/m 4 nov');
  assert.equal(shortPeriod('3 t/m 15 december 2026'), '3 t/m 15 dec');
  assert.equal(shortPeriod('Week 1 t/m 2'), 'Week 1 t/m 2');
  assert.deepEqual(periodParts('19 november t/m 2 december 2026'), ['19 nov', '2 dec']);
  assert.deepEqual(periodParts('4 t/m 18 november 2026'), ['4 nov', '18 nov']);
  assert.deepEqual(periodParts('Week 1 t/m 2'), ['Week 1', '2']);
});
