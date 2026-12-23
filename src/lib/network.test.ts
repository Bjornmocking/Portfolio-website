// Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PROJECTS, PROJECT_CONNECTIONS } from '../content/index';
import { NETWORK_BOX, layoutNetwork, nodeBox } from './network';

const nodes = PROJECTS.map((p) => ({ id: p.slug, label: p.title }));
const points = layoutNetwork(nodes, PROJECT_CONNECTIONS);
const boxes = points.map((p, i) => ({ id: p.id, ...nodeBox(nodes[i].label, p.x, p.y) }));

describe('layoutNetwork', () => {
  it('is deterministic', () => {
    assert.deepEqual(layoutNetwork(nodes, PROJECT_CONNECTIONS), points);
  });

  it('places every project on a number', () => {
    assert.deepEqual(points.map((p) => p.id), nodes.map((n) => n.id));
    assert.ok(points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y)));
  });

  it('keeps nodes and labels inside the box', () => {
    for (const b of boxes) {
      assert.ok(b.left >= 0 && b.right <= NETWORK_BOX.width && b.top >= 0 && b.bottom <= NETWORK_BOX.height, b.id);
    }
  });

  it('keeps a minimum distance and does not overlap labels', () => {
    boxes.forEach((a, i) => {
      for (let j = i + 1; j < boxes.length; j++) {
        const b = boxes[j];
        const pair = `${a.id} / ${b.id}`;
        assert.ok(Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y) >= 64, pair);
        assert.ok(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top, pair);
      }
    });
  });
});
