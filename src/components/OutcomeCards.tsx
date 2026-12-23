import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { Briefcase, ChevronDown, Compass, Hammer, Scale, Wrench, type LucideIcon } from 'lucide-react';
import {
  LEARNING_OUTCOMES,
  getOutcomeProgress,
  getSprintsOfOutcome,
  sprintShortTitle,
  type LearningOutcome,
  type LearningOutcomeId,
  type OutcomeProgress,
} from '../content/index';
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
function ProgressRing({ id, achieved, required, compact }: OutcomeProgress & { compact: boolean }) {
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
    <div
      ref={ref}
      aria-hidden="true"
      className={`outcome-ring relative shrink-0 ${compact ? 'size-16' : 'size-24'}`}
    >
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
      <Icon className={`absolute inset-0 m-auto text-accent ${compact ? 'size-6' : 'size-8'}`} />
    </div>
  );
}

function SprintList({ id }: { id: LearningOutcomeId }) {
  const sprints = getSprintsOfOutcome(id);
  if (sprints.length === 0) return null;

  return (
    <details className="group mt-3 border-t border-border pt-1">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-small font-medium text-accent transition-colors duration-150 hover:text-accent-hover [&::-webkit-details-marker]:hidden">
        Bekijk in welke sprints
        <ChevronDown aria-hidden="true" className="size-4 shrink-0 transition-transform duration-150 group-open:rotate-180" />
      </summary>
      <ul>
        {sprints.map((s) => (
          <li key={s.number}>
            <Link
              to={`/sprints/${s.number}#lu-${id}`}
              viewTransition
              className="flex min-h-11 items-center py-1 text-small text-muted transition-colors duration-150 hover:text-accent"
            >
              Sprint {s.number}: {sprintShortTitle(s)}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

function OutcomeCard({ outcome, progress, compact }: { outcome: LearningOutcome; progress: OutcomeProgress; compact: boolean }) {
  const title = (
    <h3 className="flex flex-col items-start gap-1.5 font-medium text-text">
      <Tag id={outcome.id} /> {outcome.title}
    </h3>
  );
  const count = (
    <p className="text-small text-subtle">
      {progress.achieved} keer aangetoond, minimaal{'\u00a0'}{progress.required}
    </p>
  );
  const question = <p className={compact ? 'mt-2 text-small text-muted' : 'mt-4 text-text'}>{outcome.question}</p>;

  return (
    <li className="min-w-0 rounded-lg border border-border bg-surface p-4">
      <div className="flex items-center gap-4">
        <ProgressRing {...progress} compact={compact} />
        <div className="min-w-0">
          {title}
          <div className="mt-1">{count}</div>
          {compact && question}
        </div>
      </div>
      {!compact && (
        <>
          {question}
          <p className="mt-3 text-small text-muted">Voorbeeld: {outcome.example.text}</p>
          <Link
            to={outcome.example.to}
            viewTransition
            className="inline-flex min-h-11 items-center text-small font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
          >
            {outcome.example.label}
            <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </>
      )}
      <SprintList id={outcome.id} />
    </li>
  );
}

/** One card per learning outcome. `compact` is the shorter version for the home page. */
export function OutcomeCards({ compact = false }: { compact?: boolean }) {
  const progress = getOutcomeProgress();

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {LEARNING_OUTCOMES.map((outcome) => (
        <OutcomeCard
          key={outcome.id}
          outcome={outcome}
          progress={progress.find((p) => p.id === outcome.id)!}
          compact={compact}
        />
      ))}
    </ul>
  );
}
