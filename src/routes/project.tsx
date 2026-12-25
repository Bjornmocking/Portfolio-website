import { Link } from 'react-router';
import type { Route } from './+types/project';
import {
  NEXT_STEPS,
  PLAYGROUND,
  PROJECTS,
  PROJECT_TEXT as TEXT,
  RELATED_TITLE,
  SCREENSHOT_TEXT,
  getGlossaryEntry,
  getOutcome,
  getProject,
  getProjectAchieved,
  getProjectEvidence,
  getProjectOutcomes,
  getProjectSprints,
  getProjectStories,
  getRelatedProjects,
  getScreenshots,
  hasInventedData,
  hasReflection,
  isFilled,
  sprintShortTitle,
} from '../content/index';
import { CaseHeader, CaseLayout, CaseSection, Paragraphs, ReflectionList } from '../components/CaseStudy';
import type { TocItem } from '../components/CaseStudy';
import { EvidenceList } from '../components/EvidenceList';
import { MatchPlaygroundSection } from '../components/MatchPlaygroundSection';
import { RelatedProjects } from '../components/RelatedProjects';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { ExplainedText, Term } from '../components/glossary/ExplainedText';
import { Disclosure } from '../components/ui/Disclosure';
import { Hint } from '../components/ui/Hint';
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
  const shots = getScreenshots(project.slug);
  const outcomes = getProjectOutcomes(project);
  const achieved = getProjectAchieved(project);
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
  const flow = stories.find(({ story }) => story.flow)?.story.flow;
  const technical = stories.filter(({ story }) => story.details);
  const hasRelated = getRelatedProjects(project.slug).length > 0;

  const toc: TocItem[] = [
    { id: 'probleem', label: TEXT.problem },
    { id: 'oplossing', label: TEXT.solution },
    ...(shots.length > 0 ? [{ id: 'beelden', label: SCREENSHOT_TEXT.title }] : []),
    { id: 'hoe-het-werkt', label: TEXT.howItWorks },
    ...(hasPlayground ? [{ id: PLAYGROUND.anchor, label: PLAYGROUND.title }] : []),
    { id: 'techniek', label: TEXT.techniques },
    { id: 'tijdlijn', label: TEXT.timeline },
    ...(isFilled(project.result) ? [{ id: 'resultaat', label: TEXT.result }] : []),
    ...(evidence.length > 0 ? [{ id: 'bewijsstukken', label: TEXT.evidence }] : []),
    ...(outcomes.length > 0 ? [{ id: 'leeruitkomsten', label: TEXT.outcomes }] : []),
    ...(hasReflection(project.reflection) ? [{ id: 'wat-ik-leerde', label: TEXT.learned }] : []),
    ...(hasRelated ? [{ id: 'hangt-samen-met', label: RELATED_TITLE }] : []),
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
        <CaseSection id="probleem" title={TEXT.problem}>
          <Paragraphs text={project.problem} />
        </CaseSection>

        <CaseSection id="oplossing" title={TEXT.solution}>
          <Paragraphs text={project.solution} />
        </CaseSection>

        {shots.length > 0 && (
          <CaseSection id="beelden" title={SCREENSHOT_TEXT.title}>
            <ScreenshotGallery key={project.slug} shots={shots} inventedData={hasInventedData(project.slug)} />
          </CaseSection>
        )}

        <CaseSection id="hoe-het-werkt" title={TEXT.howItWorks}>
          <Paragraphs text={project.howItWorks} />
          {flow && (
            <>
              <h3 className="mb-3 mt-8 text-small font-medium text-text">{TEXT.flow}</h3>
              <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-3 text-small text-text">
                    <span aria-hidden="true" className="font-semibold text-accent">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </>
          )}
          {technical.length > 0 && (
            <Disclosure label={TEXT.moreTech} className="mt-6">
              <div className="space-y-8">
                {technical.map(({ sprint, story }) => (
                  <div key={story.id}>
                    <p className="text-small text-subtle">Sprint {sprint.number}</p>
                    <h3 className="mb-3 mt-1 font-semibold text-text">{story.title}</h3>
                    <Paragraphs text={story.details!} />
                  </div>
                ))}
              </div>
            </Disclosure>
          )}
        </CaseSection>

        {hasPlayground && <MatchPlaygroundSection />}

        <CaseSection id="techniek" title={TEXT.techniques}>
          <Hint text={TEXT.techniquesIntro} touch={TEXT.techniquesIntroTouch} className="mb-4" />
          <ul className="flex flex-wrap gap-2">
            {project.techniques.map((id) => (
              <li key={id}>
                <Term id={id} className="press inline-flex min-h-11 items-center rounded-md border border-border px-3 text-small text-text hover:border-accent">
                  {getGlossaryEntry(id)?.term}
                </Term>
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection id="tijdlijn" title={TEXT.timeline}>
          <ol className="space-y-10 border-l border-border pl-6">
            {groups.map(({ sprint, items }) => (
              <li key={sprint.number} className="relative">
                <span aria-hidden="true" className="absolute -left-6 top-2 size-2.5 -translate-x-1/2 rounded-full bg-accent" />
                <h3 className="font-semibold text-text">
                  <Link to={`/sprints/${sprint.number}`} viewTransition className="text-accent underline underline-offset-4 hover:text-accent-hover">
                    Sprint {sprint.number}
                  </Link>
                  <span className="font-normal text-muted"> · {sprintShortTitle(sprint)}</span>
                </h3>
                <p className="mt-1 text-small text-subtle">{sprint.period}</p>
                <ul className="mt-4 space-y-5">
                  {items.map(({ story }) => (
                    <li key={story.id}>
                      <p className="font-medium text-text">{story.title}</p>
                      {/* A project with one story has the same text at the top of the page. */}
                      {!story.summary.startsWith(project.description) && <Paragraphs text={story.summary} className="mt-1 text-small" />}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </CaseSection>

        {isFilled(project.result) && (
          <CaseSection id="resultaat" title={TEXT.result}>
            <Paragraphs text={project.result} />
          </CaseSection>
        )}

        {evidence.length > 0 && (
          <CaseSection id="bewijsstukken" title={TEXT.evidence}>
            <EvidenceList links={evidence} />
          </CaseSection>
        )}

        {outcomes.length > 0 && (
          <CaseSection id="leeruitkomsten" title={TEXT.outcomes}>
            <p className="mb-6 max-w-prose text-muted">
              <ExplainedText text={TEXT.outcomesIntro} />
            </p>
            <ul className="space-y-3">
              {outcomes.map((id) => (
                <li key={id} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Tag id={id} variant={achieved.includes(id) ? 'achieved' : 'neutral'} />
                  <span className="text-text">{getOutcome(id)?.title}</span>
                </li>
              ))}
            </ul>
          </CaseSection>
        )}

        {hasReflection(project.reflection) && (
          <CaseSection id="wat-ik-leerde" title={TEXT.learned}>
            <ReflectionList reflection={project.reflection} />
          </CaseSection>
        )}

        {hasRelated && (
          <CaseSection id="hangt-samen-met" title={RELATED_TITLE}>
            <RelatedProjects slug={project.slug} />
          </CaseSection>
        )}

        <PrevNext
          prev={prev && { to: `/projecten/${prev.slug}`, label: prev.title }}
          next={next ? { to: `/projecten/${next.slug}`, label: next.title } : { to: NEXT_STEPS.projects.to, label: NEXT_STEPS.projects.title }}
        />
      </CaseLayout>
    </article>
  );
}
