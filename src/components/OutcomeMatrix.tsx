import { useState } from 'react';
import { Link } from 'react-router';
import { LEARNING_OUTCOMES, getOutcomeProgress, getTotalAchieved, visibleSprints } from '../content/index';
import type { LearningOutcomeId, Sprint } from '../content/index';
import { periodParts } from '../lib/period';

type Status = 'achieved' | 'submitted' | 'fitting' | 'none';

const statusOf = (s: Sprint, id: LearningOutcomeId): Status =>
  s.demonstratedOutcomes.includes(id)
    ? 'achieved'
    : s.submittedOutcomes?.includes(id)
      ? 'submitted'
      : s.fittingOutcomes?.includes(id)
        ? 'fitting'
        : 'none';

const PENDING = 'border border-dashed border-muted';
const ACHIEVED = 'bg-accent shadow-[0_0_14px] shadow-accent/35';
const EMPTY = 'bg-surface-raised';

/** Which outcome was assessed as voldoende in which sprint. The hovered or focused row and column light up. */
export function OutcomeMatrix() {
  const [at, setAt] = useState<{ row: number; col: number } | null>(null);
  const sprints = visibleSprints();
  const progress = getOutcomeProgress();
  const required = progress.reduce((sum, p) => sum + p.required, 0);
  const pending = LEARNING_OUTCOMES.some((lo) => sprints.some((s) => ['submitted', 'fitting'].includes(statusOf(s, lo.id))));
  /** Light behind the cells of the current row and column. */
  const lit = (row: number, col: number) => (at && (at.row === row || at.col === col) ? 'bg-accent/8' : '');
  const point = (row: number, col: number) => ({
    onMouseEnter: () => setAt({ row, col }),
    onFocus: () => setAt({ row, col }),
  });

  return (
    <>
      <div className="rounded-lg border border-border bg-surface p-2 sm:p-4">
        <table className="w-full table-fixed border-collapse text-small" onMouseLeave={() => setAt(null)} onBlur={() => setAt(null)}>
          <caption className="sr-only">
            Leeruitkomsten per sprint. Een groen vak betekent aangetoond en linkt naar het bewijs in die sprint.
          </caption>
          <colgroup>
            <col className="w-9 sm:w-48" />
            {sprints.map((s) => (
              <col key={s.number} />
            ))}
            <col className="w-11 sm:w-24" />
          </colgroup>
          <thead>
            <tr className="align-bottom">
              <th scope="col" className="pb-3 text-left font-normal text-subtle sm:pl-2">
                <span className="sr-only sm:not-sr-only">Leeruitkomst</span>
              </th>
              {sprints.map((s, col) => {
                const [start, end] = periodParts(s.period);
                return (
                <th key={s.number} scope="col" className={`rounded-t-md p-0 pb-1 font-normal transition-colors duration-150 ${lit(-1, col)}`} {...point(-1, col)}>
                  <Link
                    to={`/sprints/${s.number}`}
                    viewTransition
                    aria-label={`Sprint ${s.number}, ${s.period}`}
                    className="group flex min-h-16 flex-col items-center justify-end gap-1 pb-1 text-center"
                  >
                    <span className="font-semibold text-text group-hover:text-accent">
                      <span className="hidden md:inline">Sprint </span>
                      {s.number}
                    </span>
                    <span className="whitespace-nowrap text-label leading-tight tracking-normal text-subtle max-sm:text-[0.6875rem] max-sm:tracking-tight">
                      <span className="hidden sm:block">{start}</span>
                      <span className="sm:hidden">{start.replace('Week', 'wk')}</span>
                      <span className="max-lg:block">t/m</span> <span className="max-lg:block">{end}</span>
                    </span>
                  </Link>
                </th>
                );
              })}
              <th scope="col" className="pb-3 text-center font-normal leading-tight text-subtle">
                Totaal
              </th>
            </tr>
          </thead>
          <tbody>
            {LEARNING_OUTCOMES.map((lo, row) => {
              const p = progress.find((x) => x.id === lo.id)!;
              return (
                <tr key={lo.id}>
                  <th scope="row" className={`rounded-l-md p-0 text-left font-normal transition-colors duration-150 sm:pl-2 ${lit(row, -1)}`} {...point(row, -1)}>
                    <span className="block font-semibold text-text">{lo.id}</span>
                    <span className="sr-only leading-tight text-muted sm:not-sr-only sm:block">{lo.title}</span>
                  </th>
                  {sprints.map((s, col) => {
                    const status = statusOf(s, lo.id);
                    const box = 'block h-9 rounded-sm sm:h-12 sm:rounded-md';
                    return (
                      <td key={s.number} className={`p-0.5 transition-colors duration-150 sm:p-1 ${lit(row, col)}`} {...point(row, col)}>
                        {status === 'none' ? (
                          <span className={`${box} ${EMPTY}`}>
                            <span className="sr-only">niet in deze sprint</span>
                          </span>
                        ) : (
                          <Link
                            to={`/sprints/${s.number}#lu-${lo.id}`}
                            viewTransition
                            aria-label={
                              status === 'achieved'
                                ? `${lo.id} aangetoond in sprint ${s.number}, bekijk het bewijs`
                                : `${lo.id} ${status === 'submitted' ? 'ingediend' : 'past bij'} in sprint ${s.number}, nog niet aangetoond`
                            }
                            className={`${box} press ${status === 'achieved' ? `${ACHIEVED} hover:bg-accent-hover` : PENDING}`}
                          />
                        )}
                      </td>
                    );
                  })}
                  <td className={`rounded-r-md p-0 text-center transition-colors duration-150 ${lit(row, sprints.length)}`} {...point(row, sprints.length)}>
                    <span className="block text-h3 font-semibold leading-tight text-accent">{p.achieved}</span>
                    <span className="block text-label leading-tight tracking-normal text-subtle max-sm:text-[0.6875rem]">
                      <span className="sr-only">keer aangetoond, </span>
                      <abbr title="minimaal" className="no-underline">min.</abbr> {p.required}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" className="pt-3 text-left font-normal leading-tight text-subtle sm:pl-2">
                <span className="sm:hidden" aria-hidden="true">Som</span>
                <span className="sr-only sm:not-sr-only">Voldoendes</span>
              </th>
              {sprints.map((s, col) => (
                <td key={s.number} className={`rounded-b-md pb-1 pt-3 text-center text-h3 font-semibold leading-tight text-text transition-colors duration-150 ${lit(-1, col)}`} {...point(-1, col)}>
                  {s.demonstratedOutcomes.length}
                </td>
              ))}
              <td className="pb-1 pt-3 text-center">
                <span className="block text-h3 font-semibold leading-tight text-accent">{getTotalAchieved()}</span>
                <span className="block text-label leading-tight tracking-normal text-subtle max-sm:text-[0.6875rem]">min. {required}</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-small text-muted">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className={`size-4 rounded-sm ${ACHIEVED}`} /> aangetoond, beoordeeld als voldoende
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="size-4 rounded-sm bg-surface-raised" /> niet in deze sprint
        </li>
        {pending && (
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className={`size-4 rounded-sm ${PENDING}`} /> nog niet beoordeeld, telt niet mee
          </li>
        )}
      </ul>
    </>
  );
}
