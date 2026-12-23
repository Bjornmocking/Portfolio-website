// Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DEFAULT_PROPERTY, PLAYGROUND_TEXT, PRESETS, SEEKERS } from '../content/playground-data';
import { areaPoints, biggestDrop, budgetPoints, contactFactor, districtPoints, highlights, movesBetween, placesOf, rankSeekers, scoreSeeker } from './matchscore';
import type { Property, Seeker } from './matchscore';

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `expected ${expected}, got ${actual}`);

const seeker: Seeker = {
  id: 'test', name: 'Test', uses: ['winkel'], minArea: 100, maxArea: 200, budget: 1000, districts: ['Noord'], weeksSinceContact: 26,
};
const property: Property = { use: 'winkel', area: 150, rent: 1000, district: 'Noord' };

describe('hard requirement', () => {
  it('drops a seeker with another use, however well the rest fits', () => {
    assert.equal(scoreSeeker({ ...property, use: 'horeca' }, seeker, false), null);
    const { matches, rejected } = rankSeekers({ ...property, use: 'horeca' }, [seeker], false);
    assert.equal(matches.length, 0);
    assert.deepEqual(rejected, [seeker]);
  });
  it('keeps a seeker that accepts several uses', () => {
    assert.ok(scoreSeeker({ ...property, use: 'horeca' }, { ...seeker, uses: ['winkel', 'horeca'] }, false));
  });
});

describe('area', () => {
  it('is full on and inside the edges of the range', () => {
    for (const area of [100, 150, 200]) near(areaPoints(area, 100, 200), 40);
  });
  it('falls evenly to 0 at 30% below and above', () => {
    near(areaPoints(85, 100, 200), 20);
    near(areaPoints(230, 100, 200), 20);
    near(areaPoints(70, 100, 200), 0);
    near(areaPoints(260, 100, 200), 0);
  });
  it('is just above 0 before the limit and never negative after it', () => {
    assert.ok(areaPoints(71, 100, 200) > 0);
    assert.ok(areaPoints(259, 100, 200) > 0);
    assert.equal(areaPoints(10, 100, 200), 0);
    assert.equal(areaPoints(900, 100, 200), 0);
  });
});

describe('budget', () => {
  it('is full up to and including the budget', () => {
    near(budgetPoints(500, 1000), 40);
    near(budgetPoints(1000, 1000), 40);
  });
  it('falls evenly to 0 at 30% above and stays 0', () => {
    near(budgetPoints(1150, 1000), 20);
    assert.ok(budgetPoints(1299, 1000) > 0);
    near(budgetPoints(1300, 1000), 0);
    assert.equal(budgetPoints(5000, 1000), 0);
  });
});

describe('district', () => {
  it('gives 20 for a wanted, 10 for an adjacent and 0 for another district', () => {
    assert.equal(districtPoints('Noord', ['Noord']), 20);
    assert.equal(districtPoints('Oost', ['Noord']), 10);
    assert.equal(districtPoints('Zuid', ['Noord']), 0);
  });
  it('uses the best of several wanted districts', () => {
    assert.equal(districtPoints('Zuid', ['Noord', 'Zuid']), 20);
  });
});

describe('contact factor', () => {
  it('falls evenly from 1 at 0 weeks to 0.6 at 26 weeks and stays there', () => {
    near(contactFactor(0), 1);
    near(contactFactor(13), 0.8);
    near(contactFactor(26), 0.6);
    near(contactFactor(100), 0.6);
  });
  it('only counts when the switch is on', () => {
    assert.equal(scoreSeeker(property, seeker, false)?.score, 100);
    assert.equal(scoreSeeker(property, seeker, true)?.score, 60);
  });
});

describe('moves', () => {
  const before = new Map([['a', 1], ['b', 2], ['c', 3], ['d', 4]]);
  const after = new Map([['c', 1], ['a', 2], ['b', 3], ['e', 4]]);
  it('tells who goes up, down, in and out', () => {
    assert.deepEqual(Object.fromEntries(movesBetween(before, after)), {
      c: { kind: 'up', places: 2 }, a: { kind: 'down', places: 1 }, b: { kind: 'down', places: 1 }, e: { kind: 'in' }, d: { kind: 'out' },
    });
  });
  it('names the biggest climber and faller, and nobody when nothing changes', () => {
    assert.equal(highlights(before, after).up, 'c');
    assert.deepEqual(highlights(before, before), {});
  });
});

describe('playground content', () => {
  it('has examples with another best match each, all with a high score', () => {
    const best = PRESETS.map((p) => rankSeekers(p.property, SEEKERS, false).matches[0]);
    assert.equal(new Set(best.map((m) => m.seeker.id)).size, PRESETS.length);
    assert.ok(best.every((m) => m.score >= 90));
    assert.deepEqual(DEFAULT_PROPERTY, PRESETS[0].property);
  });
  it('names a climber and a faller for every step between two examples', () => {
    const places = PRESETS.map((p) => placesOf(rankSeekers(p.property, SEEKERS, false).matches));
    for (const from of places) for (const to of places) {
      if (from === to) continue;
      const { up, down } = highlights(from, to);
      assert.ok(up && down);
    }
  });
  it('starts with a seeker that clearly drops once the last contact counts', () => {
    assert.deepEqual(biggestDrop(DEFAULT_PROPERTY, SEEKERS), { name: 'Bladgroen & Blunder', from: 2, to: 4 });
  });
  it('shows matches and rejected seekers for every use', () => {
    for (const use of ['winkel', 'horeca', 'kantoor'] as const) {
      const { matches, rejected } = rankSeekers({ ...DEFAULT_PROPERTY, use }, SEEKERS, false);
      assert.ok(matches.length >= 3 && rejected.length >= 3, use);
      assert.equal(matches.length + rejected.length, SEEKERS.length);
    }
  });
  it('explains every match in exactly one sentence', () => {
    for (const countContact of [false, true]) {
      for (const m of rankSeekers(DEFAULT_PROPERTY, SEEKERS, countContact).matches) {
        const text = PLAYGROUND_TEXT.explain(m, DEFAULT_PROPERTY);
        assert.match(text, /^[A-Z][^.]*\.$/);
      }
    }
  });
});
