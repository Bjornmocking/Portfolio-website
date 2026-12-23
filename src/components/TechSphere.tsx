import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Link } from 'react-router';
import { Pause, Play, X } from 'lucide-react';
import { TECH_MAP_TEXT as TEXT, firstSentence, getProject, getTechEdges, getTechKind, getTechMapNodes } from '../content/index';
import type { TechKind, TechMapNode } from '../content/index';
import type { Blocked, Rect } from '../lib/sphere';
import { SPREAD, facing, layoutSphere, perspective, pickDot, placeLabels, rotate } from '../lib/sphere';

const NODES = getTechMapNodes();
const EDGES = getTechEdges();
const LAYOUT = layoutSphere(
  NODES.map((n) => ({ id: n.id, hub: n.kind === 'project' })),
  EDGES,
);
const BY_ID = new Map(NODES.map((n) => [n.id, n]));
const LINKED = new Map(
  NODES.map((n) => [n.id, new Set(EDGES.flatMap((e) => (e.from === n.id ? [e.to] : e.to === n.id ? [e.from] : [])))]),
);
const COLOR = new Map(NODES.map((n) => [n.id, getTechKind(n.kind).color]));

/** Radians per second. */
const SPIN = 0.11;
const DRAG = 0.006;
const MAX_PITCH = 1.1;
/** A press that moves less than this is a tap. */
const TAP = 6;
/** How far outside a dot the pointer still counts, in pixels. */
const REACH = { mouse: 14, touch: 24 };
/** From this width the card of a chosen dot stands beside the sphere, below it the card is under the sphere. */
const WIDE = 640;
/** Width of that card (w-52). */
const CARD = 208;
const FONT = '"Inter Variable", system-ui, sans-serif';
const EDGE_COLOR = '#83939d';

const baseRadius = (node: TechMapNode) => (node.kind === 'project' ? 9 : 4 + Math.min(LINKED.get(node.id)!.size, 7) * 0.5);

/** One soft glow per color, drawn once and reused. */
const glows = new Map<string, HTMLCanvasElement>();
function glow(color: string): HTMLCanvasElement {
  const ready = glows.get(color);
  if (ready) return ready;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, `${color}b0`);
  gradient.addColorStop(0.35, `${color}40`);
  gradient.addColorStop(1, `${color}00`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  glows.set(color, canvas);
  return canvas;
}

interface Spot {
  node: TechMapNode;
  x: number;
  y: number;
  z: number;
  r: number;
}

/** What the drawing loop needs; kept outside React state, because it changes every frame. */
interface Scene {
  yaw: number;
  pitch: number;
  speed: number;
  target: { yaw: number; pitch: number } | null;
  dragging: boolean;
  /** The mouse is on the sphere, or a finger holds it. */
  held: boolean;
  visible: boolean;
  spots: Spot[];
  rects: Map<string, Rect>;
  /** Place of the sphere in the canvas. */
  disc: { x: number; y: number; radius: number };
  /** 0 to 1: how far the sphere has made room for the card of a chosen dot. */
  dock: number;
  cardHeight: number;
  /** Brightness per node and label, moving towards its goal. */
  light: Map<string, number>;
  labels: Map<string, number>;
  frame: number;
  last: number;
}

interface TechSphereProps {
  /** The kind that lights up. */
  kind: TechKind | null;
  /** The mouse is on the legend: show the kind, whatever is chosen. */
  preview: boolean;
  /** The chosen dot. Every choice is a new object, so choosing the same dot again brings it back to the front. */
  chosen: { id: string } | null;
  /** null lets go of everything and lets the sphere spin again. */
  onChoose: (id: string | null) => void;
}

