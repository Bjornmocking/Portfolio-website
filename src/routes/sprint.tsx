import { Link } from 'react-router';
import type { Route } from './+types/sprint';
import { LEARNING_OUTCOMES, SPRINTS, getOutcome, getProjectsOfSprint, getSprint, hasContent } from '../content/index';
import type { LearningOutcomeId, Sprint as SprintData } from '../content/index';
import { EvidenceList } from '../components/EvidenceList';
import { StoryBlock } from '../components/StoryBlock';
import { Placeholder } from '../components/ui/Placeholder';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';
import NotFound from './not-found';

const find = (nummer: string | undefined) => getSprint(Number(nummer));

export const meta = ({ params }: Route.MetaArgs) => {
  const sprint = find(params.nummer);
  return sprint
    ? pageMeta(sprint.title, sprint.theme)
    : pageMeta('Pagina niet gevonden', 'Deze pagina bestaat niet.');
};

type Status = 'achieved' | 'submitted' | 'fitting' | 'none';

const statusOf = (sprint: SprintData, id: LearningOutcomeId): Status => {
  if (sprint.demonstratedOutcomes.includes(id)) return 'achieved';
  if (sprint.submittedOutcomes?.includes(id)) return 'submitted';
  if (sprint.fittingOutcomes?.includes(id)) return 'fitting';
  return 'none';
};

const STATUS_LABELS: Record<Status, string> = {
  achieved: 'Behaald',
  submitted: 'Ingediend, nog niet beoordeeld',
  fitting: 'Past bij',
  none: 'Niet aan bod gekomen',
};

export default function SprintPage({ params }: Route.ComponentProps) {
  const sprint = find(params.nummer);
  if (!sprint) return <NotFound />;

  const index = SPRINTS.findIndex((s) => s.number === sprint.number);
  const prev = SPRINTS[index - 1];
  const next = SPRINTS[index + 1];
  const projects = getProjectsOfSprint(sprint.number);
  const started = hasContent(sprint);

  return (
    <article className="space-y-10">
      <nav aria-label="Kruimelpad" className="text-sm text-muted">
        <Link to="/">Home</Link> / <Link to="/sprints">Sprints</Link> / <span aria-current="page">Sprint {sprint.number}</span>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">{sprint.title}</h1>
        <p className="text-muted">{sprint.period}</p>
      </header>

      <section id="doel" className="space-y-2">
        <h2 className="text-xl font-semibold">Doel</h2>
        <p>{sprint.theme}</p>
      </section>

      <section id="wat-ik-deed" className="space-y-6">
        <h2 className="text-xl font-semibold">Wat ik deed</h2>
        {started ? sprint.stories.map((story) => <StoryBlock key={story.id} story={story} />) : <p className="text-muted">Nog geen stories.</p>}
        {sprint.adjustment && (
          <div id="bijgestuurd" className="space-y-1">
            <h3 className="text-lg font-semibold">{sprint.adjustment.title}</h3>
            {sprint.adjustment.outcomes && (
              <p className="flex items-center gap-1.5 text-sm text-muted">
                Past bij {sprint.adjustment.outcomes.map((id) => <Tag key={id} id={id} />)}
              </p>
            )}
            <p>{sprint.adjustment.text}</p>
          </div>
        )}
        {projects.length > 0 && (
          <p className="text-sm text-muted">
            Projecten uit deze sprint:{' '}
            {projects.map((p, i) => (
              <span key={p.slug}>
                {i > 0 && ', '}
                <Link to={`/projecten/${p.slug}`} className="text-accent underline">
                  {p.title}
                </Link>
              </span>
            ))}
          </p>
        )}
      </section>

      <section id="resultaat" className="space-y-2">
        <h2 className="text-xl font-semibold">Resultaat</h2>
        <p>{sprint.summary}</p>
        {sprint.assessmentNote && <p className="text-muted">{sprint.assessmentNote}</p>}
      </section>

      <section id="bewijsstukken" className="space-y-3">
        <h2 className="text-xl font-semibold">Bewijsstukken</h2>
        {sprint.evidenceLinks.length > 0 ? (
          <EvidenceList links={sprint.evidenceLinks} />
        ) : (
          <p className="text-muted">Nog geen bewijsstukken.</p>
        )}
      </section>

      <section id="leeruitkomsten" className="space-y-4">
        <h2 className="text-xl font-semibold">Aangetoonde leeruitkomsten</h2>
        <ul className="space-y-4">
          {LEARNING_OUTCOMES.map((lo) => {
            const status = statusOf(sprint, lo.id);
            const note = sprint.outcomeNotes?.[lo.id];
            const gap = sprint.outcomePlaceholders?.[lo.id];
            return (
              <li key={lo.id} id={`lu-${lo.id}`} className="scroll-mt-24">
                <p className="flex flex-wrap items-center gap-2">
                  <Tag id={lo.id} />
                  <span className="font-medium">{getOutcome(lo.id)?.title}</span>
                  <span className="text-sm text-muted">{STATUS_LABELS[status]}</span>
                </p>
                {note && <p className="mt-1 whitespace-pre-line text-sm text-muted">{note}</p>}
                {gap && (
                  <p className="mt-1">
                    <Placeholder>{gap}</Placeholder>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {sprint.feedback && sprint.feedback.length > 0 && (
        <section id="feedback" className="space-y-4">
          <h2 className="text-xl font-semibold">Feedback</h2>
          {sprint.feedback.map((item, i) => (
            <div key={i} className="space-y-1">
              <p className="text-sm text-muted">
                {item.from} · {item.date}
              </p>
              <p>{item.comment}</p>
              {item.action && (
                <p className="text-sm">
                  <span className="text-muted">Mijn actie: </span>
                  {item.action}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      <section id="wat-ik-leerde" className="space-y-3">
        <h2 className="text-xl font-semibold">Wat ik leerde</h2>
        {sprint.reflection ? (
          <dl className="space-y-3">
            <div>
              <dt className="text-sm text-muted">Wat heb je geleerd?</dt>
              <dd>{sprint.reflection.learned}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Wat behoud je?</dt>
              <dd>{sprint.reflection.keep}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Wat ga je anders doen?</dt>
              <dd>{sprint.reflection.change}</dd>
            </div>
          </dl>
        ) : (
          <Placeholder>{`[AANVULLEN: reflectie van sprint ${sprint.number}]`}</Placeholder>
        )}
      </section>

      <nav aria-label="Vorige en volgende sprint" className="flex justify-between border-t border-border pt-6">
        {prev ? (
          <Link to={`/sprints/${prev.number}`} viewTransition className="text-accent">
            ← Sprint {prev.number}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/sprints/${next.number}`} viewTransition className="text-accent">
            Sprint {next.number} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
