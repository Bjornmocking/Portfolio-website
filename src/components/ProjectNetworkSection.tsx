import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { NETWORK_TEXT, PROJECT_CONNECTIONS, getProject } from '../content/index';
import { SectionHeading } from './ui/SectionHeading';

const ProjectNetwork = lazy(() => import('./ProjectNetwork').then((m) => ({ default: m.ProjectNetwork })));

/** Fixed height of legend, graph and panel together, so the placeholder and the network are equally high. */
export const NETWORK_HEIGHT = 'h-[58rem] md:h-[50.5rem] lg:h-[31.375rem]';

/** Same breakpoint as Tailwind's `sm`. */
const WIDE = '(min-width: 640px)';

/**
 * Network block on /projecten. Heading and the text version of all connections are prerendered; the
 * drawing is a separate chunk that only loads on wider screens, when it comes near the viewport.
 */
export function ProjectNetworkSection() {
  const [wide, setWide] = useState(false);
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia(WIDE);
    const update = () => setWide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!wide || near || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setNear(true);
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [wide, near]);

  const placeholder = <div className={NETWORK_HEIGHT} />;

  return (
    <>
      <div className="mb-14 hidden sm:block">
        <SectionHeading title={NETWORK_TEXT.title} />
        <p className="-mt-4 mb-6 max-w-prose text-muted">{NETWORK_TEXT.intro}</p>
        <div ref={ref}>
          {wide && near ? (
            <Suspense fallback={placeholder}>
              <ProjectNetwork />
            </Suspense>
          ) : (
            placeholder
          )}
        </div>
      </div>
      <div className="sr-only">
        <h2>{NETWORK_TEXT.listLabel}</h2>
        <ul>
          {PROJECT_CONNECTIONS.map((c) => (
            <li key={`${c.from}-${c.to}`}>
              {getProject(c.from)?.title} en {getProject(c.to)?.title}: {c.reason}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
