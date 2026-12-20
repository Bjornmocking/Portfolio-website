import { Link } from 'react-router';
import { ABOVE_LEVEL_MINIMUM, LEARNING_OUTCOMES, SPRINTS, getOutcomeProgress, getTotalAchieved } from '../content/index';
import { Placeholder } from '../components/ui/Placeholder';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta('Leeruitkomsten', 'Matrix van leeruitkomsten LU1 t/m LU5 tegen sprint 1 t/m 8, met een link naar het bewijs per cel.');

export default function Leeruitkomsten() {
  const progress = getOutcomeProgress();
  const gaps = SPRINTS.flatMap((s) =>
    Object.entries(s.outcomePlaceholders ?? {}).map(([lu, text]) => ({ sprint: s.number, lu, text: text as string })),
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Leeruitkomsten</h1>
      <p className="text-muted">
        Totaal {getTotalAchieved()} van de {ABOVE_LEVEL_MINIMUM} voldoendes die nodig zijn voor Boven niveau. Alleen
        beoordeelde leeruitkomsten tellen mee.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">Leeruitkomsten per sprint</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 bg-bg p-2 text-left">
                Leeruitkomst
              </th>
              {SPRINTS.map((s) => (
                <th key={s.number} scope="col" className="p-2 text-center">
                  <Link to={`/sprints/${s.number}`} className="text-accent">
                    S{s.number}
                  </Link>
                </th>
              ))}
              <th scope="col" className="p-2 text-center">
                Behaald
              </th>
            </tr>
          </thead>
          <tbody>
            {LEARNING_OUTCOMES.map((lo) => {
              const p = progress.find((x) => x.id === lo.id)!;
              return (
                <tr key={lo.id} className="border-t border-border">
                  <th scope="row" className="sticky left-0 bg-bg p-2 text-left font-normal">
                    <span className="font-semibold">{lo.id}</span> {lo.title}
                  </th>
                  {SPRINTS.map((s) => {
                    const achieved = s.demonstratedOutcomes.includes(lo.id);
                    const submitted = !achieved && s.submittedOutcomes?.includes(lo.id);
                    return (
                      <td key={s.number} className="p-2 text-center">
                        {achieved ? (
                          <Link
                            to={`/sprints/${s.number}#lu-${lo.id}`}
                            aria-label={`${lo.id} behaald in sprint ${s.number}`}
                            className="text-accent"
                          >
                            ✓
                          </Link>
                        ) : submitted ? (
                          <Link to={`/sprints/${s.number}#lu-${lo.id}`} aria-label={`${lo.id} ingediend in sprint ${s.number}`} className="text-muted">
                            ingediend
                          </Link>
                        ) : (
                          <span className="text-muted" aria-label="niet behaald">
                            –
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td className="p-2 text-center">
                    {p.achieved} van {p.required}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {gaps.length > 0 && (
        <ul className="space-y-2 text-sm">
          {gaps.map((g) => (
            <li key={`${g.sprint}-${g.lu}`}>
              Sprint {g.sprint} · {g.lu}: <Placeholder>{g.text}</Placeholder>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
