import { Link } from 'react-router';
import { getRelatedProjects } from '../content/index';

/** Projects connected to this one, as link cards with the kind of connection and the reason. */
export function RelatedProjects({ slug }: { slug: string }) {
  const related = getRelatedProjects(slug);
  if (related.length === 0) return null;

  return (
    <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
      {related.map(({ project, label, reason }) => (
        <li key={project.slug}>
          <Link
            to={`/projecten/${project.slug}`}
            viewTransition
            className="group block h-full press rounded-lg border border-border bg-surface px-4 py-3 hover:border-accent"
          >
            <span className="block text-small text-subtle">{label}</span>
            <span className="block font-medium text-text transition-colors duration-150 group-hover:text-accent">{project.title}</span>
            <span className="mt-1 block text-small text-muted">{reason}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
