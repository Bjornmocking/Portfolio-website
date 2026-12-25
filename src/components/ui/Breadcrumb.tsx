import { Link } from 'react-router';

export interface Crumb {
  label: string;
  to?: string;
}

/** Breadcrumb trail; the last item is the current page. */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Kruimelpad" className="mb-8 text-small">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-subtle">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {last || !item.to ? (
                <span aria-current={last ? 'page' : undefined} className="text-muted">
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} viewTransition className="press inline-block py-1 hover:text-accent">
                  <span className="link-line">{item.label}</span>
                </Link>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
