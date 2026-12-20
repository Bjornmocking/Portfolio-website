import { useSearchParams } from 'react-router';
import { LEARNING_OUTCOMES, OUTCOME_IDS, SPRINTS, firstSentence, hasContent, sprintShortTitle } from '../content/index';
import type { LearningOutcomeId } from '../content/index';
import { ItemList, ListItem } from '../components/ui/ListItem';
import { Placeholder } from '../components/ui/Placeholder';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tag } from '../components/ui/Tag';
import { ToggleChip } from '../components/ui/ToggleChip';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta('Sprints', 'Overzicht van sprint 1 t/m 8 van de minor Futureproof met AI!, met de aangetoonde leeruitkomsten per sprint.');

export default function Sprints() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('lu');
  const filter = OUTCOME_IDS.find((id) => id === raw);
  const sprints = filter ? SPRINTS.filter((s) => s.demonstratedOutcomes.includes(filter)) : SPRINTS;

  const select = (id?: LearningOutcomeId) =>
    setParams(id ? { lu: id } : {}, { replace: true, preventScrollReset: true });

  return (
    <div>
      <SectionHeading as="h1" eyebrow="Minor Futureproof met AI!" title="Sprints" />
      <p className="-mt-4 mb-10 max-w-prose text-muted">
        Acht sprints van twee weken. Per sprint zie je wat ik deed, wat het opleverde en welke leeruitkomsten zijn aangetoond.
      </p>

      <div role="group" aria-label="Filter op leeruitkomst" className="flex flex-wrap gap-2">
        <ToggleChip pressed={!filter} onClick={() => select()}>
          Alle
        </ToggleChip>
        {LEARNING_OUTCOMES.map((lo) => (
          <ToggleChip key={lo.id} pressed={filter === lo.id} onClick={() => select(lo.id)}>
            {lo.id}
          </ToggleChip>
        ))}
      </div>
      <p className="mb-8 mt-3 text-small text-subtle">
        Het filter kijkt alleen naar leeruitkomsten die in die sprint zijn beoordeeld als voldoende.
      </p>

      <p role="status" className="sr-only">
        {sprints.length} {sprints.length === 1 ? 'sprint' : 'sprints'} getoond
      </p>

      {sprints.length > 0 ? (
        <ItemList>
          {sprints.map((sprint) => (
            <ListItem
              key={sprint.number}
              to={`/sprints/${sprint.number}`}
              meta={
                <>
                  <span className="block font-medium text-muted">Sprint {sprint.number}</span>
                  <span className="block">{sprint.period}</span>
                </>
              }
              title={sprintShortTitle(sprint)}
              description={
                hasContent(sprint) ? (
                  firstSentence(sprint.summary)
                ) : (
                  <Placeholder>{`[AANVULLEN: resultaat van sprint ${sprint.number}]`}</Placeholder>
                )
              }
              aside={sprint.demonstratedOutcomes.map((id) => (
                <Tag key={id} id={id} />
              ))}
            />
          ))}
        </ItemList>
      ) : (
        <p className="rounded-md border border-dashed border-border px-4 py-6 text-muted">
          Geen sprints gevonden waarin {filter} is aangetoond.
        </p>
      )}
    </div>
  );
}
