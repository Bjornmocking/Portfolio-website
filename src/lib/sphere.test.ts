// Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getTechEdges, getTechMapNodes } from '../content/index';
import { facing, layoutSphere, perspective, pickDot, placeLabels, rotate, spherePoints } from './sphere';

const nodes = getTechMapNodes().map((n) => ({ id: n.id, hub: n.kind === 'project' }));
const edges = getTechEdges();
const layout = layoutSphere(nodes, edges);

describe('layoutSphere', () => {
  it('is the same on every visit', () => {
    assert.deepEqual([...layoutSphere(nodes, edges)], [...layout]);
  });

  it('gives every node its own point on the sphere', () => {
    const points = [...layout.values()];
    assert.equal(new Set(points.map((p) => `${p.x},${p.y}`)).size, nodes.length);
    for (const p of points) assert.ok(Math.abs(Math.hypot(p.x, p.y, p.z) - 1) < 1e-9);
  });

  it('makes the lines shorter than an unsorted sphere', () => {
    const length = (at: Map<string, { x: number; y: number; z: number }>) =>
      edges.reduce((sum, e) => {
        const [a, b] = [at.get(e.from)!, at.get(e.to)!];
        return sum + Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      }, 0);
    const plain = spherePoints(nodes.length);
    assert.ok(length(layout) < 0.85 * length(new Map(nodes.map((n, i) => [n.id, plain[i]]))));
  });
});

describe('facing', () => {
  it('brings every node to the front', () => {
    for (const p of layout.values()) {
      const { yaw, pitch } = facing(p);
      const front = rotate(p, yaw, pitch);
      assert.ok(Math.abs(front.z - 1) < 1e-9 && Math.abs(front.x) < 1e-9 && Math.abs(front.y) < 1e-9);
    }
  });
});

describe('placeLabels', () => {
  it('never lets labels overlap or leave the area, at any angle and size', () => {
    for (const size of [335, 700]) {
      for (let yaw = 0; yaw < 6.3; yaw += 0.35) {
        const items = nodes.map((n) => {
          const p = rotate(layout.get(n.id)!, yaw, 0.2);
          const k = perspective(p.z);
          return { id: n.id, x: size / 2 + p.x * k * size * 0.42, y: size / 2 + p.y * k * size * 0.42, r: 6, width: 20 + n.id.length * 6, height: 16 };
        });
        const rects = [...placeLabels(items, { width: size, height: size }).values()];
        assert.ok(rects.length > 5);
        rects.forEach((a, i) => {
          assert.ok(a.left >= 0 && a.top >= 0 && a.right <= size && a.bottom <= size);
          for (const b of rects.slice(i + 1)) {
            assert.ok(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
          }
        });
      }
    }
  });
});

describe('placeLabels for a chosen dot', () => {
  it('gives every linked dot a label, also the ones at the back', () => {
    // A phone and a desktop, with the space that the card leaves free.
    for (const [width, height, letter, line] of [[335, 320, 5.9, 14], [320, 310, 5.9, 14], [800, 600, 7.2, 17]]) {
      const radius = Math.min(width * 0.42, height * 0.42);
      for (const node of getTechMapNodes()) {
        const ids = new Set([node.id, ...edges.flatMap((e) => (e.from === node.id ? [e.to] : e.to === node.id ? [e.from] : []))]);
        const { yaw, pitch } = facing(layout.get(node.id)!);
        const items = getTechMapNodes().filter((n) => ids.has(n.id)).map((n) => {
          const p = rotate(layout.get(n.id)!, yaw, pitch);
          const k = perspective(p.z);
          return { id: n.id, x: width / 2 + p.x * k * radius, y: height / 2 + p.y * k * radius, r: 6, width: n.label.length * letter, height: line };
        });
        const dots = items.map(({ x, y, r }) => ({ left: x - r, top: y - r, right: x + r, bottom: y + r, soft: true }));
        const rects = [...placeLabels(items, { width, height }, dots, true).values()];
        assert.equal(rects.length, items.length, `${node.label} on ${width}px`);
        rects.forEach((a, i) => {
          assert.ok(a.left >= 0 && a.top >= 0 && a.right <= width && a.bottom <= height);
          for (const b of rects.slice(i + 1)) assert.ok(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
        });
      }
    }
  });
});

describe('pickDot', () => {
  const front = { id: 'front', x: 100, y: 100, z: 0.8, r: 9 };
  const back = { id: 'back', x: 110, y: 100, z: -0.8, r: 5 };
  const none = new Map();

  it('never picks a dot that has another one in front of it', () => {
    for (let x = 80; x < 130; x += 1) assert.notEqual(pickDot([back, front], none, x, 100, 14), 'back');
    assert.equal(pickDot([back, front], none, 113, 100, 14), 'front');
  });

  it('picks a dot at the back when nothing covers it', () => {
    assert.equal(pickDot([{ ...back, x: 160 }, front], none, 160, 100, 14), 'back');
  });

  it('reaches further than the dot itself, but not everywhere', () => {
    assert.equal(pickDot([front], none, 120, 100, 14), 'front');
    assert.equal(pickDot([front], none, 130, 100, 14), null);
  });

  it('picks a dot by its label', () => {
    const labels = new Map([['front', { left: 60, top: 130, right: 140, bottom: 147 }]]);
    assert.equal(pickDot([front], labels, 65, 140, 14), 'front');
  });
});
