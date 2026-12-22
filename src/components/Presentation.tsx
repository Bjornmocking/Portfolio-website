import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode, TouchEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { evidenceNote } from '../content/index';
import type { EvidenceLink, Sprint } from '../content/index';
import { PRESENTATION_TEXT as TEXT } from '../content/presentation';
import { buildSlides, buildTimeline } from '../lib/presentation';
import type { Slide, Timeline } from '../lib/presentation';
import { Slider } from './ui/Slider';

const FOCUSABLE = 'button, a[href], input';
const SWIPE_DISTANCE = 50;
const SCROLL_STEP = 80;

const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-balance text-slide-title font-semibold text-text">{children}</h2>
);

function EvidenceSlide({ links }: { links: EvidenceLink[] }) {
  return (
    <ul className="grid gap-x-12 sm:grid-cols-2">
      {links.map((link) => {
        const note = evidenceNote(link);
        return (
          <li key={link.id} className="border-t border-border py-4 text-slide-small">
            {note ? (
              <>
                <span className="block text-text">{link.title}</span>
                <span className="block text-muted">{note}</span>
              </>
            ) : (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-start gap-2 text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                {link.title}
                <ArrowUpRight className="mt-[0.3em] size-[1em] shrink-0" aria-hidden="true" />
                <span className="sr-only">{TEXT.newTab}</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function TimelineSlide({
  timeline,
  until,
  onChange,
}: {
  timeline: Timeline;
  until: number;
  onChange: (sprint: number) => void;
}) {
  const { sprints, rows, total } = timeline;
  const first = sprints[0];
  const last = sprints[sprints.length - 1];
  return (
    <div className="space-y-4">
      <p className="text-slide-body font-semibold tabular-nums text-accent">{TEXT.achievedCount(total)}</p>
      <table className="w-full table-fixed border-collapse text-slide-small">
        <thead>
          <tr className="text-muted">
            <th scope="col" className="w-[22%] pb-2 text-left font-medium sm:w-[34%]">
              <span className="sr-only">{TEXT.outcomeColumn}</span>
            </th>
            {sprints.map((n) => (
              <th key={n} scope="col" className={`pb-2 text-center font-medium ${n <= until ? 'text-text' : ''}`}>
                <span aria-hidden="true">S{n}</span>
                <span className="sr-only">{TEXT.sprint(n)}</span>
              </th>
            ))}
            <th scope="col" className="pb-2 text-right font-medium">
              <span className="sr-only sm:not-sr-only">{TEXT.total}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-border">
              <th scope="row" className="py-1.5 text-left font-semibold text-text">
                {row.id} <span className="hidden font-normal text-muted sm:inline">{row.title}</span>
              </th>
              {row.cells.map((cell, i) => (
                <td key={sprints[i]} className="py-1.5 text-center">
                  <span aria-hidden="true" className={cell ? 'font-semibold text-accent' : 'text-subtle'}>
                    {cell === null ? '' : cell ? '✓' : '–'}
                  </span>
                  <span className="sr-only">
                    {cell === null ? TEXT.notShownYet : cell ? TEXT.achieved : TEXT.notInSprint}
                  </span>
                </td>
              ))}
              <td className="py-1.5 text-right font-semibold tabular-nums text-text">{row.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {last > first && (
        <Slider
          label={TEXT.slider}
          value={until}
          valueText={TEXT.sprint(until)}
          spokenText={`${TEXT.sprint(until)}, ${TEXT.achievedCount(total)}`}
          min={first}
          max={last}
          step={1}
          onChange={onChange}
        />
      )}
    </div>
  );
}

/** What a screen reader hears when a slide appears. */
const spokenSlide = (slide: Slide): string => {
  if (slide.kind === 'title') return `${slide.eyebrow}. ${slide.title}. ${slide.text}`;
  if (slide.kind === 'text') return `${slide.title}. ${slide.text}`;
  if (slide.kind === 'evidence') return `${slide.title}. ${slide.links.map((l) => l.title).join('. ')}`;
  return slide.title;
};

/**
 * Full-screen slides of one sprint. Render through a portal on document.body.
 * Uses `role="dialog"`, so other shortcuts on the page can see that something is open.
 */
export function Presentation({ sprint, onClose }: { sprint: Sprint; onClose: () => void }) {
  const slides = useMemo(() => buildSlides(sprint), [sprint]);
  const [index, setIndex] = useState(0);
  const [until, setUntil] = useState(1);
  const [status, setStatus] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const openedLink = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const slide = slides[index];
  const lastIndex = slides.length - 1;
  const go = useCallback((to: number) => setIndex(Math.min(Math.max(to, 0), lastIndex)), [lastIndex]);

  useEffect(() => {
    document.body.setAttribute('data-scroll-locked', '');
    return () => document.body.removeAttribute('data-scroll-locked');
  }, []);

  // New slide: start at the top, keep focus inside the dialog (a focused link or slider may be gone) and announce it.
  useEffect(() => {
    areaRef.current?.scrollTo(0, 0);
    if (!dialogRef.current?.contains(document.activeElement)) dialogRef.current?.focus();
    setStatus(`${TEXT.position(index + 1, slides.length)}. ${spokenSlide(slides[index])}`);
  }, [index, slides]);

  // Leaving full screen (the browser handles Esc itself there) also closes the presentation,
  // except when an evidence link opened a new tab: some browsers leave full screen for that.
  useEffect(() => {
    const onFullscreenChange = () => {
      if (document.fullscreenElement) return;
      if (openedLink.current) openedLink.current = false;
      else onClose();
    };
    const onReturn = () => {
      openedLink.current = false;
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('focus', onReturn);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('focus', onReturn);
    };
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const onSlider = target instanceof HTMLInputElement && target.type === 'range';

      if (e.metaKey || e.ctrlKey || e.altKey) {
        // The command menu would open behind the slides.
        if (e.key.toLowerCase() === 'k') {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
        return;
      }
      if (e.key === 'Tab') {
        const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
        const first = items[0];
        const last = items[items.length - 1];
        const inside = items.includes(document.activeElement as HTMLElement);
        if (e.shiftKey ? !inside || document.activeElement === first : document.activeElement === last) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      // The slider keeps its own keys. Page Up and Page Down (used by clickers) still change slides.
      if (onSlider && (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End')) return;
      if (e.key === ' ' && target.closest('button')) return;

      // On a small screen, up and down first scroll a slide that does not fit.
      const area = areaRef.current;
      if (area && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        const room = e.key === 'ArrowDown' ? area.scrollHeight - area.clientHeight - area.scrollTop : area.scrollTop;
        if (room > 1) {
          e.preventDefault();
          area.scrollBy({ top: e.key === 'ArrowDown' ? SCROLL_STEP : -SCROLL_STEP });
          return;
        }
      }

      const next = ['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey);
      const previous = ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
      if (next) go(index + 1);
      else if (previous) go(index - 1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(lastIndex);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [go, index, lastIndex, onClose]);

  const onTouchStart = (e: TouchEvent) => {
    const onSlider = e.target instanceof HTMLInputElement;
    touchStart.current =
      onSlider || e.touches.length !== 1 ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    go(index + (dx < 0 ? 1 : -1));
  };

  const navButton =
    'inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:text-accent aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:text-muted';

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={TEXT.dialog(sprint.number)}
      tabIndex={-1}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a[target="_blank"]')) openedLink.current = true;
      }}
      className="fixed inset-0 z-[70] flex h-dvh flex-col bg-bg outline-none"
    >
      <p role="status" className="sr-only">
        {status}
      </p>
      <div className="flex justify-end px-4 pt-3 sm:px-8">
        <button type="button" onClick={onClose} aria-label={TEXT.close} className={navButton}>
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>

      <div ref={areaRef} className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 sm:px-[8vw]">
        <div key={index} className="slide-in my-auto w-full space-y-[1em] py-4 text-slide-body">
          {slide.kind === 'title' && <p className="text-accent">{slide.eyebrow}</p>}
          <Heading>{slide.title}</Heading>
          {(slide.kind === 'title' || slide.kind === 'text') && (
            <p className="max-w-[48ch] text-pretty text-muted">{slide.text}</p>
          )}
          {slide.kind === 'evidence' && <EvidenceSlide links={slide.links} />}
          {slide.kind === 'timeline' && (
            <TimelineSlide timeline={buildTimeline(sprint.number, until)} until={until} onChange={setUntil} />
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 px-4 pb-3 sm:px-8">
        <p className="mr-2 text-small tabular-nums text-subtle" aria-hidden="true">
          {index + 1} / {slides.length}
        </p>
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label={TEXT.previous}
          aria-disabled={index === 0}
          className={navButton}
        >
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label={TEXT.next}
          aria-disabled={index === lastIndex}
          className={navButton}
        >
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