export function TechSphere({ kind, preview, chosen, onChoose }: TechSphereProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; y: number; moved: boolean; touch: boolean } | null>(null);
  const leaving = useRef<number | undefined>(undefined);
  const scene = useRef<Scene>({
    yaw: 0.4, pitch: 0.18, speed: 0, target: null, dragging: false, held: false, visible: true,
    spots: [], rects: new Map(), disc: { x: 0, y: 0, radius: 0 }, dock: 0, cardHeight: 0,
    light: new Map(), labels: new Map(), frame: 0, last: 0,
  });

  const active = preview ? null : (chosen?.id ?? hovered);
  const docked = chosen !== null;
  const props = useRef({ active, docked, kind, paused, still });
  props.current = { active, docked, kind, paused, still };

  /** Draws one frame. Returns true while something still moves. */
  const draw = useCallback((now: number): boolean => {
    const s = scene.current;
    const { active, docked, kind, paused, still } = props.current;
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return false;
    const width = el.clientWidth;
    const height = el.clientHeight;
    const dt = Math.min((now - s.last) / 1000, 0.05);
    s.last = now;
    /** Share of the way to the goal in this frame; everything at once without motion. */
    const ease = (rate: number) => (still ? 1 : 1 - Math.exp(-dt * rate));
    let moving = false;

    // Rotation: to a chosen node, or a calm spin that stops while someone points at, holds or has chosen something.
    const hold = paused || docked || active !== null || s.held;
    if (s.target) {
      const step = ease(5);
      const turn = Math.atan2(Math.sin(s.target.yaw - s.yaw), Math.cos(s.target.yaw - s.yaw));
      s.yaw += turn * step;
      s.pitch += (s.target.pitch - s.pitch) * step;
      s.speed = 0;
      if (Math.abs(turn) < 0.002 && Math.abs(s.target.pitch - s.pitch) < 0.002) s.target = null;
      moving = true;
    } else if (!s.dragging) {
      const goal = still || hold ? 0 : SPIN;
      s.speed = still ? 0 : s.speed + (goal - s.speed) * ease(hold ? 9 : 2.5);
      if (Math.abs(s.speed) < 0.002 && goal === 0) s.speed = 0;
      s.yaw += s.speed * dt;
      moving = s.speed !== 0 || goal !== 0;
    }

    // The sphere makes room for the card of a chosen node.
    const dockGoal = docked ? 1 : 0;
    s.dock = Math.abs(dockGoal - s.dock) < 0.004 ? dockGoal : s.dock + (dockGoal - s.dock) * ease(5);
    if (s.dock !== dockGoal) moving = true;
    if (docked && card.current) s.cardHeight = card.current.offsetHeight;
    const wide = width >= WIDE;
    const small = width < 480;
    const space = height - (wide ? 0 : s.dock * (s.cardHeight + 8));
    const full = Math.min(width * 0.45, space / 2 - (small ? 22 : 34));
    const reachable = wide ? full + s.dock * (Math.min(full, (width - CARD - 36) / 2) - full) : full;
    const radius = reachable / SPREAD;
    const cx = width / 2 + (wide ? s.dock * (width / 2 - reachable - 26) : 0);
    const cy = space / 2;
    s.disc = { x: cx, y: cy, radius: reachable };
    const size = small ? 0.8 : 1;
    const spots = NODES.map((node) => {
      const p = rotate(LAYOUT.get(node.id)!, s.yaw, s.pitch);
      const k = perspective(p.z);
      return { node, x: cx + p.x * k * radius, y: cy + p.y * k * radius, z: p.z, r: baseRadius(node) * k * size };
    }).sort((a, b) => a.z - b.z);
    s.spots = spots;
    const at = new Map(spots.map((p) => [p.node.id, p]));

    const linked = active ? LINKED.get(active)! : null;
    /** Nodes at the other end of a line of this kind stay a little visible, so a line does not end in nothing. */
    const isEnd = (n: TechMapNode) => !active && kind !== null && [...LINKED.get(n.id)!].some((id) => BY_ID.get(id)!.kind === kind);
    const isBright = (n: TechMapNode) => (active ? n.id === active || linked!.has(n.id) : !kind || n.kind === kind);
    const lightStep = ease(10);
    for (const { node } of spots) {
      const goal = isBright(node) ? 1 : isEnd(node) ? 0.3 : 0.14;
      const from = s.light.get(node.id) ?? 1;
      const next = Math.abs(goal - from) < 0.01 ? goal : from + (goal - from) * lightStep;
      if (next !== goal) moving = true;
      s.light.set(node.id, next);
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (el.width !== Math.round(width * dpr) || el.height !== Math.round(height * dpr)) {
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const depth = (z: number) => 0.28 + 0.72 * ((z + 1) / 2);
    for (const e of EDGES) {
      const a = at.get(e.from)!;
      const b = at.get(e.to)!;
      const middle = depth((a.z + b.z) / 2);
      const ofNode = active !== null && (e.from === active || e.to === active);
      const ofKind = !active && kind !== null && (a.node.kind === kind || b.node.kind === kind);
      const shine = Math.min(s.light.get(e.from)!, s.light.get(e.to)!);
      ctx.globalAlpha = ofNode ? 0.35 + 0.5 * middle : ofKind ? 0.2 + 0.45 * middle : 0.34 * middle * (active || kind ? 0.25 : shine);
      ctx.strokeStyle = ofNode ? COLOR.get(active === e.from ? e.to : e.from)! : ofKind ? COLOR.get(a.node.kind === kind ? e.from : e.to)! : EDGE_COLOR;
      ctx.lineWidth = ofNode ? 1.5 : ofKind ? 1.25 : 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    for (const { node, x, y, z, r } of spots) {
      const color = COLOR.get(node.id)!;
      // What belongs to the chosen node or kind stays clear, also at the back.
      const shine = s.light.get(node.id)! * (linked?.has(node.id) || (!active && node.kind === kind) ? Math.max(depth(z), 0.65) : depth(z));
      const halo = r * (node.id === active ? 6 : 4.2);
      ctx.globalAlpha = shine * 0.85;
      ctx.drawImage(glow(color), x - halo, y - halo, halo * 2, halo * 2);
      // A dark disc under the dot, so lines do not shine through a dimmed one.
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#0d1114';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = Math.max(shine, 0.1);
      ctx.fillStyle = color;
      ctx.fill();
      if (node.id === active) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#e8eef1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, r + 3, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // The card of a chosen node has a fixed place. The one under the mouse stays next to its dot: beside it when there is room, otherwise under or above it.
    const blocked: Blocked[] = still ? [] : [{ left: width - 46, top: 0, right: width, bottom: 46 }];
    const spot = active ? at.get(active) : undefined;
    if (docked && card.current) {
      const { offsetLeft: left, offsetTop: top, offsetWidth: w, offsetHeight: h } = card.current;
      blocked.push({ left, top, right: left + w, bottom: top + h });
    } else if (spot && card.current) {
      const w = card.current.offsetWidth;
      const h = card.current.offsetHeight;
      const gap = spot.r + 14;
      const clamp = (v: number, max: number) => Math.max(0, Math.min(v, max));
      const beside = spot.x + gap + w <= width ? spot.x + gap : spot.x - gap - w >= 0 ? spot.x - gap - w : null;
      const left = beside ?? clamp(spot.x - w / 2, width - w);
      const under = spot.y + gap + h <= height || spot.y < height / 2 ? spot.y + gap : spot.y - gap - h;
      const top = beside === null ? clamp(under, height - h) : clamp(spot.y - h / 2, height - h);
      card.current.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
      card.current.style.visibility = 'visible';
      blocked.push({ left, top, right: left + w, bottom: top + h });
    }
    // Big dots in front stay free of text too, and so does everything that is linked to a chosen node.
    for (const p of spots) {
      if (p.node.id === active || (isBright(p.node) && (docked || (p.node.kind === 'project' && p.z > 0)))) {
        blocked.push({ left: p.x - p.r, top: p.y - p.r, right: p.x + p.r, bottom: p.y + p.r, soft: docked && p.node.id !== active });
      }
    }

    // Labels: the chosen node first, then projects, then whatever is closest. One that is shown keeps a head start.
    const font = (node: TechMapNode) => (node.kind === 'project' ? `600 ${small ? 12 : 14}px ${FONT}` : `500 ${small ? 11 : 13}px ${FONT}`);
    const rank = ({ node, z }: Spot) =>
      (node.id === active ? 100 : 0) + (node.kind === 'project' ? 4 : 0) + z + ((s.labels.get(node.id) ?? 0) > 0.5 ? 0.5 : 0);
    const wanted = spots
      .filter(({ node, z }) => isBright(node) && (active || kind || z > (node.kind === 'project' ? -0.35 : 0)))
      .sort((a, b) => rank(b) - rank(a));
    const rects = placeLabels(
      wanted.map(({ node, x, y, r }) => {
        ctx.font = font(node);
        return { id: node.id, x, y, r, width: Math.ceil(ctx.measureText(node.label).width), height: small ? 14 : 17 };
      }),
      { width, height },
      blocked,
      // Everything that is linked to the chosen node gets a name as soon as the sphere stands still.
      docked && active !== null && !s.target,
    );
    s.rects = rects;
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    for (const { node, x, y, z, r } of spots) {
      const rect = rects.get(node.id);
      if (!rect) {
        s.labels.set(node.id, 0);
        continue;
      }
      const from = s.labels.get(node.id) ?? 0;
      const next = from > 0.98 ? 1 : from + (1 - from) * ease(9);
      if (next !== 1) moving = true;
      s.labels.set(node.id, next);
      ctx.globalAlpha = next * (active || kind ? 0.95 : 0.45 + 0.55 * ((z + 1) / 2));
      ctx.font = font(node);
      // A thin line to a name that could not stand next to its dot.
      const nx = Math.max(rect.left, Math.min(x, rect.right));
      const ny = Math.max(rect.top, Math.min(y, rect.bottom));
      if (Math.hypot(nx - x, ny - y) > r + 10) {
        ctx.strokeStyle = COLOR.get(node.id)!;
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = '#0d1114';
      ctx.lineWidth = 4;
      const middle = (rect.top + rect.bottom) / 2 + 1;
      ctx.strokeText(node.label, rect.left, middle);
      ctx.fillStyle = node.kind === 'project' || node.id === active ? '#e8eef1' : '#c3ced5';
      ctx.fillText(node.label, rect.left, middle);
    }
    ctx.globalAlpha = 1;

    return moving;
  }, []);

  /** Starts the loop if it is not running; it stops by itself when nothing moves or the sphere is off screen. */
  const wake = useCallback(() => {
    const s = scene.current;
    if (s.frame || !s.visible || document.hidden) return;
    s.last = performance.now();
    const loop = (now: number) => {
      s.frame = 0;
      const moving = draw(now);
      if (moving && s.visible && !document.hidden) s.frame = requestAnimationFrame(loop);
    };
    s.frame = requestAnimationFrame(loop);
  }, [draw]);

  useEffect(() => {
    const s = scene.current;
    const el = box.current!;
    const inView = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting;
      wake();
    });
    inView.observe(el);
    const resized = new ResizeObserver(wake);
    resized.observe(el);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setStill(motion.matches);
    motion.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', wake);
    // Labels are measured, so draw again when the font is there.
    void document.fonts?.ready.then(wake);
    return () => {
      inView.disconnect();
      resized.disconnect();
      motion.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', wake);
      cancelAnimationFrame(s.frame);
      s.frame = 0;
      window.clearTimeout(leaving.current);
    };
  }, [wake]);

  // A chosen dot turns to the front, also one that was at the back.
  useEffect(() => {
    if (!chosen) return;
    const front = facing(LAYOUT.get(chosen.id)!);
    scene.current.target = { yaw: front.yaw, pitch: Math.max(-MAX_PITCH, Math.min(MAX_PITCH, front.pitch)) };
    setHovered(null);
  }, [chosen]);

  useEffect(wake, [wake, active, chosen, kind, paused, still]);

  const choose = (id: string | null) => {
    setHovered(null);
    onChoose(id);
  };

  const point = (e: PointerEvent) => {
    const rect = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const hit = (e: PointerEvent, reach: number): string | null => {
    const { x, y } = point(e);
    return pickDot(scene.current.spots.map(({ node, x, y, z, r }) => ({ id: node.id, x, y, z, r })), scene.current.rects, x, y, reach);
  };
  const hold = (held: boolean) => {
    if (scene.current.held === held) return;
    scene.current.held = held;
    wake();
  };

  const stay = () => window.clearTimeout(leaving.current);
  /** A short delay, so the mouse can reach the card. */
  const leave = () => {
    stay();
    leaving.current = window.setTimeout(() => setHovered(null), 220);
  };

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    press.current = { x: e.clientX, y: e.clientY, moved: false, touch: e.pointerType !== 'mouse' };
    hold(true);
  };
  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = scene.current;
    const p = press.current;
    if (p) {
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      if (!p.moved && Math.hypot(dx, dy) < TAP) return;
      if (!p.moved) {
        p.moved = true;
        s.dragging = true;
        s.target = null;
        e.currentTarget.setPointerCapture(e.pointerId);
        setHovered(null);
      }
      s.yaw += dx * DRAG;
      s.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, s.pitch - dy * DRAG));
      if (!props.current.still) s.speed = Math.max(-3, Math.min(3, dx * DRAG * 40));
      p.x = e.clientX;
      p.y = e.clientY;
      wake();
      return;
    }
    if (e.pointerType !== 'mouse') return;
    const { x, y } = point(e);
    const { disc } = s;
    const id = hit(e, REACH.mouse);
    hold(id !== null || Math.hypot(x - disc.x, y - disc.y) < disc.radius + REACH.mouse);
    if (chosen) setHovered(null);
    else if (id) {
      stay();
      setHovered(id);
    } else if (hovered) leave();
    e.currentTarget.style.cursor = id ? 'pointer' : 'grab';
  };
  const endDrag = () => {
    if (press.current?.touch) scene.current.held = false;
    press.current = null;
    scene.current.dragging = false;
    wake();
  };
  const onPointerUp = (e: PointerEvent<HTMLCanvasElement>) => {
    const p = press.current;
    if (p && !p.moved) {
      const id = hit(e, p.touch ? REACH.touch : REACH.mouse);
      choose(id === chosen?.id ? null : id);
    }
    endDrag();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      // The section lets go of the choice. The card disappears, so the focus goes back to the sphere.
      setHovered(null);
      canvas.current?.focus({ preventScroll: true });
      return;
    }
    if (e.target !== canvas.current) return;
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const at = NODES.findIndex((n) => n.id === active);
    const next = NODES[at < 0 ? (step > 0 ? 0 : NODES.length - 1) : (at + step + NODES.length) % NODES.length];
    choose(next.id);
  };

  const node = active ? BY_ID.get(active) : undefined;

  return (
    <div ref={box} data-sphere onKeyDown={onKeyDown} className="@container relative h-full">
      <canvas
        ref={canvas}
        tabIndex={0}
        role="application"
        aria-label={TEXT.label}
        className="absolute inset-0 size-full cursor-grab touch-pan-y select-none rounded-lg active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={endDrag}
        onPointerLeave={() => {
          if (press.current) return;
          hold(false);
          leave();
        }}
      />
      {!still && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? TEXT.play : TEXT.pause}
          title={paused ? TEXT.play : TEXT.pause}
          className="press absolute right-0 top-0 inline-flex size-11 items-center justify-center rounded-md border border-border bg-bg/80 text-muted hover:border-accent hover:text-accent"
        >
          {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
        </button>
      )}
      <div role="status" className="contents">
        {node && (
          <div
            key={`${node.id}${docked}`}
            ref={card}
            onPointerEnter={stay}
            onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
            style={docked ? undefined : { visibility: 'hidden' }}
            className={`absolute rounded-lg border border-border bg-surface-raised p-3 shadow-xl shadow-black/50 ${
              docked ? 'bottom-0 left-0 w-full @min-[640px]:w-52' : 'left-0 top-0 w-60 max-w-full'
            }`}
          >
            <NodeCard node={node} onClose={docked ? () => choose(null) : undefined} />
          </div>
        )}
      </div>
    </div>
  );
}

