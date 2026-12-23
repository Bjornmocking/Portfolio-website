import { Link } from 'react-router';
import type { ReactNode } from 'react';

/** Parent list: applies the dim-siblings hover (see `.dim-list` in index.css). */
export function ItemList({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <ul className={`dim-list divide-y divide-border border-y border-border ${className}`}>{children}</ul>;
}

/** Row link with meta, title and description. Render inside <ItemList>. */
export function ListItem({
  to,
  title,
  meta,
  description,
  aside,
  footer,
}: {
  to: string;
  title: ReactNode;
  meta?: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  /** Rendered under the row link, outside it, so it can hold links of its own. */
  footer?: ReactNode;
}) {
  return (
    <li>
      <Link
        to={to}
        viewTransition
        className="group grid gap-x-8 gap-y-1 rounded-none px-1 py-5 transition-colors duration-150 active:bg-surface sm:grid-cols-[9rem_1fr_auto] sm:items-baseline"
      >
        <span className="text-small text-subtle">{meta}</span>
        <span className="min-w-0">
          <span className="block font-medium text-text transition-colors duration-150 group-hover:text-accent group-focus-visible:text-accent">
            {title}
            <span aria-hidden="true" className="ml-2 text-subtle transition-colors duration-150 group-hover:text-accent">→</span>
          </span>
          {description && <span className="mt-1 block max-w-prose text-small text-muted">{description}</span>}
        </span>
        {aside && <span className="mt-2 flex flex-wrap gap-1.5 sm:mt-0 sm:justify-end">{aside}</span>}
      </Link>
      {footer}
    </li>
  );
}
