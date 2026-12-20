import { Link } from 'react-router';

export interface PrevNextLink {
  to: string;
  label: string;
}

/** Previous / next navigation at the end of a detail page. */
export function PrevNext({ prev, next }: { prev?: PrevNextLink; next?: PrevNextLink }) {
  return (
    <nav aria-label="Vorige en volgende" className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
      {prev ? (
        <Link
          to={prev.to}
          viewTransition
          rel="prev"
          className="group flex min-h-11 flex-col rounded-md border border-border px-4 py-3 transition-colors duration-150 hover:border-accent"
        >
          <span className="text-label uppercase text-subtle">← Vorige</span>
          <span className="mt-1 text-text group-hover:text-accent">{prev.label}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          to={next.to}
          viewTransition
          rel="next"
          className="group flex min-h-11 flex-col rounded-md border border-border px-4 py-3 text-left transition-colors duration-150 hover:border-accent sm:text-right"
        >
          <span className="text-label uppercase text-subtle">Volgende →</span>
          <span className="mt-1 text-text group-hover:text-accent">{next.label}</span>
        </Link>
      )}
    </nav>
  );
}
