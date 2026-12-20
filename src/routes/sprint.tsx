import type { Route } from './+types/sprint';
import {
  LEARNING_OUTCOMES,
  SPRINTS,
  firstSentence,
  getProjectsOfSprint,
  getSprint,
  hasContent,
  sprintShortTitle,
} from '../content/index';
import type { LearningOutcomeId, Sprint as SprintData } from '../content/index';
import { CaseHeader, CaseLayout, CaseSection, Paragraphs } from '../components/CaseStudy';
import type { TocItem } from '../components/CaseStudy';
import { EvidenceList } from '../components/EvidenceList';
import { StoryBlock } from '../components/StoryBlock';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Placeholder } from '../components/ui/Placeholder';
import { PrevNext } from '../components/ui/PrevNext';
import { Tag } from '../components/ui/Tag';
import type { TagVariant } from '../components/ui/Tag';
import { Link } from 'react-router';
import { pageMeta } from '../lib/meta';
import NotFound from './not-found';

const find = (nummer: string | undefined) => getSprint(Number(nummer));

export const meta = ({ params }: Route.MetaArgs) => {
  const sprint = find(params.nummer);
  return sprint
    ? pageMeta(`Sprint ${sprint.number}: ${sprintShortTitle(sprint)}`, firstSentence(sprint.summary))
    : pageMeta('Pagina niet gevonden', 'Deze pagina bestaat niet.');
};

type Status = 'achieved' | 'submitted' | 'fitting';

const statusOf = (sprint: SprintData, id: LearningOutcomeId): Status | undefined => {
  if (sprint.demonstratedOutcomes.includes(id)) return 'achieved';
  if (sprint.submittedOutcomes?.includes(id)) return 'submitted';
  if (sprint.fittingOutcomes?.includes(id)) return 'fitting';
  return undefined;
};

const STATUS_LABELS: Record<Status, string> = {
  achieved: 'Aangetoond (beoordeeld als voldoende)',
  submitted: 'Ingediend, nog niet beoordeeld',
  fitting: 'Past bij, nog niet ingediend',
};

const REFLECTION_LABELS = [
  ['learned', 'Wat ik leerde'],
  ['keep', 'Wat ik behoud'],
  ['change', 'Wat ik anders ga doen'],
] as const;

