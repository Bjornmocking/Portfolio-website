import { Link, NavLink, Outlet } from 'react-router';
import { SITE } from '../content/index';

const NAV = [
  { to: '/sprints', label: 'Sprints' },
  { to: '/projecten', label: 'Projecten' },
  { to: '/leeruitkomsten', label: 'Leeruitkomsten' },
  { to: '/dagboek', label: 'Dagboek' },
  { to: '/over-mij', label: 'Over mij' },
];

export default function Layout() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">
        Naar de inhoud
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
        <nav aria-label="Hoofdnavigatie" className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link to="/" viewTransition className="font-semibold">
            {SITE.name}
          </Link>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  viewTransition
                  className={({ isActive }) => (isActive ? 'text-accent' : 'text-muted hover:text-text')}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" className="mx-auto max-w-5xl px-4 py-10">
        <Outlet />
      </main>
      <footer className="border-t border-border px-4 py-6 text-center text-sm text-muted">
        {SITE.name} · {SITE.minorTitle}
      </footer>
    </>
  );
}
