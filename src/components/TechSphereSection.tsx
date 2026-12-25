import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { List, Orbit } from 'lucide-react';
import { PROJECTS, TECH_KINDS, TECH_MAP_ID, TECH_MAP_TEXT, TECH_NODES, TECH_USES, getTechMapNodes } from '../content/index';
import type { TechKind } from '../content/index';
import { onTechChoice } from '../lib/tech-choice';
import { TechList } from './TechList';
import { Hint } from './ui/Hint';
import { SectionHeading } from './ui/SectionHeading';

const TechSphere = lazy(() => import('./TechSphere').then((m) => ({ default: m.TechSphere })));

/** Fixed height, so the page does not move when the sphere arrives. */
const SPHERE_HEIGHT = 'h-[27rem] sm:h-[34rem] lg:h-[39rem]';
const NODES = getTechMapNodes();

const nodeLabels = (slug: string, wanted: (kind: TechKind) => boolean) =>
  TECH_NODES.filter((n) => TECH_USES[slug]?.[n.id] && wanted(n.kind)).map((n) => n.label).join(', ');

/**
 * Block "Waar ik mee bouw" on the home page. Heading, legend and a text version of all lines are
 * prerendered; the sphere itself is a separate chunk that only loads when it comes near the screen.
 */
export function TechSphereSection() {
  const [near, setNear] = useState(false);
  const [asList, setAsList] = useState(false);
  /** Kind that a click on the legend locked, and the one under the mouse. */
  const [locked, setLocked] = useState<TechKind | null>(null);
  const [preview, setPreview] = useState<TechKind | null>(null);
  const [chosen, setChosen] = useState<{ id: string } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const kind = preview ?? locked;

  useEffect(() => {
    if (!ref.current || near) return;
    const observer = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), {
      rootMargin: '200px 0px',
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [near]);

  const choose = (id: string | null) => {
    setChosen(id ? { id } : null);
    setPreview(null);
    // The legend only stays locked when the chosen dot is of that kind.
    setLocked((k) => (id && NODES.find((n) => n.id === id)?.kind === k ? k : null));
  };

  // A choice in the search menu, on this page or on another one.
  useEffect(
    () =>
      onTechChoice((id) => {
        setAsList(false);
        setNear(true);
        choose(id);
        // After the router has scrolled to the heading.
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.setTimeout(() => ref.current?.scrollIntoView({ block: 'center', behavior: calm ? 'instant' : 'smooth' }), 80);
      }),
    [],
  );

  // Esc or a click next to the sphere lets go.
  useEffect(() => {
    if (!chosen && !locked) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) choose(null);
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest('a, button, input, [data-sphere], [data-names], [role=dialog]')) choose(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [chosen, locked]);

  const onLegend = (id: TechKind) => {
    setChosen(null);
    setLocked(locked === id ? null : id);
    // Without this the mouse, which is still on the button, would keep the kind lit.
    if (locked === id) setPreview(null);
  };

  return (
    <div id={TECH_MAP_ID} className="scroll-mt-28">
      <SectionHeading title={TECH_MAP_TEXT.title} />
      <div className="lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8">
        <div className="-mt-2 mb-4 max-w-prose text-muted lg:mb-6">
          <p>{TECH_MAP_TEXT.intro}</p>
          <button
            type="button"
            onClick={() => {
              setAsList(!asList);
              choose(null);
            }}
            className="press mt-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-small font-medium text-text hover:border-accent hover:text-accent"
          >
            {asList ? <Orbit aria-hidden="true" className="size-4" /> : <List aria-hidden="true" className="size-4" />}
            {asList ? TECH_MAP_TEXT.asSphere : TECH_MAP_TEXT.asList}
          </button>
        </div>
        <div className={`min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 ${asList ? 'max-lg:mb-4' : 'lg:-mt-10'}`}>
          {asList ? (
            <TechList kind={kind} />
          ) : (
            <>
              <div ref={ref} className={SPHERE_HEIGHT}>
                {near && (
                  <Suspense fallback={null}>
                    <TechSphere kind={kind} preview={preview !== null} chosen={chosen} onChoose={choose} />
                  </Suspense>
                )}
              </div>
              {/* The names of the locked kind, or else the hint. The row keeps its height, so nothing moves. */}
              <div data-names className="mt-2 h-11">
                {!locked && (
                  <Hint text={TECH_MAP_TEXT.hint} touch={TECH_MAP_TEXT.hintTouch} className="flex h-full items-center justify-center text-center" />
                )}
                {locked && (
                  <ul aria-label={TECH_MAP_TEXT.names} className="flex gap-1.5 overflow-x-auto pb-1">
                    {NODES.filter((n) => n.kind === locked).map((n) => (
                      <li key={n.id} className="shrink-0">
                        <button
                          type="button"
                          aria-pressed={chosen?.id === n.id}
                          onClick={() => choose(chosen?.id === n.id ? null : n.id)}
                          className={`min-h-9 rounded-md border px-2.5 text-small ${
                            chosen?.id === n.id ? 'border-subtle bg-surface-raised text-text' : 'border-border text-muted hover:border-subtle hover:text-text'
                          }`}
                        >
                          {n.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}
        </div>
        <div className="mt-2 lg:mt-0 lg:self-start">
          <Hint text={TECH_MAP_TEXT.colorHint} touch={TECH_MAP_TEXT.colorHintTouch} className="mb-3" />
          <div
            role="group"
            aria-label={TECH_MAP_TEXT.legend}
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1"
          >
            {TECH_KINDS.map((k) => (
              <button
                key={k.id}
                type="button"
                aria-pressed={locked === k.id}
                onClick={() => onLegend(k.id)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setPreview(k.id)}
                onPointerLeave={() => setPreview(null)}
                className={`press flex min-h-11 items-center gap-2.5 rounded-md border px-3 text-left text-small leading-tight ${
                  k.id === 'for' ? 'max-sm:col-span-2 sm:max-lg:col-span-2' : ''
                } ${locked === k.id ? 'border-subtle bg-surface-raised text-text' : 'border-border text-muted hover:border-subtle hover:text-text'}`}
              >
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full"
                  style={{ backgroundColor: k.color, boxShadow: `0 0 10px ${k.color}80` }}
                />
                {k.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      {!asList && (
        <div className="sr-only">
          <h3>{TECH_MAP_TEXT.list}</h3>
          <ul>
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                {p.title}: {nodeLabels(p.slug, (k) => k !== 'for')}. {TECH_MAP_TEXT.madeFor}: {nodeLabels(p.slug, (k) => k === 'for')}.
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
