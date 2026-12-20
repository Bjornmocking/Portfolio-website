import { Link } from 'react-router';
import type { Route } from './+types/project';
import {
  PROJECTS,
  getProject,
  getProjectEvidence,
  getProjectOutcomes,
  getProjectSprints,
  getProjectStories,
} from '../content/index';
import { EvidenceList } from '../components/EvidenceList';
import { StoryBlock } from '../components/StoryBlock';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';
import NotFound from './not-found';

export const meta = ({ params }: Route.MetaArgs) => {
  const project = getProject(params.slug);
  return project
    ? pageMeta(project.title, project.description)
    : pageMeta('Pagina niet gevonden', 'Deze pagina bestaat niet.');
};

export default function ProjectPage({ params }: Route.ComponentProps) {
  const project = getProject(params.slug);
  if (!project) return <NotFound />;

  const stories = getProjectStories(project);
  const evidence = getProjectEvidence(project);
  const outcomes = getProjectOutcomes(project);
  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prev = PROJECTS[index - 1];
  const next = PROJECTS[index + 1];

  return (
    <article className="space-y-10">
      <nav aria-label="Kruimelpad" className="text-sm text-muted">
        <Link to="/">Home</Link> / <Link to="/projecten">Projecten</Link> / <span aria-current="page">{project.title}</span>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">{project.title}</h1>
        <p>{project.description}</p>
        <p className="text-sm text-muted">
          Sprint{' '}
          {getProjectSprints(project).map((n, i) => (
            <span key={n}>
              {i > 0 && ', '}
              <Link to={`/sprints/${n}`} className="text-accent underline">
                {n}
              </Link>
            </span>
          ))}
        </p>
      </header>

      <section id="wat-ik-deed" className="space-y-6">
        <h2 className="text-xl font-semibold">Wat ik deed</h2>
        {stories.map(({ sprint, story }) => (
          <div key={story.id} className="space-y-1">
            <p className="text-sm text-muted">
              <Link to={`/sprints/${sprint.number}#${story.anchor ?? story.id}`} className="underline">
                Sprint {sprint.number}
              </Link>
            </p>
            <StoryBlock story={story} />
          </div>
        ))}
      </section>

      <section id="bewijsstukken" className="space-y-3">
        <h2 className="text-xl font-semibold">Bewijsstukken</h2>
        {evidence.length > 0 ? <EvidenceList links={evidence} /> : <p className="text-muted">Geen link beschikbaar; zie de beschrijving hierboven.</p>}
      </section>

      {outcomes.length > 0 && (
        <section id="leeruitkomsten" className="space-y-2">
          <h2 className="text-xl font-semibold">Past bij</h2>
          <p className="flex flex-wrap gap-1.5">
            {outcomes.map((id) => (
              <Tag key={id} id={id} />
            ))}
          </p>
          <p className="text-sm text-muted">Dit zijn de leeruitkomsten waar de stories van dit project bij passen. Beoordeelde leeruitkomsten staan per sprint.</p>
        </section>
      )}

      <nav aria-label="Vorig en volgend project" className="flex justify-between border-t border-border pt-6">
        {prev ? (
          <Link to={`/projecten/${prev.slug}`} viewTransition className="text-accent">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/projecten/${next.slug}`} viewTransition className="text-accent">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
