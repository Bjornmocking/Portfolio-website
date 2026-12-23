// Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { firstSentence, getTotalAchieved, visibleSprints } from '../content/index';
import { buildSlides, buildTimeline } from './presentation';

const sprints = visibleSprints();
const last = sprints[sprints.length - 1];

describe('slides', () => {
  it('follow the fixed order: title, goal, stories, result, evidence, timeline, learned', () => {
    for (const s of sprints) {
      const slides = buildSlides(s);
      const titles = slides.map((x) => x.title);
      assert.equal(slides[0].kind, 'title');
      assert.deepEqual(titles.slice(1), [
        'Doel', ...s.stories.map((x) => x.title), 'Resultaat', ...(s.evidenceLinks.length > 0 ? ['Bewijsstukken'] : []), 'Leeruitkomsten', 'Wat ik leerde',
      ]);
    }
  });
  it('leave out slides without content', () => {
    const slides = buildSlides({ ...last, theme: '', summary: '[AANVULLEN]', result: undefined, evidenceLinks: [], reflection: undefined, stories: [] });
    assert.deepEqual(slides.map((x) => x.kind), ['title', 'timeline']);
  });
  it('only use the first sentence of existing texts', () => {
    const goal = buildSlides(last)[1];
    assert.ok(goal.kind === 'text' && goal.text === firstSentence(last.theme) && last.theme.startsWith(goal.text));
  });
});

describe('timeline', () => {
  it('never contains a sprint after the presented one', () => {
    assert.deepEqual(buildTimeline(3, 3).sprints, [1, 2, 3]);
    assert.deepEqual(buildTimeline(3, 7).sprints, [1, 2, 3]);
  });
  it('counts only the sprints the slider has reached', () => {
    const count = (until: number) =>
      sprints.filter((s) => s.number <= until).reduce((n, s) => n + s.demonstratedOutcomes.length, 0);
    for (const s of sprints) assert.equal(buildTimeline(last.number, s.number).total, count(s.number));
    assert.ok(buildTimeline(3, 1).rows.every((r) => r.cells[1] === null && r.cells[2] === null));
  });
  it('ends at the same total as the rest of the site', () => {
    assert.equal(buildTimeline(last.number, last.number).total, getTotalAchieved());
  });
});
