// One explanation card for the whole site. Glossary words open it through the small store below.
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router';
import type { GlossaryEntry } from '../../content/index';

interface OpenTerm {
  id: string;
  entry: GlossaryEntry;
  anchor: HTMLElement;
}

let open: OpenTerm | null = null;
const listeners = new Set<() => void>();

const setOpen = (next: OpenTerm | null) => {
  if (next === open) return;
  open = next;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const toggleTerm = (next: OpenTerm) => setOpen(open?.id === next.id ? null : next);

/** Closes the card, or only when it belongs to the given word. */
export const closeTerm = (id?: string) => {
  if (id === undefined || open?.id === id) setOpen(null);
};

/** Only re-renders the word whose own state changes. */
export const useTermOpen = (id: string) =>
  useSyncExternalStore(
    subscribe,
    () => open?.id === id,
    () => false,
  );

const MARGIN = 12;
const GAP = 8;

function Card({ entry, anchor }: OpenTerm) {
  const ref = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState(false);

  // Position in document coordinates, so the card scrolls along with the page.
  useLayoutEffect(() => {
    const place = () => {
      const card = ref.current;
      if (!card) return;
      const word = anchor.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const { offsetWidth: width, offsetHeight: height } = card;
      const left = Math.max(MARGIN, Math.min(word.left, clientWidth - MARGIN - width));
      const above = word.bottom + GAP + height > clientHeight - MARGIN && word.top - GAP - height >= MARGIN;
      card.style.left = `${left + window.scrollX}px`;
      card.style.top = `${(above ? word.top - GAP - height : word.bottom + GAP) + window.scrollY}px`;
    };
    place();
    setPlaced(true);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [anchor, entry]);

  useEffect(() => {
    const isInside = (target: EventTarget | null) =>
      target instanceof Node && (anchor.contains(target) || Boolean(ref.current?.contains(target)));
    // pointerup, not pointerdown: a touch that scrolls the page is cancelled and leaves the card open.
    const onPointerUp = (e: PointerEvent) => {
      if (!isInside(e.target)) closeTerm();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') closeTerm();
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      closeTerm();
      anchor.focus({ preventScroll: true });
    };
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [anchor]);

  // Hidden from screen readers: they get the text once, from the status region of the host.
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`absolute left-0 top-0 z-[55] w-max max-w-[18rem] rounded-lg border border-border bg-surface-raised px-4 py-3 text-left text-small text-muted shadow-lg transition-opacity duration-150 ${
        placed ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <p className="font-semibold text-text">{entry.term}</p>
      <p>{entry.text}</p>
    </div>
  );
}

/** Mounted once, in the layout. */
export function GlossaryPopover() {
  const current = useSyncExternalStore(
    subscribe,
    () => open,
    () => null,
  );
  const { pathname } = useLocation();

  useEffect(() => () => closeTerm(), [pathname]);

  return (
    <>
      <div role="status" className="sr-only">
        {current ? `${current.entry.term}: ${current.entry.text}` : ''}
      </div>
      {current && createPortal(<Card key={current.id} {...current} />, document.body)}
    </>
  );
}
