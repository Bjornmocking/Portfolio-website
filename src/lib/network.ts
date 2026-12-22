/**
 * Deterministic layout of the project network: a tiny force simulation that starts on a circle,
 * runs to rest and is then fitted into the box. Labels are HTML with a fixed pixel size, so the box
 * is as narrow as the network is ever shown; wider screens only stretch it horizontally.
 */
export const NETWORK_BOX = { width: 576, height: 460 };

/** Pixel sizes that ProjectNetwork.tsx uses to draw a node. */
export const NODE_SIZE = {
  /** Height of the hit area around the dot; the node position is its centre. */
  dot: 44,
  labelWidth: 168,
  lineHeight: 20,
  /** Average width of one character in the 14px label. */
  charWidth: 7.6,
};

const MARGIN = 8;
const GAP = 12;

export interface NetworkNode {
  id: string;
  label: string;
}

export interface NetworkEdge {
  from: string;
  to: string;
}

export interface Point {
  id: string;
  x: number;
  y: number;
}

export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Greedy wrap on spaces and hyphens, like the browser does. */
function labelSize(label: string): { width: number; lines: number } {
  const max = Math.floor(NODE_SIZE.labelWidth / NODE_SIZE.charWidth);
  const parts = label.match(/[^\s-]+[\s-]*/g) ?? [label];
  const lines = [''];
  for (const part of parts) {
    const line = lines[lines.length - 1];
    if (line && (line + part).trimEnd().length > max) lines.push(part);
    else lines[lines.length - 1] = line + part;
  }
  const longest = Math.max(...lines.map((l) => l.trimEnd().length));
  return { width: Math.min(NODE_SIZE.labelWidth, longest * NODE_SIZE.charWidth), lines: lines.length };
}

/** The space a node takes: the dot plus the label under it. */
export function nodeBox(label: string, x: number, y: number): Box {
  const { width, lines } = labelSize(label);
  const half = Math.max(width, NODE_SIZE.dot) / 2;
  const top = y - NODE_SIZE.dot / 2;
  return { left: x - half, right: x + half, top, bottom: top + NODE_SIZE.dot + lines * NODE_SIZE.lineHeight };
}

export function layoutNetwork(nodes: NetworkNode[], edges: NetworkEdge[]): Point[] {
  const points = nodes.map((node, i) => {
    const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
    return { id: node.id, label: node.label, x: Math.cos(angle) * 200, y: Math.sin(angle) * 200 };
  });
  const byId = new Map(points.map((p) => [p.id, p]));

  // Repulsion between all nodes, springs along the lines, a weak pull to the centre; cools down to rest.
  const STEPS = 400;
  for (let step = 0; step < STEPS; step++) {
    const force = points.map((p) => ({ x: -p.x * 0.02, y: -p.y * 0.02 }));
    points.forEach((a, i) => {
      points.forEach((b, j) => {
        if (i === j) return;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = Math.max(dx * dx + dy * dy, 1);
        force[i].x += (dx / d2) * 3000;
        force[i].y += (dy / d2) * 3000;
      });
    });
    for (const edge of edges) {
      const a = byId.get(edge.from);
      const b = byId.get(edge.to);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const pull = (d - 140) * 0.05;
      for (const [node, sign] of [[a, 1], [b, -1]] as const) {
        const f = force[points.indexOf(node)];
        f.x += (sign * dx * pull) / d;
        f.y += (sign * dy * pull) / d;
      }
    }
    const limit = 12 * (1 - step / STEPS);
    points.forEach((p, i) => {
      const length = Math.hypot(force[i].x, force[i].y) || 1;
      const move = Math.min(length, limit);
      p.x += (force[i].x / length) * move;
      p.y += (force[i].y / length) * move;
    });
  }

  // Keep every node, with its label, inside the box.
  const clamp = (p: (typeof points)[number]) => {
    const box = nodeBox(p.label, p.x, p.y);
    p.x += Math.max(0, MARGIN - box.left) - Math.max(0, box.right - (NETWORK_BOX.width - MARGIN));
    p.y += Math.max(0, MARGIN - box.top) - Math.max(0, box.bottom - (NETWORK_BOX.height - MARGIN));
  };

  // Stretch the result over the whole box.
  for (const axis of ['x', 'y'] as const) {
    const values = points.map((p) => p[axis]);
    const min = Math.min(...values);
    const span = Math.max(...values) - min || 1;
    const size = axis === 'x' ? NETWORK_BOX.width : NETWORK_BOX.height;
    for (const p of points) p[axis] = ((p[axis] - min) / span) * size;
  }
  points.forEach(clamp);

  // Push overlapping nodes apart along the axis that needs the smallest move.
  for (let pass = 0; pass < 200; pass++) {
    let moved = false;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i];
        const b = points[j];
        const boxA = nodeBox(a.label, a.x, a.y);
        const boxB = nodeBox(b.label, b.x, b.y);
        const overlapX = Math.min(boxA.right, boxB.right) - Math.max(boxA.left, boxB.left) + GAP;
        const overlapY = Math.min(boxA.bottom, boxB.bottom) - Math.max(boxA.top, boxB.top) + GAP;
        if (overlapX <= 0 || overlapY <= 0) continue;
        moved = true;
        const axis = overlapX < overlapY ? 'x' : 'y';
        const push = (Math.min(overlapX, overlapY) / 2 + 0.5) * (a[axis] <= b[axis] ? -1 : 1);
        a[axis] += push;
        b[axis] -= push;
        clamp(a);
        clamp(b);
      }
    }
    if (!moved) break;
  }

  return points.map(({ id, x, y }) => ({ id, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }));
}
