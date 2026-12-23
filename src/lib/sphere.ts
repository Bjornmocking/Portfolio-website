/** Pure maths of the sphere on the home page: fixed places for the nodes, rotation, and labels that never overlap. */
export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface SphereNode {
  id: string;
  /** Projects are kept apart, so their lines spread over the whole sphere. */
  hub: boolean;
}

export interface SphereEdge {
  from: string;
  to: string;
}

/** Even spread of points over a sphere (Fibonacci spiral). */
export function spherePoints(count: number): Vec3[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    return { x: Math.cos(golden * i) * r, y, z: Math.sin(golden * i) * r };
  });
}

/** Small seeded random generator, so the sphere looks the same on every visit. */
function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const distance = (a: Vec3, b: Vec3) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

/** Gives every node a point: swaps places as long as lines get shorter and projects stay apart. */
export function layoutSphere(nodes: SphereNode[], edges: SphereEdge[], swaps = 20000): Map<string, Vec3> {
  const points = spherePoints(nodes.length);
  const index = new Map(nodes.map((n, i) => [n.id, i]));
  const neighbours: number[][] = nodes.map(() => []);
  for (const e of edges) {
    const a = index.get(e.from);
    const b = index.get(e.to);
    if (a === undefined || b === undefined) continue;
    neighbours[a].push(b);
    neighbours[b].push(a);
  }
  const hubs = nodes.flatMap((n, i) => (n.hub ? [i] : []));
  const cost = (i: number) => {
    let sum = 0;
    for (const j of neighbours[i]) sum += distance(points[i], points[j]) ** 2;
    if (nodes[i].hub) for (const j of hubs) if (j !== i) sum += 6 / Math.max(distance(points[i], points[j]), 0.05);
    return sum;
  };
  const next = random(7);
  for (let n = 0; n < swaps; n++) {
    const i = Math.floor(next() * nodes.length);
    const j = Math.floor(next() * nodes.length);
    if (i === j) continue;
    const before = cost(i) + cost(j);
    [points[i], points[j]] = [points[j], points[i]];
    if (cost(i) + cost(j) > before) [points[i], points[j]] = [points[j], points[i]];
  }
  return new Map(nodes.map((n, i) => [n.id, points[i]]));
}

/** Turns a point around the vertical axis (yaw) and then tilts it (pitch). Positive z is towards the viewer. */
export function rotate(p: Vec3, yaw: number, pitch: number): Vec3 {
  const x = p.x * Math.cos(yaw) + p.z * Math.sin(yaw);
  const z = p.z * Math.cos(yaw) - p.x * Math.sin(yaw);
  return { x, y: p.y * Math.cos(pitch) - z * Math.sin(pitch), z: p.y * Math.sin(pitch) + z * Math.cos(pitch) };
}

/** The rotation that brings a point to the front. */
export const facing = (p: Vec3) => ({ yaw: Math.atan2(-p.x, p.z), pitch: Math.atan2(p.y, Math.hypot(p.x, p.z)) });

const CAMERA = 3;
/** Widest point of the sphere on screen, because closer points are drawn further from the centre. */
export const SPREAD = 1 / Math.sqrt(1 - 1 / CAMERA ** 2);
/** Size of a point at this depth, 1 at the centre. */
export const perspective = (z: number) => CAMERA / (CAMERA - z);

export interface LabelItem {
  id: string;
  x: number;
  y: number;
  /** Radius of the dot. */
  r: number;
  width: number;
  height: number;
}

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const overlaps = (a: Rect, b: Rect, gap: number) =>
  a.left < b.right + gap && b.left < a.right + gap && a.top < b.bottom + gap && b.top < a.bottom + gap;

/** Places labels in order of importance. A label without a free spot around its dot is left out; `blocked` stays free. */
export function placeLabels(items: LabelItem[], area: { width: number; height: number }, blocked: Rect[] = [], gap = 3): Map<string, Rect> {
  const placed = new Map<string, Rect>();
  for (const { id, x, y, r, width, height } of items) {
    const left = Math.min(Math.max(x - width / 2, 0), area.width - width);
    const spots = [
      { left, top: y + r + 3 },
      { left, top: y - r - 3 - height },
      { left: x + r + 5, top: y - height / 2 },
      { left: x - r - 5 - width, top: y - height / 2 },
    ];
    for (const spot of spots) {
      const rect = { ...spot, right: spot.left + width, bottom: spot.top + height };
      if (rect.left < 0 || rect.right > area.width || rect.top < 0 || rect.bottom > area.height) continue;
      if ([...blocked, ...placed.values()].some((other) => overlaps(rect, other, gap))) continue;
      placed.set(id, rect);
      break;
    }
  }
  return placed;
}
