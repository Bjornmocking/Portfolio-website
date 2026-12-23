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

/** A place that stays free of labels. A soft one may be covered when a label has no other spot nearby. */
export type Blocked = Rect & { soft?: boolean };

const overlaps = (a: Rect, b: Rect, gap: number) =>
  a.left < b.right + gap && b.left < a.right + gap && a.top < b.bottom + gap && b.top < a.bottom + gap;

const contains = (r: Rect, x: number, y: number) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;

/**
 * Places labels in order of importance; `blocked` stays free. A label without a free spot around its dot is left
 * out, unless `all` is set: then it gets the closest free spot in the area.
 */
export function placeLabels(items: LabelItem[], area: { width: number; height: number }, blocked: Blocked[] = [], all = false, gap = 3): Map<string, Rect> {
  const placed = new Map<string, Rect>();
  const hard = blocked.filter((b) => !b.soft);
  const free = (rect: Rect, strict: boolean) => ![...(strict ? blocked : hard), ...placed.values()].some((other) => overlaps(rect, other, gap));
  for (const { id, x, y, r, width, height } of items) {
    const left = Math.min(Math.max(x - width / 2, 0), area.width - width);
    const spots = [
      { left, top: y + r + 3 },
      { left, top: y - r - 3 - height },
      { left: x + r + 5, top: y - height / 2 },
      { left: x - r - 5 - width, top: y - height / 2 },
    ];
    const at = (spot: { left: number; top: number }): Rect => ({ ...spot, right: spot.left + width, bottom: spot.top + height });
    const beside = (strict: boolean) =>
      spots.map(at).find((rect) => rect.left >= 0 && rect.right <= area.width && rect.top >= 0 && rect.bottom <= area.height && free(rect, strict));
    const nearest = (strict: boolean, within: number) => {
      let best: Rect | undefined;
      let closest = within;
      for (let top = 0; top + height <= area.height; top += 4) {
        for (let l = 0; l + width <= area.width; l += 6) {
          const away = Math.hypot(l + width / 2 - x, (top + height / 2 - y) * 1.5);
          if (away >= closest) continue;
          const rect = at({ left: l, top });
          if (free(rect, strict)) [best, closest] = [rect, away];
        }
      }
      return best;
    };
    const found = beside(true) ?? (all ? (nearest(true, 80) ?? beside(false) ?? nearest(false, Infinity)) : undefined);
    if (found) placed.set(id, found);
  }
  return placed;
}

export interface Dot {
  id: string;
  x: number;
  y: number;
  /** Towards the viewer is positive. */
  z: number;
  r: number;
}

/**
 * The dot at a point on the screen: a dot under the pointer first, then a label, then the nearest dot within `reach`.
 * A dot that is partly covered by one in front of it does not count, so nobody picks the wrong one by accident.
 */
export function pickDot(dots: Dot[], labels: Map<string, Rect>, x: number, y: number, reach: number): string | null {
  const open = dots.filter((d) => !dots.some((f) => f.z > d.z && Math.hypot(f.x - d.x, f.y - d.y) < f.r + d.r));
  const away = (d: Dot) => Math.max(Math.hypot(d.x - x, d.y - y) - d.r, 0);
  const under = open.filter((d) => away(d) === 0).sort((a, b) => b.z - a.z)[0];
  if (under) return under.id;
  const named = open.find((d) => labels.has(d.id) && contains(labels.get(d.id)!, x, y));
  if (named) return named.id;
  const near = open.filter((d) => away(d) <= reach).sort((a, b) => away(a) - a.z * 2 - (away(b) - b.z * 2))[0];
  return near?.id ?? null;
}
