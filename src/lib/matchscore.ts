// Simplified match score for the playground on /projecten/zoeklijst-app.
// Pure functions without React, so they can be tested on their own (see matchscore.test.ts).
// The weights and margins are made up for this demo and differ from the real app on purpose.

export type Use = 'winkel' | 'horeca' | 'kantoor';
export type District = 'Centrum' | 'Noord' | 'Oost' | 'Zuid' | 'West';

export interface Property {
  use: Use;
  /** Floor area in square metres. */
  area: number;
  /** Rent per month in euros. */
  rent: number;
  district: District;
}

export interface Seeker {
  id: string;
  name: string;
  uses: Use[];
  /** Desired floor area range in square metres; inside it the area score is full. */
  minArea: number;
  maxArea: number;
  /** Highest rent per month in euros. */
  budget: number;
  districts: District[];
  weeksSinceContact: number;
}

export const MAX_AREA_POINTS = 40;
export const MAX_BUDGET_POINTS = 40;
export const MAX_DISTRICT_POINTS = 20;
const ADJACENT_POINTS = 10;
/** Deviation at which the area and budget scores reach zero. */
const ZERO_AT = 0.3;
const LOWEST_CONTACT_FACTOR = 0.6;
const LOWEST_FACTOR_WEEKS = 26;

const NEIGHBOURS: Record<District, District[]> = {
  Centrum: ['Noord', 'Oost', 'Zuid', 'West'],
  Noord: ['Centrum', 'Oost', 'West'],
  Oost: ['Centrum', 'Noord', 'Zuid'],
  Zuid: ['Centrum', 'Oost', 'West'],
  West: ['Centrum', 'Noord', 'Zuid'],
};

const linear = (max: number, deviation: number): number => max * Math.max(0, 1 - deviation / ZERO_AT);

/** Signed deviation from the desired range: negative is too small, positive too large, 0 is inside. */
export const areaDeviation = (area: number, min: number, max: number): number => {
  if (area < min) return (area - min) / min;
  if (area > max) return (area - max) / max;
  return 0;
};

/** Share of the budget that the rent is above it, or 0 when the rent fits. */
export const budgetDeviation = (rent: number, budget: number): number => Math.max(0, (rent - budget) / budget);

export const areaPoints = (area: number, min: number, max: number): number =>
  linear(MAX_AREA_POINTS, Math.abs(areaDeviation(area, min, max)));

export const budgetPoints = (rent: number, budget: number): number =>
  linear(MAX_BUDGET_POINTS, budgetDeviation(rent, budget));

export const districtPoints = (district: District, wanted: District[]): number => {
  if (wanted.includes(district)) return MAX_DISTRICT_POINTS;
  return wanted.some((w) => NEIGHBOURS[w].includes(district)) ? ADJACENT_POINTS : 0;
};

/** 1 at zero weeks, falling evenly to 0.6 at 26 weeks or more. */
export const contactFactor = (weeks: number): number => {
  const share = Math.min(Math.max(weeks, 0), LOWEST_FACTOR_WEEKS) / LOWEST_FACTOR_WEEKS;
  return 1 - (1 - LOWEST_CONTACT_FACTOR) * share;
};

export interface Match {
  seeker: Seeker;
  /** Points per part, rounded so that the parts shown add up to the score shown. */
  area: number;
  budget: number;
  district: number;
  /** 1 when the last contact does not count. */
  factor: number;
  score: number;
}

export interface Ranking {
  matches: Match[];
  /** Seekers that fail the hard requirement on use. */
  rejected: Seeker[];
}

export const scoreSeeker = (property: Property, seeker: Seeker, countContact: boolean): Match | null => {
  if (!seeker.uses.includes(property.use)) return null;
  const area = Math.round(areaPoints(property.area, seeker.minArea, seeker.maxArea));
  const budget = Math.round(budgetPoints(property.rent, seeker.budget));
  const district = districtPoints(property.district, seeker.districts);
  const factor = countContact ? contactFactor(seeker.weeksSinceContact) : 1;
  return { seeker, area, budget, district, factor, score: Math.round((area + budget + district) * factor) };
};

/** Highest score first; equal scores are ordered by name so the list never jumps at random. */
export const rankSeekers = (property: Property, seekers: Seeker[], countContact: boolean): Ranking => {
  const matches: Match[] = [];
  const rejected: Seeker[] = [];
  for (const seeker of seekers) {
    const match = scoreSeeker(property, seeker, countContact);
    if (match) matches.push(match);
    else rejected.push(seeker);
  }
  matches.sort((a, b) => b.score - a.score || a.seeker.name.localeCompare(b.seeker.name, 'nl'));
  return { matches, rejected };
};

/** The seeker that loses the most places once the last contact counts, or null when nobody drops. */
export const biggestDrop = (property: Property, seekers: Seeker[]): { name: string; from: number; to: number } | null => {
  const before = rankSeekers(property, seekers, false).matches;
  const after = rankSeekers(property, seekers, true).matches;
  let result: { name: string; from: number; to: number } | null = null;
  before.forEach(({ seeker }, i) => {
    const to = after.findIndex((m) => m.seeker.id === seeker.id);
    if (to > i && (!result || to - i > result.to - result.from)) result = { name: seeker.name, from: i + 1, to: to + 1 };
  });
  return result;
};