function NodeCard({ node, onClose }: { node: TechMapNode; onClose?: () => void }) {
  const kind = getTechKind(node.kind);
  const project = node.kind === 'project' ? getProject(node.id) : undefined;
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="flex items-center gap-1.5 text-label" style={{ color: kind.color }}>
            <span aria-hidden="true" className="size-2 rounded-full bg-current" />
            {kind.label}
          </p>
          <p className="mt-1 font-semibold leading-snug text-text">{node.label}</p>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={TEXT.close} className="press -mr-2 -mt-2 inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted hover:text-accent">
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>
      {project ? (
        <>
          <p className="mt-1 hidden text-small leading-snug text-muted @min-[640px]:block">{firstSentence(project.description)}</p>
          <Link to={`/projecten/${project.slug}`} viewTransition className="mt-1 inline-flex min-h-9 items-center text-small font-medium text-accent hover:text-accent-hover">
            {TEXT.open} <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </>
      ) : (
        <>
          <p className="mt-2 text-small text-subtle @max-[639px]:sr-only">{node.kind === 'for' ? TEXT.projects : TEXT.usedBy}</p>
          <ul className="@max-[639px]:flex @max-[639px]:gap-x-4 @max-[639px]:overflow-x-auto @max-[639px]:whitespace-nowrap">
            {[...LINKED.get(node.id)!].map((slug) => (
              <li key={slug} className="shrink-0">
                <Link to={`/projecten/${slug}`} viewTransition className="inline-flex min-h-7 items-center text-small text-accent hover:text-accent-hover @max-[639px]:min-h-9">
                  {getProject(slug)?.title}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
