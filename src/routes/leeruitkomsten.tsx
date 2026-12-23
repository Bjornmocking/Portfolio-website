import {
  LEARNING_OUTCOMES,
  NEXT_STEPS,
} from '../content/index';
import { OutcomeCards } from '../components/OutcomeCards';
import { OutcomeMatrix } from '../components/OutcomeMatrix';
import { ExplainedText } from '../components/glossary/ExplainedText';
import { NextStep } from '../components/ui/NextStep';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('/leeruitkomsten');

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

      <Reveal as="section" aria-labelledby="matrix">
        <SectionHeading id="matrix" title="Overzicht per sprint" />
        <OutcomeMatrix />
      </Reveal>

      <Reveal as="section" aria-labelledby="omschrijvingen" className="mt-16">
        <SectionHeading id="omschrijvingen" title="De officiële omschrijving" />
        <dl className="divide-y divide-border border-y border-border">
          {LEARNING_OUTCOMES.map((lo) => (
            <div key={lo.id} className="grid gap-1 py-5 sm:grid-cols-[15rem_1fr] sm:gap-8">
              <dt className="flex items-center gap-2 self-start font-medium text-text">
                <Tag id={lo.id} /> {lo.title}
              </dt>
              <dd className="max-w-prose text-muted">{lo.fullDesc}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <NextStep step={NEXT_STEPS.outcomes} />
    </div>
  );
}
