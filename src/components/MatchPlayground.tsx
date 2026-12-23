import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowDown, ArrowUp, ChevronDown, Trophy } from 'lucide-react';
import {
  AREA_RANGE,
  DEFAULT_PROPERTY,
  DISTRICTS,
  PLAYGROUND_TEXT as TEXT,
  PRESETS,
  RENT_RANGE,
  SEEKERS,
  USE_LABELS,
  formatEuro,
} from '../content/playground-data';
import { MAX_AREA_POINTS, MAX_BUDGET_POINTS, MAX_DISTRICT_POINTS, biggestDrop, highlights, movesBetween, placesOf, rankSeekers } from '../lib/matchscore';
import type { Match, Move, Property, Seeker, Use } from '../lib/matchscore';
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
        duration: 600,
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

const sameProperty = (a: Property, b: Property): boolean =>
  a.use === b.use && a.area === b.area && a.rent === b.rent && a.district === b.district;

function MoveBadge({ move }: { move: Move | undefined }) {
  if (!move) return null;
  const good = move.kind === 'up' || move.kind === 'in';
  const Icon = good ? ArrowUp : ArrowDown;
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap text-small font-medium ${good ? 'text-accent' : 'text-amber-300'}`}>
      <Icon className="size-3.5" aria-hidden="true" />
      {TEXT.move(move)}
    </span>
  );
}

function ScoreParts({ match, countContact }: { match: Match; countContact: boolean }) {
  return (
    <ul className="space-y-2">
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
  );
}

function MatchCard({
  match,
  place,
  move,
  property,
  countContact,
}: {
  match: Match;
  place: number;
  move: Move | undefined;
  property: Property;
  countContact: boolean;
}) {
  const { seeker } = match;
  const best = place === 1;
  return (
    <div className={best ? 'rounded-lg border-2 border-accent bg-accent-soft p-4' : 'rounded-lg border border-border bg-surface px-4 py-3'}>
      {best && (
        <p className="mb-2 flex items-center gap-2 text-small font-semibold text-accent">
          <Trophy className="size-4" aria-hidden="true" />
          {TEXT.best}
        </p>
      )}
      <div className="flex items-baseline gap-3">
        <span className="w-5 shrink-0 font-semibold tabular-nums text-muted">{place}</span>
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3">
          <h4 className={best ? 'text-h3 font-semibold text-text' : 'font-medium text-text'}>{seeker.name}</h4>
          <MoveBadge move={move} />
        </div>
        <p className={`shrink-0 whitespace-nowrap font-semibold tabular-nums text-accent ${best ? 'text-h3' : ''}`}>{TEXT.score(match.score)}</p>
      </div>
      <div className="pl-8">
        <p className="mt-1 text-small text-muted">{TEXT.explain(match, property)}</p>
        <details className="group/points">
          <summary className="inline-flex min-h-8 cursor-pointer list-none items-center gap-1 text-small text-accent hover:text-accent-hover [&::-webkit-details-marker]:hidden">
            {TEXT.points}
            <span className="sr-only"> ({seeker.name})</span>
            <ChevronDown aria-hidden="true" className="size-4 transition-transform duration-150 group-open/points:rotate-180" />
          </summary>
          <p className="mb-3 mt-1 text-small text-muted">{TEXT.wishes(seeker)}</p>
          <ScoreParts match={match} countContact={countContact} />
        </details>
      </div>
    </div>
  );
}

function RejectedRow({ seeker, move, property }: { seeker: Seeker; move: Move | undefined; property: Property }) {
  return (
    <div className="rounded-lg border border-dashed border-border px-4 py-2 text-small">
      <p className="flex flex-wrap items-baseline gap-x-3">
        <span className="font-medium text-muted">{seeker.name}</span>
        {move ? <MoveBadge move={move} /> : <span className="text-subtle">{TEXT.noMatch}</span>}
      </p>
      <p className="text-subtle">{TEXT.rejected(seeker, property)}</p>
    </div>
  );
}

/** Steps of one slider within this time count as one change, so the arrows compare with where the slide began. */
const SAME_CHANGE_MS = 1500;

/** Interactive match score demo. Everything is computed in the browser; nothing is stored or sent. */
export function MatchPlayground() {
  const [property, setProperty] = useState<Property>(DEFAULT_PROPERTY);
  const [countContact, setCountContact] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);

  const { matches, rejected } = useMemo(() => rankSeekers(property, SEEKERS, countContact), [property, countContact]);
  const drop = useMemo(() => (countContact ? biggestDrop(property, SEEKERS) : null), [property, countContact]);
  const listRef = useReorderAnimation([...matches.map((m) => m.seeker.id), ...rejected.map((s) => s.id)].join());

  // Places before the last change; null until the visitor changes something.
  const places = useMemo(() => placesOf(matches), [matches]);
  const [before, setBefore] = useState<Map<string, number> | null>(null);
  const lastChange = useRef({ what: '', time: 0 });
  const remember = (what: string) => {
    const now = Date.now();
    if (lastChange.current.what !== what || now - lastChange.current.time > SAME_CHANGE_MS) setBefore(places);
    lastChange.current = { what, time: now };
  };
  const set = (change: Partial<Property>) => {
    remember(Object.keys(change).join());
    setProperty((p) => ({ ...p, ...change }));
  };
  const choose = (next: Property) => {
    if (sameProperty(next, property)) return;
    remember(`preset ${JSON.stringify(next)}`);
    setProperty(next);
  };

  const moves = useMemo(() => (before ? movesBetween(before, places) : new Map<string, Move>()), [before, places]);
  const summary = useMemo(() => {
    if (!before) return TEXT.start;
    const { up, down } = highlights(before, places);
    const name = (id: string) => SEEKERS.find((s) => s.id === id)!.name;
    return TEXT.change(up ? { name: name(up), to: places.get(up)! } : undefined, down ? { name: name(down), to: places.get(down) } : undefined);
  }, [before, places]);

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
    remember('reset');
    setProperty(DEFAULT_PROPERTY);
    setCountContact(false);
  };

  return (
    <div>
      <div role="group" aria-label={TEXT.presets} className="grid gap-2 sm:grid-cols-3">
        {PRESETS.map((preset) => {
          const active = sameProperty(preset.property, property);
          return (
            <button
              key={preset.label}
              type="button"
              aria-pressed={active}
              onClick={() => choose(preset.property)}
              className={`press min-h-12 rounded-md border px-4 py-2 text-small font-semibold ${
                active ? 'border-accent bg-accent text-bg' : 'border-subtle text-text hover:border-accent hover:text-accent'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid items-start gap-4 md:mt-6 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-8">
        {/* On a phone the controls are folded in. From 768px they stay in view next to the list, when the screen is high enough. */}
        <div className="md:[@media(min-height:44rem)]:sticky md:[@media(min-height:44rem)]:top-20">
          <button
            type="button"
            aria-expanded={controlsOpen}
            aria-controls="speeltuin-bediening"
            onClick={() => setControlsOpen((open) => !open)}
            className="press inline-flex min-h-11 items-center gap-2 text-small font-medium text-accent hover:text-accent-hover md:hidden"
          >
            {TEXT.adjust}
            <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-150 ${controlsOpen ? 'rotate-180' : ''}`} />
          </button>
          <div
            id="speeltuin-bediening"
            role="group"
            aria-labelledby="speeltuin-pand"
            className={`${controlsOpen ? '' : 'hidden'} rounded-lg border border-border bg-surface p-4 md:block`}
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
              <Switch
                label={TEXT.contactToggle}
                checked={countContact}
                onChange={(on) => {
                  remember('contact');
                  setCountContact(on);
                }}
              />
              <Button variant="secondary" onClick={reset}>
                {TEXT.reset}
              </Button>
            </div>
          </div>
        </div>

        <p role="status" className="sr-only">
          {status}
        </p>

        <div>
          <h3 className="text-h3 font-semibold text-text">{TEXT.matchesTitle}</h3>
          <p className="mb-3 mt-1 min-h-[3.1em] text-small text-muted sm:min-h-0">{summary}</p>
          {countContact && (
            <p className="mb-4 max-w-prose text-small text-muted">
              {drop ? TEXT.drop(drop.name, drop.from, drop.to) : TEXT.noDrop} {TEXT.fairness}{' '}
              <Link to={TEXT.fairnessLink.to} viewTransition className="text-accent underline underline-offset-4">
                {TEXT.fairnessLink.label}
              </Link>
            </p>
          )}
          {/* One list for everyone, so a company that falls out visibly slides down. */}
          <ol ref={listRef} className="relative space-y-2">
            {matches.map((match, i) => (
              <li key={match.seeker.id} data-id={match.seeker.id} className="bg-bg">
                <MatchCard
                  match={match}
                  place={i + 1}
                  move={moves.get(match.seeker.id)}
                  property={property}
                  countContact={countContact}
                />
              </li>
            ))}
            {rejected.map((seeker) => (
              <li key={seeker.id} data-id={seeker.id} className="bg-bg">
                <RejectedRow seeker={seeker} move={moves.get(seeker.id)} property={property} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
