import { Link } from 'react-router';
import { PROJECTS, getProjectOutcomes, getProjectSprints } from '../content/index';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta('Projecten', 'Mijn losse projecten uit de minor Futureproof met AI!, als case studies.');

export default function Projecten() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Projecten</h1>
      <ul className="space-y-5">
        {PROJECTS.map((project) => (
          <li key={project.slug}>
            <Link to={`/projecten/${project.slug}`} viewTransition className="font-medium text-accent">
              {project.title}
            </Link>
            <p className="text-muted">{project.description}</p>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <span>Sprint {getProjectSprints(project).join(', ')}</span>
              {getProjectOutcomes(project).map((id) => (
                <Tag key={id} id={id} />
              ))}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
