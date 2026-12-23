import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { PROJECTS, TECH_KINDS, TECH_MAP_ID, TECH_MAP_TEXT, TECH_NODES, TECH_USES } from '../content/index';
import type { TechKind } from '../content/index';
import { SectionHeading } from './ui/SectionHeading';

const TechSphere = lazy(() => import('./TechSphere').then((m) => ({ default: m.TechSphere })));

/** Fixed height, so the page does not move when the sphere arrives. */
const SPHERE_HEIGHT = 'h-[24rem] sm:h-[34rem] lg:h-[39rem]';

const nodeLabels = (slug: string, wanted: (kind: TechKind) => boolean) =>
  TECH_NODES.filter((n) => TECH_USES[slug]?.[n.id] && wanted(n.kind)).map((n) => n.label).join(', ');

/**
 * Block "Waar ik mee bouw" on the home page. Heading, legend and a text version of all lines are
 * prerendered; the sphere itself is a separate chunk that only loads when it comes near the screen.
 */
export function TechSphereSection() {
  const [near, setNear] = useState(false);
  const [kind, setKind] = useState<TechKind | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div id={TECH_MAP_ID} className="scroll-mt-28">
      <SectionHeading title={TECH_MAP_TEXT.title} />
      <div className="lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8">
        <div className="-mt-2 mb-4 max-w-prose text-muted lg:mb-8">
          <p>{TECH_MAP_TEXT.intro}</p>
          <p className="mt-2">{TECH_MAP_TEXT.hint}</p>
        </div>
        <div ref={ref} className={`lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mt-10 ${SPHERE_HEIGHT}`}>
          {near && (
            <Suspense fallback={null}>
              <TechSphere kind={kind} onKindChange={setKind} />
            </Suspense>
          )}
        </div>
        <div role="group" aria-label={TECH_MAP_TEXT.legend} className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:mt-0 lg:grid-cols-1 lg:content-start">
          {TECH_KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              aria-pressed={kind === k.id}
              onClick={() => setKind(kind === k.id ? null : k.id)}
              className={`press flex min-h-11 items-center gap-2.5 rounded-md border px-3 text-left text-small leading-tight ${
                k.id === 'for' ? 'max-sm:col-span-2 sm:max-lg:col-span-2' : ''
              } ${kind === k.id ? 'border-subtle bg-surface-raised text-text' : 'border-border text-muted hover:border-subtle hover:text-text'}`}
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
    </div>
  );
}
