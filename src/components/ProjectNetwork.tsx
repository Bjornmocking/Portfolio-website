import { useEffect, useRef, useState } from 'react';
import type { FocusEvent, MouseEvent, PointerEvent } from 'react';
import { Link } from 'react-router';
import {
  CONNECTION_LABELS,
  NETWORK_TEXT,
  PROJECTS,
  PROJECT_CONNECTIONS,
  getProject,
  getRelatedProjects,
} from '../content/index';
import type { ConnectionKind } from '../content/types';
import { NETWORK_BOX, NODE_SIZE, layoutNetwork } from '../lib/network';
import { NETWORK_HEIGHT } from './ProjectNetworkSection';

/** Same order as the list below the network, so Tab follows a familiar order. */
const ORDERED = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)];

const POINTS = layoutNetwork(
  ORDERED.map((p) => ({ id: p.slug, label: p.title })),
  PROJECT_CONNECTIONS,
);
const POSITIONS = new Map(
  POINTS.map((p) => [p.id, { x: (p.x / NETWORK_BOX.width) * 100, y: (p.y / NETWORK_BOX.height) * 100 }]),
);

/** Line style per kind of connection (screen pixels, see vectorEffect). */
const DASH: Record<ConnectionKind, string | undefined> = {
  'builds-on': undefined,
  technique: '8 6',
  sprint: '1 6',
};

/** How far from the final layout the settle starts (1 = no movement). */
const START_SCALE = 0.6;
const SETTLE = 'transform 600ms var(--ease-out-soft)';
const FADE = 'transition-[opacity,color,background-color,stroke] duration-150 ease-out-soft';

export function ProjectNetwork() {
  const [active, setActive] = useState<string | null>(null);
  const [settled, setSettled] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /** Set on a touch press: was this node already selected before the press? */
  const touch = useRef<{ wasSelected: boolean } | null>(null);

  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setSettled(true));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const related = active ? getRelatedProjects(active) : [];
  const bright = new Set([active, ...related.map((r) => r.project.slug)]);
  const selected = active ? getProject(active) : undefined;

  const onPointerDown = (slug: string) => (e: PointerEvent) => {
    touch.current = e.pointerType === 'mouse' ? null : { wasSelected: active === slug };
  };
  // First tap selects, the second tap on the same dot follows the link. Mouse and keyboard go straight there.
  const onClick = (slug: string) => (e: MouseEvent) => {
    if (touch.current && !touch.current.wasSelected) {
      e.preventDefault();
      setActive(slug);
    }
    touch.current = null;
  };
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setActive(null);
  };
  const onBlur = (e: FocusEvent) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setActive(null);
  };

  return (
    <div className={`flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:grid-rows-[2.5rem_minmax(0,1fr)] lg:gap-x-3 ${NETWORK_HEIGHT}`} onPointerLeave={onLeave} onBlur={onBlur}>
      <ul aria-hidden="true" className="flex h-10 shrink-0 flex-wrap items-center gap-x-6 text-small text-subtle lg:col-span-2">
        {(Object.keys(CONNECTION_LABELS) as ConnectionKind[]).map((kind) => (
          <li key={kind} className="flex items-center gap-2">
            <svg width="32" height="4">
              <line x1="1" y1="2" x2="31" y2="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray={DASH[kind]} />
            </svg>
            {CONNECTION_LABELS[kind]}
          </li>
        ))}
      </ul>

      <div className="relative shrink-0 overflow-hidden rounded-lg border border-border" style={{ height: NETWORK_BOX.height + 2 }}>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          style={{ transform: settled ? 'none' : `scale(${START_SCALE})`, transition: SETTLE }}
        >
          {PROJECT_CONNECTIONS.map((c) => {
            const from = POSITIONS.get(c.from)!;
            const to = POSITIONS.get(c.to)!;
            const lit = c.from === active || c.to === active;
            return (
              <line
                key={`${c.from}-${c.to}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                strokeWidth={lit ? 2 : 1.5}
                strokeLinecap="round"
                strokeDasharray={DASH[c.kind]}
                vectorEffect="non-scaling-stroke"
                className={`${FADE} ${lit ? 'stroke-accent' : 'stroke-subtle'} ${active && !lit ? 'opacity-15' : ''}`}
              />
            );
          })}
        </svg>
        <ul aria-label={NETWORK_TEXT.label}>
          {ORDERED.map((project) => {
            const { x, y } = POSITIONS.get(project.slug)!;
            const size = 12 + getRelatedProjects(project.slug).length * 4;
            const shift = START_SCALE - 1;
            return (
              // A full-size layer per node, so the settle can move it with a percentage transform.
              <li
                key={project.slug}
                className="pointer-events-none absolute inset-0"
                style={{
                  transform: settled ? 'none' : `translate(${(x - 50) * shift}%, ${(y - 50) * shift}%)`,
                  transition: SETTLE,
                }}
              >
                <Link
                  to={`/projecten/${project.slug}`}
                  viewTransition
                  draggable={false}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(project.slug)}
                  onFocus={() => setActive(project.slug)}
                  onPointerDown={onPointerDown(project.slug)}
                  onClick={onClick(project.slug)}
                  className={`group pointer-events-auto absolute flex -translate-x-1/2 flex-col items-center ${FADE} ${
                    active && !bright.has(project.slug) ? 'opacity-40' : ''
                  }`}
                  style={{ left: `${x}%`, top: `calc(${y}% - ${NODE_SIZE.dot / 2}px)`, width: NODE_SIZE.labelWidth }}
                >
                  <span className="flex items-center justify-center" style={{ width: NODE_SIZE.dot, height: NODE_SIZE.dot }}>
                    <span
                      className={`rounded-full border border-bg ${FADE} ${bright.has(project.slug) ? 'bg-accent' : 'bg-muted group-hover:bg-accent'}`}
                      style={{ width: size, height: size }}
                    />
                  </span>
                  <span
                    className={`rounded-sm bg-bg/85 px-1 text-center text-small leading-5 ${active === project.slug ? 'text-accent' : 'text-text'}`}
                  >
                    {project.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-3 min-h-0 flex-1 overflow-y-auto rounded-lg border border-border bg-surface px-4 py-3 lg:mt-0 lg:py-2">
        {selected ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-x-4">
              <p className="font-medium text-text">{selected.title}</p>
              <Link to={`/projecten/${selected.slug}`} viewTransition className="inline-flex min-h-11 items-center text-small text-accent hover:text-accent-hover">
                {NETWORK_TEXT.open(selected.title)} <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </div>
            <p className="max-w-prose text-small text-muted lg:hidden">{selected.description}</p>
            <ul className="mt-3 grid gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-1 lg:gap-3">
              {related.map((r) => (
                <li key={r.project.slug} className="border-t border-border pt-2 text-small">
                  <p className="text-subtle">{r.label}</p>
                  <p className="font-medium text-text">{r.project.title}</p>
                  <p className="text-muted">{r.reason}</p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-small text-subtle">{NETWORK_TEXT.hint}</p>
        )}
      </div>
    </div>
  );
}
