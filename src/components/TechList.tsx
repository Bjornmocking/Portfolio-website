import { Link } from 'react-router';
import { PROJECTS, TECH_KINDS, TECH_NODES, TECH_USES, getTechKind } from '../content/index';
import type { TechKind } from '../content/index';

/** The sphere as a list: one row per project with the names it is linked to, in the order of the legend. */
export function TechList({ kind }: { kind: TechKind | null }) {
  return (
    <ul className="border-t border-border">
      {PROJECTS.map((p) => {
        const nodes = TECH_KINDS.flatMap((k) => TECH_NODES.filter((n) => n.kind === k.id && TECH_USES[p.slug]?.[n.id]));
        return (
          <li key={p.slug} className="border-b border-border py-4">
            <h3>
              <Link to={`/projecten/${p.slug}`} viewTransition className="inline-flex min-h-9 items-center font-semibold text-text hover:text-accent">
                {p.title} <span aria-hidden="true" className="ml-2 text-subtle">→</span>
              </Link>
            </h3>
            <ul className="mt-1 flex flex-wrap gap-1.5">
              {nodes.map((n) => {
                const { color, label } = getTechKind(n.kind);
                const dim = kind !== null && kind !== 'project' && kind !== n.kind;
                return (
                  <li
                    key={n.id}
                    className={`whitespace-nowrap rounded-sm border px-1.5 py-0.5 text-label font-medium tracking-normal transition-opacity duration-150 ${dim ? 'opacity-25' : ''}`}
                    style={{ color, borderColor: `${color}55`, backgroundColor: `${color}12` }}
                  >
                    {n.label}
                    <span className="sr-only"> ({label})</span>
                  </li>
                );
              })}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
