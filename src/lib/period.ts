const shorten = (text: string): string =>
  text.replace(/(januari|februari|maart|april|juni|juli|augustus|september|oktober|november|december)/g, (month) =>
    month === 'maart' ? 'mrt' : month.slice(0, 3),
  );

/** "15 oktober t/m 4 november 2026" becomes "15 okt t/m 4 nov"; a period in weeks stays as it is. */
export const shortPeriod = (period: string): string => shorten(period.replace(/\s+\d{4}$/, ''));

/** Start and end of the short period, for the narrow column heads of the matrix. */
export const periodParts = (period: string): [string, string] => {
  const [start, end = ''] = shortPeriod(period).split(' t/m ');
  // "4 t/m 18 nov": a lone "4" says nothing on its own line, so it gets the month too.
  return [/^\d+$/.test(start) ? `${start} ${end.split(' ')[1]}` : start, end];
};
