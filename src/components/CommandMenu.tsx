import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Search } from 'lucide-react';
import { PLAYGROUND, PROJECTS, TECH_MAP_ID, TECH_MAP_TEXT, TECH_NODES, visibleSprints, sprintShortTitle } from '../content/index';
import { chooseTech } from '../lib/tech-choice';
import { NAV_ITEMS } from './SiteHeader';

interface Command {
  id: string;
  group: string;
  label: string;
  to: string;
  /** A dot of the sphere on the home page. */
  tech?: string;
}

const COMMANDS: Command[] = [
  ...NAV_ITEMS.map((i) => ({ id: `page-${i.to}`, group: "Pagina's", label: i.label, to: i.to })),
  ...visibleSprints().map((s) => ({
    id: `sprint-${s.number}`,
    group: 'Sprints',
    label: `Sprint ${s.number}: ${sprintShortTitle(s)}`,
    to: `/sprints/${s.number}`,
  })),
  ...PROJECTS.map((p) => ({ id: `project-${p.slug}`, group: 'Projecten', label: p.title, to: `/projecten/${p.slug}` })),
  {
    id: 'playground',
    group: 'Projecten',
    label: PLAYGROUND.commandLabel,
    to: `/projecten/${PLAYGROUND.projectSlug}#${PLAYGROUND.anchor}`,
  },
  ...TECH_NODES.map((n) => ({ id: `tech-${n.id}`, group: TECH_MAP_TEXT.search, label: n.label, to: `/#${TECH_MAP_ID}`, tech: n.id })),
];

const GROUP_ORDER = ["Pagina's", 'Sprints', 'Projecten', TECH_MAP_TEXT.search];
const FOCUSABLE = 'input, button:not([disabled]), a[href]';

/** Strips accents and case so "leeruitkomst" and "Oriëntatie" match loosely. */
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Command palette: ⌘K / Ctrl+K or the `open-command-menu` event. Combobox + listbox pattern. */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    const matches = q ? COMMANDS.filter((c) => normalize(c.label).includes(q)) : COMMANDS.filter((c) => !c.tech);
    return GROUP_ORDER.flatMap((group) => matches.filter((c) => c.group === group));
  }, [query]);

  // Open via keyboard shortcut or header button.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener('keydown', onKey);
    window.addEventListener('open-command-menu', onOpen);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-menu', onOpen);
    };
  }, []);

  // Close on navigation.
  useEffect(() => close(), [location.pathname, location.hash, close]);

  // Focus management and scroll lock while open.
  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    document.body.setAttribute('data-scroll-locked', '');
    setQuery('');
    setActive(0);
    inputRef.current?.focus();
    return () => {
      document.body.removeAttribute('data-scroll-locked');
      // Without preventScroll the page jumps back when the command points to an anchor on this page.
      previousFocus.current?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  // Keep the active option in view.
  useEffect(() => {
    if (open) document.getElementById(`cmd-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const go = (command: Command) => {
    navigate(command.to, { viewTransition: true });
    close();
    if (command.tech) chooseTech(command.tech);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length) setActive((a) => (a + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length) setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[active]) go(results[active]);
    } else if (e.key === 'Tab' && dialogRef.current) {
      // Focus trap: the dialog only has the input and the close button.
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  if (!open) return null;

  let index = -1;
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" onClick={close} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Zoeken en snel navigeren"
        className="relative w-full max-w-xl overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-subtle" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-listbox"
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `cmd-option-${active}` : undefined}
            aria-label="Zoek een pagina, project of techniek"
            placeholder="Zoek een pagina, project of techniek..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-12 flex-1 bg-transparent text-body text-text placeholder:text-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={close}
            className="inline-flex min-h-8 items-center rounded-sm border border-border px-2 text-label text-muted transition-colors duration-150 hover:text-accent"
          >
            Esc
            <span className="sr-only"> om te sluiten</span>
          </button>
        </div>

        <div id="cmd-listbox" role="listbox" aria-label="Resultaten" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <p className="px-3 py-6 text-center text-small text-muted">Niets gevonden.</p>}
          {GROUP_ORDER.map((group) => {
            const items = results.filter((c) => c.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} role="group" aria-labelledby={`cmd-group-${group}`}>
                <p id={`cmd-group-${group}`} className="px-3 pb-1 pt-3 text-label font-medium uppercase text-subtle">
                  {group}
                </p>
                {items.map((command) => {
                  index += 1;
                  const i = index;
                  return (
                    <div
                      key={command.id}
                      id={`cmd-option-${i}`}
                      role="option"
                      aria-selected={i === active}
                      onClick={() => go(command)}
                      onMouseMove={() => i !== active && setActive(i)}
                      className="flex min-h-11 cursor-pointer items-center rounded-md px-3 text-small text-muted transition-colors duration-150 aria-selected:bg-surface-raised aria-selected:text-accent"
                    >
                      {command.label}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
