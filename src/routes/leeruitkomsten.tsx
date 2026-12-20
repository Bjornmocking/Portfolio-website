import { Link } from 'react-router';
import {
  ABOVE_LEVEL_MINIMUM,
  LEARNING_OUTCOMES,
  SPRINTS,
  getOutcomeProgress,
  getTotalAchieved,
} from '../content/index';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta('Leeruitkomsten', 'Matrix van leeruitkomsten LU1 t/m LU5 tegen sprint 1 t/m 8, met een link naar het bewijs per cel.');

export default function Leeruitkomsten() {
  const progress = getOutcomeProgress();
  const total = getTotalAchieved();
  const short = ABOVE_LEVEL_MINIMUM - total;
  const belowMinimum = progress.filter((p) => p.achieved < p.required);

  return (
    <div>
      <SectionHeading as="h1" eyebrow="Beoordeling" title="Leeruitkomsten" />
      <p className="-mt-4 mb-10 max-w-prose text-muted">
        Per leeruitkomst zie je in welke sprint die is aangetoond. Alleen leeruitkomsten die als voldoende zijn beoordeeld tellen mee.
      </p>

      <section aria-labelledby="voortgang" className="mb-14">
        <h2 id="voortgang" className="sr-only">
          Voortgang per leeruitkomst
        </h2>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
          {progress.map((p) => {
            const lo = LEARNING_OUTCOMES.find((l) => l.id === p.id)!;
            const pct = Math.min(100, Math.round((p.achieved / p.required) * 100));
            return (
              <li key={p.id}>
                <p className="flex items-baseline gap-2">
                  <Tag id={p.id} />
                  <span className="text-small text-muted">{lo.title}</span>
                </p>
                <p className="mt-2 text-h3 font-semibold text-text">
                  {p.achieved} <span className="text-small font-normal text-subtle">van minimaal {p.required}</span>
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-sm bg-surface-raised" aria-hidden="true">
                  <div className="h-full rounded-sm bg-accent" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 max-w-prose text-text">
          Totaal {total} van minimaal {ABOVE_LEVEL_MINIMUM} voldoendes voor Boven niveau.{' '}
          <span className="text-muted">
            {belowMinimum.length === 0 ? 'Alle minimumeisen per leeruitkomst zijn gehaald' : `Nog onder het minimum: ${belowMinimum.map((p) => p.id).join(', ')}`}
            {short > 0 ? `, nog ${short} ${short === 1 ? 'voldoende' : 'voldoendes'} te weinig voor Boven niveau.` : ' en het totaal voor Boven niveau is gehaald.'}
          </span>
        </p>
      </section>

      <section aria-labelledby="matrix">
        <h2 id="matrix" className="mb-4 text-h2 font-semibold text-text">
          Matrix per sprint
        </h2>
        <div
          role="region"
          aria-label="Matrix van leeruitkomsten per sprint, scrollbaar"
          tabIndex={0}
          className="relative overflow-x-auto rounded-md border border-border"
        >
          <table className="w-full min-w-[34rem] border-collapse text-small">
            <caption className="sr-only">
              Leeruitkomsten LU1 t/m LU5 per sprint. Een vinkje betekent aangetoond en linkt naar het bewijs.
            </caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 w-32 bg-bg px-3 py-3 text-left text-label font-medium uppercase text-subtle">
                  Leeruitkomst
                </th>
                {SPRINTS.map((s) => (
                  <th key={s.number} scope="col" className="px-1 py-3 text-center font-medium">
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
                    <span className="block text-label text-subtle">{lo.title}</span>
                  </th>
                  {SPRINTS.map((s) => {
                    const href = `/sprints/${s.number}#lu-${lo.id}`;
                    const gap = s.outcomePlaceholders?.[lo.id];
                    let cell: React.ReactNode;
                    if (s.demonstratedOutcomes.includes(lo.id)) {
                      cell = (
                        <Link
                          to={href}
                          viewTransition
                          aria-label={`${lo.id} aangetoond in sprint ${s.number}, bekijk bewijs${gap ? ' (bewijs nog te benoemen)' : ''}`}
                          className="inline-flex min-h-11 min-w-9 items-center justify-center gap-0.5 font-semibold text-accent"
                        >
                          <span aria-hidden="true">✓</span>
                          {gap && <span aria-hidden="true" className="text-label text-text">*</span>}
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
                      <td key={s.number} className="px-1 py-1 text-center">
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
          <li>
            <span className="text-label underline decoration-dotted underline-offset-4">ingediend</span> / <span className="text-label underline decoration-dotted underline-offset-4">past bij</span> telt nog niet mee
          </li>
          <li>
            <span aria-hidden="true">–</span> niet in deze sprint
          </li>
          <li>
            <span aria-hidden="true">*</span> bewijs moet nog worden benoemd
          </li>
        </ul>
      </section>

      <section aria-labelledby="omschrijvingen" className="mt-16">
        <h2 id="omschrijvingen" className="mb-6 text-h2 font-semibold text-text">
          Wat elke leeruitkomst inhoudt
        </h2>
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
    </div>
  );
}
