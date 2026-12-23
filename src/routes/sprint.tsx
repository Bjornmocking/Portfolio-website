import type { Route } from './+types/sprint';
import {
  LEARNING_OUTCOMES,
  NEXT_STEPS,
  firstSentence,
  getProjectsOfSprint,
  getVisibleSprint,
  visibleFeedback,
  visibleSprints,
  hasContent,
  isFilled,
  hasReflection,
  sprintShortTitle,
} from '../content/index';
import type { LearningOutcomeId, Sprint as SprintData } from '../content/index';
import { CaseHeader, CaseLayout, CaseSection, Paragraphs, ReflectionList } from '../components/CaseStudy';
import type { TocItem } from '../components/CaseStudy';
import { EvidenceList } from '../components/EvidenceList';
import { PresentButton } from '../components/PresentButton';
import { StoryBlock } from '../components/StoryBlock';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { PrevNext } from '../components/ui/PrevNext';
import { Tag } from '../components/ui/Tag';
import type { TagVariant } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';
import NotFound from './not-found';

const find = (nummer: string | undefined) => getVisibleSprint(Number(nummer));

export const meta = ({ params }: Route.MetaArgs) => pageMeta(`/sprints/${params.nummer}`);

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

export default function SprintPage({ params }: Route.ComponentProps) {
  const sprint = find(params.nummer);
  if (!sprint) return <NotFound />;

  const shown = visibleSprints();
  const index = shown.findIndex((s) => s.number === sprint.number);
  const prev = shown[index - 1];
  const next = shown[index + 1];
  const projects = getProjectsOfSprint(sprint.number);
  const started = hasContent(sprint);
  const title = sprintShortTitle(sprint);

  const outcomeRows = LEARNING_OUTCOMES.flatMap((lo) => {
    const status = statusOf(sprint, lo.id);
    const note = sprint.outcomeNotes?.[lo.id];
    return status || isFilled(note) ? [{ lo, status, note: isFilled(note) ? note : undefined }] : [];
  });
  const feedback = visibleFeedback(sprint);
  const reflection = sprint.reflection;
  const showReflection = hasReflection(reflection);

  const toc: TocItem[] = [
    { id: 'doel', label: 'Doel' },
    ...(started ? [{ id: 'wat-ik-deed', label: 'Wat ik deed' }] : []),
    { id: 'resultaat', label: 'Resultaat' },
    ...(sprint.evidenceLinks.length > 0 ? [{ id: 'bewijsstukken', label: 'Bewijsstukken' }] : []),
    ...(outcomeRows.length > 0 ? [{ id: 'leeruitkomsten', label: 'Leeruitkomsten' }] : []),
    ...(feedback.length > 0 ? [{ id: 'feedback', label: 'Feedback' }] : []),
    ...(sprint.adjustment ? [{ id: 'bijgestuurd', label: 'Bijgestuurd' }] : []),
    ...(showReflection ? [{ id: 'wat-ik-leerde', label: 'Wat ik leerde' }] : []),
  ];

  return (
    <article>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Sprints', to: '/sprints' }, { label: `Sprint ${sprint.number}` }]} />
      <CaseHeader eyebrow={`Sprint ${sprint.number} · ${sprint.period}`} title={title} lead={sprint.theme}>
        <div className="mt-6">
          <PresentButton key={sprint.number} sprint={sprint} />
        </div>
      </CaseHeader>

      <CaseLayout toc={toc}>
        {started && (
          <CaseSection id="wat-ik-deed" title="Wat ik deed">
            <div className="space-y-12">
              {sprint.stories.map((story) => (
                <StoryBlock key={story.id} story={story} />
              ))}
            </div>
            {projects.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-3 font-medium text-text">Projecten uit deze sprint</h3>
                <ul className="flex flex-wrap gap-2">
                  {projects.map((p) => (
                    <li key={p.slug}>
                      <Button to={`/projecten/${p.slug}`} variant="secondary">
                        {p.title} <span aria-hidden="true" className="link-arrow">→</span>
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CaseSection>
        )}

        <CaseSection id="resultaat" title="Resultaat">
          <div className="space-y-4">
            <Paragraphs text={sprint.summary} />
            {isFilled(sprint.result) && <Paragraphs text={sprint.result} />}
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
            <ul className="space-y-8 sm:space-y-10">
              {outcomeRows.map(({ lo, status, note }) => (
                <li key={lo.id} id={`lu-${lo.id}`} className="scroll-mt-24">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Tag id={lo.id} variant={(status ?? 'neutral') as TagVariant} statusLabel={false} />
                    <span className="font-medium text-text">{lo.title}</span>
                    {status && <span className="text-small text-subtle">{STATUS_LABELS[status]}</span>}
                  </p>
                  {note && <Paragraphs text={note} className="mt-3" />}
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
                  {item.parts ? (
                    <ul className="space-y-3">
                      {item.parts.map((part) => (
                        <li key={part.text} className="flex items-start gap-3 text-muted">
                          {part.outcome && (
                            <span className="mt-1 shrink-0">
                              <Tag id={part.outcome} statusLabel={false} />
                            </span>
                          )}
                          {/* The label replaces "LU2: " at the start of the quote. */}
                          <span>{part.text.replace(/^LU\d: /, '')}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Paragraphs text={item.comment} />
                  )}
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
              {sprint.adjustment.title !== 'Bijgestuurd' && (
                <h3 className="text-h3 font-semibold text-text">{sprint.adjustment.title}</h3>
              )}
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

        {reflection && showReflection && (
          <CaseSection id="wat-ik-leerde" title="Wat ik leerde">
            <ReflectionList reflection={reflection} />
          </CaseSection>
        )}

        <PrevNext
          prev={prev && { to: `/sprints/${prev.number}`, label: `Sprint ${prev.number}: ${sprintShortTitle(prev)}` }}
          next={
            next
              ? { to: `/sprints/${next.number}`, label: `Sprint ${next.number}: ${sprintShortTitle(next)}` }
              : { to: NEXT_STEPS.sprints.to, label: NEXT_STEPS.sprints.title }
          }
        />
      </CaseLayout>
    </article>
  );
}
