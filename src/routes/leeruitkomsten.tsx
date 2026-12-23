import { Link } from 'react-router';
import {
  LEARNING_OUTCOMES,
  NEXT_STEPS,
  visibleSprints,
} from '../content/index';
import { OutcomeCards } from '../components/OutcomeCards';
import { ExplainedText } from '../components/glossary/ExplainedText';
import { NextStep } from '../components/ui/NextStep';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('/leeruitkomsten');

/** Outcomes that are submitted or fit, but are not assessed yet. Only then the legend needs their labels. */
const hasPending = visibleSprints().some((s) =>
  [...(s.submittedOutcomes ?? []), ...(s.fittingOutcomes ?? [])].some((id) => !s.demonstratedOutcomes.includes(id)),
);

export default function Leeruitkomsten() {
  return (
    <div>
      <SectionHeading as="h1" eyebrow="Beoordeling" title="Leeruitkomsten" />
      <p className="-mt-2 mb-10 max-w-prose text-muted">
        <ExplainedText text="Een leeruitkomst is iets wat ik aan het eind van de minor moet kunnen. Hier zie je hoe vaak ik elke leeruitkomst heb aangetoond en in welke sprint. Alleen wat mijn docent met een voldoende beoordeelde, telt mee." />
      </p>

      <section aria-labelledby="voortgang" className="mb-14">
        <h2 id="voortgang" className="sr-only">
          Voortgang per leeruitkomst
        </h2>
        <OutcomeCards />
      </section>

      <section aria-labelledby="matrix">
        <SectionHeading id="matrix" title="Overzicht per sprint" />
        <div
          role="region"
          aria-label="Matrix van leeruitkomsten per sprint, scrollbaar"
          tabIndex={0}
          className="relative overflow-x-auto rounded-lg border border-border"
        >
          <table className="w-full sm:min-w-[34rem] border-collapse text-small">
            <caption className="sr-only">
              Leeruitkomsten LU1 t/m LU5 per sprint. Een vinkje betekent aangetoond en linkt naar het bewijs.
            </caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 w-14 bg-bg px-3 py-3 text-left text-label font-medium uppercase text-subtle sm:w-40">
                  <span className="sr-only sm:not-sr-only">Leeruitkomst</span>
                </th>
                {visibleSprints().map((s) => (
                  <th key={s.number} scope="col" className="py-1 text-center font-medium sm:px-1">
                    <Link to={`/sprints/${s.number}`} viewTransition className="inline-flex min-h-11 min-w-9 items-center justify-center text-accent">
                      <span aria-hidden="true">S{s.number}</span>
                      <span className="sr-only">Sprint {s.number}</span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LEARNING_OUTCOMES.map((lo) => (
                <tr key={lo.id} className="border-t border-border">
                  <th scope="row" className="sticky left-0 z-10 bg-bg px-3 py-3 text-left font-normal">
                    <span className="block font-semibold text-text">{lo.id}</span>
                    <span className="sr-only text-label text-subtle sm:not-sr-only sm:block">{lo.title}</span>
                  </th>
                  {visibleSprints().map((s) => {
                    const href = `/sprints/${s.number}#lu-${lo.id}`;
                    let cell: React.ReactNode;
                    if (s.demonstratedOutcomes.includes(lo.id)) {
                      cell = (
                        <Link
                          to={href}
                          viewTransition
                          aria-label={`${lo.id} aangetoond in sprint ${s.number}, bekijk bewijs`}
                          className="inline-flex min-h-11 min-w-9 items-center justify-center gap-0.5 font-semibold text-accent"
                        >
                          <span aria-hidden="true">✓</span>
                        </Link>
                      );
                    } else if (s.submittedOutcomes?.includes(lo.id) || s.fittingOutcomes?.includes(lo.id)) {
                      const submitted = s.submittedOutcomes?.includes(lo.id);
                      cell = (
                        <Link
                          to={href}
                          viewTransition
                          aria-label={`${lo.id} ${submitted ? 'ingediend' : 'past bij'} in sprint ${s.number}, nog niet aangetoond`}
                          className="inline-flex min-h-11 items-center justify-center text-label text-muted underline decoration-dotted underline-offset-4"
                        >
                          {submitted ? 'ingediend' : 'past bij'}
                        </Link>
                      );
                    } else {
                      cell = (
                        <span className="text-subtle">
                          <span aria-hidden="true">–</span>
                          <span className="sr-only">niet in deze sprint</span>
                        </span>
                      );
                    }
                    return (
                      <td key={s.number} className="py-1 text-center sm:px-1">
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-small text-muted">
          <li>
            <span className="font-semibold text-accent" aria-hidden="true">✓</span> aangetoond (beoordeeld als voldoende)
          </li>
          {hasPending && <li>
            <span className="text-label underline decoration-dotted underline-offset-4">ingediend</span> / <span className="text-label underline decoration-dotted underline-offset-4">past bij</span> telt nog niet mee
          </li>}
          <li>
            <span aria-hidden="true">–</span> niet in deze sprint
          </li>
        </ul>
      </section>

      <section aria-labelledby="omschrijvingen" className="mt-16">
        <SectionHeading id="omschrijvingen" title="De officiële omschrijving" />
        <dl className="divide-y divide-border border-y border-border">
          {LEARNING_OUTCOMES.map((lo) => (
            <div key={lo.id} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <dt className="flex items-center gap-2 font-medium text-text">
                <Tag id={lo.id} /> {lo.title}
              </dt>
              <dd className="max-w-prose text-muted">{lo.fullDesc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <NextStep step={NEXT_STEPS.outcomes} />
    </div>
  );
}