export default function SprintPage({ params }: Route.ComponentProps) {
  const sprint = find(params.nummer);
  if (!sprint) return <NotFound />;

  const index = SPRINTS.findIndex((s) => s.number === sprint.number);
  const prev = SPRINTS[index - 1];
  const next = SPRINTS[index + 1];
  const projects = getProjectsOfSprint(sprint.number);
  const started = hasContent(sprint);
  const title = sprintShortTitle(sprint);

  const outcomeRows = LEARNING_OUTCOMES.flatMap((lo) => {
    const status = statusOf(sprint, lo.id);
    const note = sprint.outcomeNotes?.[lo.id];
    const gap = sprint.outcomePlaceholders?.[lo.id];
    return status || note || gap ? [{ lo, status, note, gap }] : [];
  });
  const feedback = sprint.feedback ?? [];

  const toc: TocItem[] = [
    { id: 'doel', label: 'Doel' },
    ...(started ? [{ id: 'wat-ik-deed', label: 'Wat ik deed' }] : []),
    { id: 'resultaat', label: 'Resultaat' },
    ...(sprint.evidenceLinks.length > 0 ? [{ id: 'bewijsstukken', label: 'Bewijsstukken' }] : []),
    ...(outcomeRows.length > 0 ? [{ id: 'leeruitkomsten', label: 'Leeruitkomsten' }] : []),
    ...(feedback.length > 0 ? [{ id: 'feedback', label: 'Feedback' }] : []),
    ...(sprint.adjustment ? [{ id: 'bijgestuurd', label: 'Bijgestuurd' }] : []),
    { id: 'wat-ik-leerde', label: 'Wat ik leerde' },
  ];

  return (
    <article>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Sprints', to: '/sprints' }, { label: `Sprint ${sprint.number}` }]} />
      <CaseHeader eyebrow={`Sprint ${sprint.number} · ${sprint.period}`} title={title} lead={sprint.theme} />

      <CaseLayout toc={toc}>
        {started && (
          <CaseSection id="wat-ik-deed" title="Wat ik deed">
            <div className="space-y-12">
              {sprint.stories.map((story) => (
                <StoryBlock key={story.id} story={story} />
              ))}
            </div>
            {projects.length > 0 && (
              <p className="mt-10 text-small text-muted">
                Projecten uit deze sprint:{' '}
                {projects.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && ', '}
                    <Link to={`/projecten/${p.slug}`} viewTransition className="text-accent underline underline-offset-4">
                      {p.title}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </CaseSection>
        )}

        <CaseSection id="resultaat" title="Resultaat">
          <div className="space-y-4">
            <Paragraphs text={sprint.summary} />
            {sprint.assessmentNote && (
              <p className="max-w-prose border-l-2 border-accent/40 pl-4 text-text">{sprint.assessmentNote}</p>
            )}
          </div>
        </CaseSection>

        {sprint.evidenceLinks.length > 0 && (
          <CaseSection id="bewijsstukken" title="Bewijsstukken">
            <EvidenceList links={sprint.evidenceLinks} />
          </CaseSection>
        )}

        {outcomeRows.length > 0 && (
          <CaseSection id="leeruitkomsten" title="Leeruitkomsten">
            <ul className="space-y-10">
              {outcomeRows.map(({ lo, status, note, gap }) => (
                <li key={lo.id} id={`lu-${lo.id}`} className="scroll-mt-24">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Tag id={lo.id} variant={(status ?? 'neutral') as TagVariant} statusLabel={false} />
                    <span className="font-medium text-text">{lo.title}</span>
                    {status && <span className="text-small text-subtle">{STATUS_LABELS[status]}</span>}
                  </p>
                  {note && <Paragraphs text={note} className="mt-3" />}
                  {gap && (
                    <p className="mt-3">
                      <Placeholder>{gap}</Placeholder>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </CaseSection>
        )}

        {feedback.length > 0 && (
          <CaseSection id="feedback" title="Feedback">
            <ul className="space-y-8">
              {feedback.map((item, i) => (
                <li key={i} className="max-w-prose space-y-2">
                  <p className="text-small text-subtle">
                    {item.from} · {item.date}
                  </p>
                  <p className="text-muted">{item.comment}</p>
                  {item.action && (
                    <p className="text-small text-muted">
                      <span className="text-subtle">Mijn actie: </span>
                      {item.action}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </CaseSection>
        )}

        {sprint.adjustment && (
          <CaseSection id="bijgestuurd" title="Bijgestuurd">
            <div className="max-w-prose space-y-3">
              <h3 className="text-h3 font-semibold text-text">{sprint.adjustment.title}</h3>
              {sprint.adjustment.outcomes && (
                <p className="flex flex-wrap items-center gap-1.5 text-small text-muted">
                  Past bij
                  {sprint.adjustment.outcomes.map((id) => (
                    <Tag key={id} id={id} variant="fitting" statusLabel={false} />
                  ))}
                </p>
              )}
              <Paragraphs text={sprint.adjustment.text} />
            </div>
          </CaseSection>
        )}

        <CaseSection id="wat-ik-leerde" title="Wat ik leerde">
          {sprint.reflection ? (
            <dl className="max-w-prose space-y-6">
              {REFLECTION_LABELS.map(([key, label]) => (
                <div key={key}>
                  <dt className="text-label font-medium uppercase text-subtle">{label}</dt>
                  <dd className="mt-1 text-muted">{sprint.reflection![key]}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <Placeholder>{`[AANVULLEN: reflectie van sprint ${sprint.number}]`}</Placeholder>
          )}
        </CaseSection>

        <PrevNext
          prev={prev && { to: `/sprints/${prev.number}`, label: `Sprint ${prev.number}: ${sprintShortTitle(prev)}` }}
          next={next && { to: `/sprints/${next.number}`, label: `Sprint ${next.number}: ${sprintShortTitle(next)}` }}
        />
      </CaseLayout>
    </article>
  );
}
