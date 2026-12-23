import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { Briefcase, Compass, Hammer, Scale, Wrench, type LucideIcon } from 'lucide-react';
import { LEARNING_OUTCOMES, getOutcomeProgress, type LearningOutcome, type LearningOutcomeId, type OutcomeProgress } from '../content/index';
import { Tag } from './ui/Tag';

const ICONS: Record<LearningOutcomeId, LucideIcon> = {
  LU1: Briefcase,
  LU2: Hammer,
  LU3: Scale,
  LU4: Wrench,
  LU5: Compass,
};

/**
 * Progress ring with the outcome icon in the middle. Everything above the minimum is
 * drawn as a second, thinner arc outside the full circle. Decorative: the card text
 * carries the meaning.
 *
 * The prerendered ring shows the final state. The draw-in (`data-ring`) is only armed
 * after hydration, for rings below the fold, and not under prefers-reduced-motion.
 */
function ProgressRing({ id, achieved, required }: OutcomeProgress) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = ICONS[id];
  const base = Math.min(1, achieved / required) * 100;
  const extra = Math.min(1, Math.max(0, achieved - required) / required) * 100;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already in view

    el.dataset.ring = 'pending';
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.ring = 'shown';
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.ring;
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="outcome-ring relative -ml-1 size-20 shrink-0 lg:size-24">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" fill="none">
        <circle cx="50" cy="50" r="39" strokeWidth="8" className="stroke-surface-raised" />
        {base > 0 && (
          <circle
            cx="50"
            cy="50"
            r="39"
            strokeWidth="8"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100 200"
            strokeDashoffset={100 - base}
            className="outcome-arc stroke-accent"
          />
        )}
        {extra > 0 && (
          <circle
            cx="50"
            cy="50"
            r="47.5"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100 200"
            strokeDashoffset={100 - extra}
            className="outcome-arc outcome-arc-extra stroke-accent-hover"
          />
        )}
      </svg>
      <Icon className="absolute inset-0 m-auto size-8 text-accent lg:size-9" />
    </div>
  );
}

/**
 * On wide screens the five cards share their rows (subgrid), so every part starts at the same height.
 * On smaller screens the ring stands beside the name and the cards are stacked.
 */
function OutcomeCard({ outcome, progress }: { outcome: LearningOutcome; progress: OutcomeProgress }) {
  return (
    <li className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 rounded-lg border border-border bg-surface p-4 lg:row-span-6 lg:grid-cols-1 lg:grid-rows-subgrid lg:items-start lg:gap-y-0">
      <ProgressRing {...progress} />
      <h3 className="flex flex-col items-start gap-1.5 font-semibold leading-snug text-text lg:mt-4">
        <Tag id={outcome.id} /> {outcome.title}
      </h3>
      <p className="col-span-full mt-4 text-h3 font-medium leading-snug text-text lg:mt-3">{outcome.question}</p>
      <p className="col-span-full mt-3 text-small text-accent">
        {progress.achieved} keer aangetoond, minimaal{'\u00a0'}{progress.required}
      </p>
      <p className="col-span-full mt-3 border-t border-border pt-3 text-small text-muted">
        <span className="block text-subtle">Voorbeeld</span>
        {outcome.example.text}
      </p>
      <Link
        to={outcome.example.to}
        viewTransition
        className="col-span-full mt-1 inline-flex min-h-11 items-center self-end text-small font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
      >
        {outcome.example.label}
        <span aria-hidden="true" className="ml-1">→</span>
      </Link>
    </li>
  );
}

/** One card per learning outcome, the same on the home page and on /leeruitkomsten. */
export function OutcomeCards() {
  const progress = getOutcomeProgress();
  return (
    <ul className="grid grid-cols-1 gap-4 max-lg:auto-rows-fr lg:grid-cols-5 lg:gap-x-3 lg:gap-y-0">
      {LEARNING_OUTCOMES.map((outcome) => (
        <OutcomeCard key={outcome.id} outcome={outcome} progress={progress.find((p) => p.id === outcome.id)!} />
      ))}
    </ul>
  );
}
