import { Link } from 'react-router';
import type { Route } from './+types/project';
import {
  PLAYGROUND,
  PROJECTS,
  getOutcome,
  getProject,
  getProjectEvidence,
  getProjectOutcomes,
  getProjectSprints,
  getProjectStories,
  isFilled,
  hasReflection,
  sprintShortTitle,
} from '../content/index';
import { CaseHeader, CaseLayout, CaseSection, Paragraphs, ReflectionList } from '../components/CaseStudy';
import type { TocItem } from '../components/CaseStudy';
import { EvidenceList } from '../components/EvidenceList';
import { MatchPlaygroundSection } from '../components/MatchPlaygroundSection';
import { StoryBlock } from '../components/StoryBlock';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { PrevNext } from '../components/ui/PrevNext';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';
import NotFound from './not-found';

export const meta = ({ params }: Route.MetaArgs) => pageMeta(`/projecten/${params.slug}`);

export default function ProjectPage({ params }: Route.ComponentProps) {
  const project = getProject(params.slug);
  if (!project) return <NotFound />;

  const stories = getProjectStories(project);
  const evidence = getProjectEvidence(project);
  const outcomes = getProjectOutcomes(project);
  const sprints = getProjectSprints(project);
  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prev = PROJECTS[index - 1];
  const next = PROJECTS[index + 1];

  const hasPlayground = project.slug === PLAYGROUND.projectSlug;

  // Stories grouped by sprint, in sprint order.
  const groups = sprints.map((n) => ({
    sprint: stories.find((s) => s.sprint.number === n)!.sprint,
    items: stories.filter((s) => s.sprint.number === n),
  }));

  const toc: TocItem[] = [
    { id: 'doel', label: 'Doel' },
    { id: 'wat-ik-deed', label: 'Wat ik deed' },
    ...(hasPlayground ? [{ id: PLAYGROUND.anchor, label: PLAYGROUND.title }] : []),
    ...(isFilled(project.result) ? [{ id: 'resultaat', label: 'Resultaat' }] : []),
    ...(evidence.length > 0 ? [{ id: 'bewijsstukken', label: 'Bewijsstukken' }] : []),
    ...(outcomes.length > 0 ? [{ id: 'leeruitkomsten', label: 'Leeruitkomsten' }] : []),
    ...(hasReflection(project.reflection) ? [{ id: 'wat-ik-leerde', label: 'Wat ik leerde' }] : []),
  ];

  return (
    <article>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Projecten', to: '/projecten' }, { label: project.title }]} />
      <CaseHeader
        eyebrow={`Project · ${sprints.length > 1 ? 'Sprints' : 'Sprint'} ${sprints.join(', ')}`}
        title={project.title}
        lead={project.description}
      >
        {hasPlayground && (
          <p className="mt-4">
            <a
              href={`#${PLAYGROUND.anchor}`}
              className="inline-flex min-h-11 items-center text-small text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              {PLAYGROUND.headerLink}
            </a>
          </p>
        )}
      </CaseHeader>

      <CaseLayout toc={toc}>
        <CaseSection id="wat-ik-deed" title="Wat ik deed">
          <div className="space-y-14">
            {groups.map(({ sprint, items }) => (
              <div key={sprint.number} className="space-y-10">
                <h3 className="text-small text-subtle">
                  <Link to={`/sprints/${sprint.number}`} viewTransition className="text-accent underline underline-offset-4">
                    Sprint {sprint.number}
                  </Link>{' '}
                  · {sprintShortTitle(sprint)}
                </h3>
                {items.map(({ story }) => (
                  <StoryBlock key={story.id} story={story} />
                ))}
              </div>
            ))}
          </div>
        </CaseSection>

        {hasPlayground && <MatchPlaygroundSection />}

        {isFilled(project.result) && (
          <CaseSection id="resultaat" title="Resultaat">
            <Paragraphs text={project.result} />
          </CaseSection>
        )}

        {evidence.length > 0 && (
          <CaseSection id="bewijsstukken" title="Bewijsstukken">
            <EvidenceList links={evidence} />
          </CaseSection>
        )}

        {outcomes.length > 0 && (
          <CaseSection id="leeruitkomsten" title="Leeruitkomsten">
            <ul className="space-y-3">
              {outcomes.map((id) => (
                <li key={id} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Tag id={id} variant="fitting" statusLabel={false} />
                  <span className="text-text">{getOutcome(id)?.title}</span>
                  <span className="text-small text-subtle">Past bij</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-prose text-small text-muted">
              Dit zijn de leeruitkomsten waar de stories van dit project bij passen. Of een leeruitkomst is aangetoond, staat per
              sprint op de pagina van die sprint.
            </p>
          </CaseSection>
        )}

        {hasReflection(project.reflection) && (
          <CaseSection id="wat-ik-leerde" title="Wat ik leerde">
            <ReflectionList reflection={project.reflection} />
            <p className="mt-4 max-w-prose text-small text-muted">
              De reflecties per sprint staan op de sprintpagina's:{' '}
              {sprints.map((n, i) => (
                <span key={n}>
                  {i > 0 && ', '}
                  <Link to={`/sprints/${n}#wat-ik-leerde`} viewTransition className="text-accent underline underline-offset-4">
                    Sprint {n}
                  </Link>
                </span>
              ))}
              .
            </p>
          </CaseSection>
        )}

        <PrevNext
          prev={prev && { to: `/projecten/${prev.slug}`, label: prev.title }}
          next={next && { to: `/projecten/${next.slug}`, label: next.title }}
        />
      </CaseLayout>
    </article>
  );
}
