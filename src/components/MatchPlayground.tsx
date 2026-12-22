import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  AREA_RANGE,
  DEFAULT_PROPERTY,
  DISTRICTS,
  PLAYGROUND_TEXT as TEXT,
  RENT_RANGE,
  SEEKERS,
  USE_LABELS,
  formatEuro,
} from '../content/playground-data';
import { MAX_AREA_POINTS, MAX_BUDGET_POINTS, MAX_DISTRICT_POINTS, biggestDrop, rankSeekers } from '../lib/matchscore';
import type { Match, Property, Use } from '../lib/matchscore';
import { Button } from './ui/Button';
import { RadioChips } from './ui/RadioChips';
import { Slider } from './ui/Slider';
import { Switch } from './ui/Switch';

const USE_OPTIONS = (Object.keys(USE_LABELS) as Use[]).map((value) => ({ value, label: USE_LABELS[value] }));
const DISTRICT_OPTIONS = DISTRICTS.map((value) => ({ value, label: value }));

/** Slides list items to their new place after a reorder (FLIP). Does nothing under prefers-reduced-motion. */
function useReorderAnimation(order: string) {
  const listRef = useRef<HTMLOListElement>(null);
  const tops = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const next = new Map<string, number>();
    for (const el of listRef.current?.querySelectorAll<HTMLElement>(':scope > li') ?? []) {
      const id = el.dataset.id!;
      next.set(id, el.offsetTop);
      const previous = tops.current.get(id);
      if (previous === undefined) continue;
      // Start from where the item is on screen now, also when an earlier move is still running.
      const running = new DOMMatrix(getComputedStyle(el).transform).m42;
      const from = previous + running - el.offsetTop;
      el.getAnimations().forEach((a) => a.cancel());
      if (reduced || Math.abs(from) < 1) continue;
      el.animate([{ transform: `translateY(${from}px)` }, { transform: 'none' }], {
        duration: 250,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      });
    }
    tops.current = next;
  }, [order]);

  return listRef;
}

function ScorePart({ label, points, max }: { label: string; points: number; max: number }) {
  return (
    <li className="grid grid-cols-[6rem_1fr_3.5rem] items-center gap-3 text-small">
      <span className="text-muted">{label}</span>
      <span aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-surface-raised">
        <span className="block h-full rounded-full bg-accent" style={{ width: `${(points / max) * 100}%` }} />
      </span>
      <span className="text-right tabular-nums text-muted">
        {points} / {max}
      </span>
    </li>
  );
}

function MatchCard({ match, property, countContact }: { match: Match; property: Property; countContact: boolean }) {
  const { seeker } = match;
  return (
    <div className="grid gap-x-8 gap-y-3 py-5 sm:grid-cols-2 md:grid-cols-1">
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h4 className="font-medium text-text">{seeker.name}</h4>
          <p className="shrink-0 text-h3 font-semibold tabular-nums text-accent">{TEXT.score(match.score)}</p>
        </div>
        <p className="mt-1 text-small text-text">{TEXT.explain(match, property)}</p>
        <p className="mt-1 text-small text-subtle">{TEXT.wishes(seeker)}</p>
      </div>
      <ul className="space-y-2 self-center">
        <ScorePart label={TEXT.area} points={match.area} max={MAX_AREA_POINTS} />
        <ScorePart label={TEXT.budget} points={match.budget} max={MAX_BUDGET_POINTS} />
        <ScorePart label={TEXT.district} points={match.district} max={MAX_DISTRICT_POINTS} />
        {countContact && (
          <li className="flex justify-between gap-3 text-small text-muted">
            <span>{TEXT.contactFactor}</span>
            <span className="tabular-nums">× {match.factor.toLocaleString('nl-NL', { maximumFractionDigits: 2 })}</span>
          </li>
        )}
      </ul>
    </div>
  );
}

/** Interactive match score demo. Everything is computed in the browser; nothing is stored or sent. */
export function MatchPlayground() {
  const [property, setProperty] = useState<Property>(DEFAULT_PROPERTY);
  const [countContact, setCountContact] = useState(false);
  const set = (change: Partial<Property>) => setProperty((p) => ({ ...p, ...change }));

  const { matches, rejected } = useMemo(() => rankSeekers(property, SEEKERS, countContact), [property, countContact]);
  const drop = useMemo(() => (countContact ? biggestDrop(property, SEEKERS) : null), [property, countContact]);
  const listRef = useReorderAnimation(matches.map((m) => m.seeker.id).join());

  // Announce the result once the visitor stops changing things, not on every slider step.
  const [status, setStatus] = useState('');
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const timer = setTimeout(() => setStatus(TEXT.status(matches, rejected.length)), 700);
    return () => clearTimeout(timer);
  }, [matches, rejected]);

  const reset = () => {
    setProperty(DEFAULT_PROPERTY);
    setCountContact(false);
  };

  return (
    <div className="grid items-start gap-8 md:grid-cols-[15rem_minmax(0,1fr)]">
      {/* From 768px the controls stay in view next to the list, as long as the screen is high enough for them. */}
      <div
        role="group"
        aria-labelledby="speeltuin-pand"
        className="rounded-lg border border-border bg-surface p-4 sm:p-6 md:p-4 md:[@media(min-height:44rem)]:sticky md:[@media(min-height:44rem)]:top-20"
      >
        <h3 id="speeltuin-pand" className="mb-4 text-h3 font-semibold text-text">
          {TEXT.propertyTitle}
        </h3>
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 md:grid-cols-1">
          <RadioChips legend={TEXT.use} options={USE_OPTIONS} value={property.use} onChange={(use) => set({ use })} />
          <RadioChips
            legend={TEXT.district}
            options={DISTRICT_OPTIONS}
            value={property.district}
            onChange={(district) => set({ district })}
          />
          <Slider
            label={TEXT.area}
            value={property.area}
            valueText={TEXT.areaValue(property.area)}
            {...AREA_RANGE}
            onChange={(area) => set({ area })}
          />
          <Slider
            label={TEXT.rent}
            value={property.rent}
            valueText={formatEuro(property.rent)}
            {...RENT_RANGE}
            onChange={(rent) => set({ rent })}
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
          <Switch label={TEXT.contactToggle} checked={countContact} onChange={setCountContact} />
          <Button variant="secondary" onClick={reset}>
            {TEXT.reset}
          </Button>
        </div>
      </div>

      <p role="status" className="sr-only">
        {status}
      </p>

      <div className="space-y-10">
        <div>
          <h3 className="mb-3 text-h3 font-semibold text-text">{TEXT.matchesTitle}</h3>
          {countContact && (
            <p className="mb-4 max-w-prose text-small text-muted">
              {drop ? TEXT.drop(drop.name, drop.from, drop.to) : TEXT.noDrop} {TEXT.fairness}{' '}
              <Link to={TEXT.fairnessLink.to} viewTransition className="text-accent underline underline-offset-4">
                {TEXT.fairnessLink.label}
              </Link>
            </p>
          )}
          <ol ref={listRef} className="relative divide-y divide-border border-y border-border">
            {matches.map((match) => (
              <li key={match.seeker.id} data-id={match.seeker.id} className="bg-bg">
                <MatchCard match={match} property={property} countContact={countContact} />
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="mb-3 text-h3 font-semibold text-text">{TEXT.rejectedTitle}</h3>
          <ul className="space-y-2 text-small">
            {rejected.map((seeker) => (
              <li key={seeker.id}>
                <span className="font-medium text-text">{seeker.name}</span>{' '}
                <span className="text-muted">{TEXT.rejected(seeker, property)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
