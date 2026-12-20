import { Link, useSearchParams } from 'react-router';
import { LEARNING_OUTCOMES, OUTCOME_IDS, SPRINTS, firstSentence, hasContent } from '../content/index';
import type { LearningOutcomeId } from '../content/index';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta('Sprints', 'Overzicht van sprint 1 t/m 8 van de minor Futureproof met AI!, met de aangetoonde leeruitkomsten per sprint.');

export default function Sprints() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('lu');
  const filter = OUTCOME_IDS.find((id) => id === raw) as LearningOutcomeId | undefined;
  const sprints = filter ? SPRINTS.filter((s) => s.demonstratedOutcomes.includes(filter)) : SPRINTS;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Sprints</h1>
      <div className="flex flex-wrap gap-2 text-sm" role="group" aria-label="Filter op leeruitkomst">
        <button type="button" aria-pressed={!filter} onClick={() => setParams({})} className={!filter ? 'text-accent' : 'text-muted'}>
          Alle
        </button>
        {LEARNING_OUTCOMES.map((lo) => (
          <button
            key={lo.id}
            type="button"
            aria-pressed={filter === lo.id}
            onClick={() => setParams({ lu: lo.id })}
            className={filter === lo.id ? 'text-accent' : 'text-muted'}
          >
            {lo.id}
          </button>
        ))}
      </div>
      <ol className="space-y-5">
        {sprints.map((sprint) => (
          <li key={sprint.number}>
            <Link to={`/sprints/${sprint.number}`} viewTransition className="font-medium text-accent">
              {sprint.title}
            </Link>
            <p className="text-sm text-muted">{sprint.period}</p>
            <p>{hasContent(sprint) ? firstSentence(sprint.summary) : sprint.summary}</p>
            <p className="mt-1 flex flex-wrap gap-1.5">
              {sprint.demonstratedOutcomes.map((id) => (
                <Tag key={id} id={id} />
              ))}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
