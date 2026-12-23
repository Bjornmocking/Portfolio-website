import { useEffect, useState } from 'react';
import { TECH_MAP_ID, TECH_MAP_TEXT } from '../content/index';

export const HOME_SECTIONS = [
  { id: 'sprints', label: 'Sprints' },
  { id: 'projecten', label: 'Projecten' },
  { id: TECH_MAP_ID, label: TECH_MAP_TEXT.nav },
  { id: 'leeruitkomsten', label: 'Leeruitkomsten' },
  { id: 'chatbot', label: 'Chatbot' },
  { id: 'vragen', label: 'Vragen' },
];

/** In-page section nav for the home page. Marks the section in view (scroll-spy). Hidden on mobile. */
export function HomeSectionNav() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        // First section (in page order) that is inside the detection band wins.
        setActive(HOME_SECTIONS.find((s) => visible.get(s.id))?.id ?? null);
      },
      // Detection band: a strip around the upper third of the viewport.
      { rootMargin: '-20% 0px -60% 0px' },
    );
    HOME_SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Onderdelen van deze pagina"
      className="sticky top-16 z-30 -mx-5 hidden border-b border-border bg-bg/80 px-5 backdrop-blur-md sm:-mx-8 sm:px-8 md:block"
    >
      <ul className="-ml-3 flex gap-1">
        {HOME_SECTIONS.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'true' : undefined}
              className="press inline-flex min-h-10 items-center px-3 text-small text-muted hover:text-text aria-[current=true]:text-accent"
            >
              <span className="link-line">{s.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
