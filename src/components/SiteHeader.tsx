import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, MessageCircle, Search, X } from 'lucide-react';
import { CHAT_TEXT, SITE } from '../content/index';
import { Container } from './ui/Container';

export const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/sprints', label: 'Sprints' },
  { to: '/projecten', label: 'Projecten' },
  { to: '/leeruitkomsten', label: 'Leeruitkomsten' },
  { to: '/over-mij', label: 'Over mij' },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `press inline-block rounded-md px-3 py-2 text-small ${
    isActive ? 'text-accent' : 'text-muted hover:text-text'
  }`;

function openCommandMenu() {
  window.dispatchEvent(new CustomEvent('open-command-menu'));
}

const FOCUSABLE = 'a[href], button:not([disabled])';

function MobileMenu({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    document.body.setAttribute('data-scroll-locked', '');
    dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.removeAttribute('data-scroll-locked');
      previous?.focus();
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex flex-col bg-bg md:hidden"
    >
      <div className="flex h-16 items-center justify-between px-5">
        <span className="font-semibold text-text">{SITE.name}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Sluit menu"
          className="press inline-flex size-11 items-center justify-center rounded-md text-text hover:text-accent"
        >
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Mobiel menu" className="flex-1 overflow-y-auto px-5 pb-10 pt-6">
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                viewTransition
                onClick={onClose}
                className={({ isActive }) =>
                  `flex min-h-11 items-center border-b border-border py-3 text-h2 font-semibold ${
                    isActive ? 'text-accent' : 'text-text'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            onClose();
            openCommandMenu();
          }}
          className="press mt-8 inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-small text-muted hover:text-accent"
        >
          <Search className="size-4" aria-hidden="true" /> Zoeken
        </button>
      </nav>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const close = useCallback(() => setOpen(false), []);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
  // Close the overlay on any navigation (e.g. via the chatbot).
  useEffect(() => close(), [location.pathname, close]);

  return (
    <header className="header-glow sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" viewTransition className="rounded-md py-2 font-semibold tracking-tight text-text">
          {SITE.name}
        </Link>

        <nav aria-label="Hoofdnavigatie" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} viewTransition className={linkClass}>
                  <span className="link-line">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}
            aria-label={CHAT_TEXT.openShort}
            className="press inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-accent px-3 text-small font-semibold text-bg hover:bg-accent-hover min-[1200px]:hidden"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            <span className="max-[359px]:hidden">{CHAT_TEXT.short}</span>
          </button>
          <button
            type="button"
            onClick={openCommandMenu}
            aria-label="Zoeken en snel navigeren"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-3.5 text-small text-muted press hover:border-accent hover:text-accent"
          >
            <Search className="size-4" aria-hidden="true" />
            <kbd className="hidden font-sans text-label sm:inline" aria-hidden="true">
              {isMac ? '⌘K' : 'Ctrl K'}
            </kbd>
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            className="press inline-flex size-11 items-center justify-center rounded-md text-text hover:text-accent md:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </Container>
      {/* Portal: the header's backdrop-filter would otherwise trap position:fixed inside the header. */}
      {open && createPortal(<MobileMenu onClose={close} />, document.body)}
    </header>
  );
}
