import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { LoaderCircle } from 'lucide-react';
import { PLAYGROUND } from '../content/index';
import { CaseSection } from './CaseStudy';

const MatchPlayground = lazy(() => import('./MatchPlayground').then((m) => ({ default: m.MatchPlayground })));

/**
 * Playground block on the project page. The heading and explanation are prerendered; the interactive
 * part is a separate chunk that loads when the block comes near the viewport.
 */
export function MatchPlaygroundSection() {
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Coming from the command menu: continue tabbing from here instead of from the top of the page.
  useEffect(() => {
    if (hash === `#${PLAYGROUND.anchor}`) ref.current?.focus({ preventScroll: true });
  }, [hash, key]);

  // Same height as the loaded block (default property), so the sections below barely move.
  const placeholder = <p className="min-h-[92rem] text-small text-subtle sm:min-h-[76rem] md:min-h-[79rem]"><LoaderCircle className="mr-2 inline size-4 animate-spin text-accent motion-reduce:animate-none" aria-hidden="true" />{PLAYGROUND.loading}</p>;

  return (
    <CaseSection id={PLAYGROUND.anchor} title={PLAYGROUND.title}>
      <div ref={ref} tabIndex={-1} className="outline-none!">
        <p className="mb-5 max-w-prose text-h3 text-text">{PLAYGROUND.intro}</p>
        {near ? (
          <Suspense fallback={placeholder}>
            <MatchPlayground />
          </Suspense>
        ) : (
          placeholder
        )}
        <p className="mt-4 max-w-prose text-small text-subtle">{PLAYGROUND.disclaimer}</p>
      </div>
    </CaseSection>
  );
}
