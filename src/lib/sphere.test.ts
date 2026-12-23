// Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getTechEdges, getTechMapNodes } from '../content/index';
import { facing, layoutSphere, perspective, placeLabels, rotate, spherePoints } from './sphere';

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
