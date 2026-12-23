// Data and texts of the interactive playground. Only loaded together with MatchPlayground.tsx,
// so do not re-export this file from index.ts.
import {
  MAX_AREA_POINTS,
  MAX_BUDGET_POINTS,
  MAX_DISTRICT_POINTS,
  areaDeviation,
  budgetDeviation,
} from '../lib/matchscore';
import type { District, Match, Move, Property, Seeker, Use } from '../lib/matchscore';

export const USE_LABELS: Record<Use, string> = { winkel: 'Winkel', horeca: 'Horeca', kantoor: 'Kantoor' };
export const DISTRICTS: District[] = ['Centrum', 'Noord', 'Oost', 'Zuid', 'West'];

export const AREA_RANGE = { min: 30, max: 300, step: 5 };
export const RENT_RANGE = { min: 1000, max: 6000, step: 100 };

/** Ready-made examples. The first one is on when the playground loads. */
export const PRESETS: { label: string; property: Property }[] = [
  { label: 'Klein winkelpand in Centrum', property: { use: 'winkel', area: 80, rent: 2800, district: 'Centrum' } },
  { label: 'Groot kantoor in Oost', property: { use: 'kantoor', area: 200, rent: 4200, district: 'Oost' } },
  { label: 'Horeca in Zuid', property: { use: 'horeca', area: 100, rent: 3000, district: 'Zuid' } },
];
export const DEFAULT_PROPERTY: Property = PRESETS[0].property;

/** Invented seekers. The names were checked with a web search: no existing company came up. */
export const SEEKERS: Seeker[] = [
  { id: 'bladgroen', name: 'Bladgroen & Blunder', uses: ['winkel'], minArea: 90, maxArea: 130, budget: 3200, districts: ['Centrum'], weeksSinceContact: 26 },
  { id: 'kaasmoeras', name: 'Kaasmoeras', uses: ['winkel'], minArea: 60, maxArea: 100, budget: 3000, districts: ['Centrum'], weeksSinceContact: 1 },
  { id: 'sokkenkomeet', name: 'Sokkenkomeet', uses: ['winkel'], minArea: 100, maxArea: 140, budget: 2800, districts: ['Centrum'], weeksSinceContact: 3 },
  { id: 'kwartelkaft', name: 'Boekwinkel Kwartelkaft', uses: ['winkel', 'horeca'], minArea: 120, maxArea: 180, budget: 3500, districts: ['Oost'], weeksSinceContact: 5 },
  { id: 'trapperwaan', name: 'Trapperwaan Fietsen', uses: ['winkel'], minArea: 150, maxArea: 220, budget: 4000, districts: ['West'], weeksSinceContact: 0 },
  { id: 'krakende-knie', name: 'Yogastudio Krakende Knie', uses: ['winkel', 'kantoor'], minArea: 60, maxArea: 90, budget: 2400, districts: ['Zuid', 'West'], weeksSinceContact: 12 },
  { id: 'slurpkasteel', name: 'Koffiebar Slurpkasteel', uses: ['horeca'], minArea: 60, maxArea: 110, budget: 2800, districts: ['Centrum'], weeksSinceContact: 4 },
  { id: 'soepfregat', name: 'Soepfregat', uses: ['horeca'], minArea: 100, maxArea: 160, budget: 3600, districts: ['Noord', 'Centrum'], weeksSinceContact: 22 },
  { id: 'bitbanaan', name: 'Bitbanaan Software', uses: ['kantoor'], minArea: 150, maxArea: 250, budget: 4500, districts: ['Zuid'], weeksSinceContact: 8 },
  { id: 'scheve-passer', name: 'Architectenbureau Scheve Passer', uses: ['kantoor'], minArea: 80, maxArea: 130, budget: 3000, districts: ['Centrum', 'West'], weeksSinceContact: 18 },
];

const list = (items: string[]): string =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} en ${items[items.length - 1]}`;
const uses = (seeker: Seeker): string => seeker.uses.join(' of ');
const percent = (share: number): string => `${Math.max(1, Math.round(Math.abs(share) * 100))}%`;

export const formatEuro = (amount: number): string => `€ ${amount.toLocaleString('nl-NL')}`;

const lastContact = (weeks: number): string =>
  weeks === 0 ? 'deze week' : weeks === 1 ? '1 week geleden' : `${weeks} weken geleden`;

/** Texts inside the playground. */
export const PLAYGROUND_TEXT = {
  presets: 'Kies een pand',
  propertyTitle: 'Het pand',
  /** Opens the controls on a phone. */
  adjust: 'Zelf een pand instellen',
  use: 'Bestemming',
  area: 'Oppervlakte',
  rent: 'Huur per maand',
  district: 'Gebied',
  contactToggle: 'Laatste contact meetellen',
  reset: 'Zet alles terug',
  matchesTitle: 'Bedrijven op volgorde',
  best: 'Beste match',
  points: 'Bekijk de punten',
  noMatch: 'Past niet',
  /** Next to a name, after a change. */
  move: (move: Move): string =>
    move.kind === 'up' ? `${move.places} omhoog` : move.kind === 'down' ? `${move.places} omlaag` : move.kind === 'in' ? 'nieuw' : 'valt af',
  /** What a visitor can do, shown until something changes. */
  start: 'Kies een ander pand. Dan zie je wie er stijgt en wie er daalt.',
  /** One line on who went up and who went down the most. */
  change: (up: { name: string; to: number } | undefined, down: { name: string; to?: number } | undefined): string => {
    const parts = [
      up && `${up.name} stijgt naar plek ${up.to}.`,
      down && (down.to ? `${down.name} daalt naar plek ${down.to}.` : `${down.name} valt af.`),
    ].filter(Boolean);
    return parts.length > 0 ? parts.join(' ') : 'De volgorde blijft gelijk.';
  },
  budget: 'Huur',
  contactFactor: 'Laatste contact',
  score: (score: number) => `${score} van 100`,
  areaValue: (area: number) => `${area} m²`,
  wishes: (s: Seeker) =>
    `Zoekt ${uses(s)}, ${s.minArea} tot ${s.maxArea} m², tot ${formatEuro(s.budget)} per maand, in ${list(s.districts)}. Laatste contact: ${lastContact(s.weeksSinceContact)}.`,
  rejected: (s: Seeker, property: Property) => `Zoekt ${uses(s)}. Dit pand is ${property.use === 'winkel' ? 'een winkel' : property.use === 'kantoor' ? 'een kantoor' : 'horeca'}.`,
  /** One sentence on why a seeker is high or low, built from the same numbers as the score. */
  explain: ({ seeker, area, budget, district, factor }: Match, property: Property): string => {
    const good: string[] = [];
    const bad: string[] = [];
    if (area === MAX_AREA_POINTS) good.push('de oppervlakte');
    else {
      const deviation = areaDeviation(property.area, seeker.minArea, seeker.maxArea);
      bad.push(`het pand is ${percent(deviation)} te ${deviation < 0 ? 'klein' : 'groot'}`);
    }
    if (budget === MAX_BUDGET_POINTS) good.push('de huur');
    else bad.push(`de huur is ${percent(budgetDeviation(property.rent, seeker.budget))} te hoog`);
    if (district === MAX_DISTRICT_POINTS) good.push('het gebied');
    else bad.push(district > 0 ? 'het gebied ligt ernaast' : 'het gebied ligt te ver weg');
    if (factor <= 0.9) bad.push(`het laatste contact was ${lastContact(seeker.weeksSinceContact)}`);

    const fits =
      good.length === 3 ? 'Alles past' : good.length > 0 ? `${list(good)} ${good.length > 1 ? 'passen' : 'past'}` : '';
    const sentence = fits && bad.length > 0 ? `${fits}, maar ${list(bad)}` : fits || list(bad);
    return `${sentence[0].toUpperCase()}${sentence.slice(1)}.`;
  },
  drop: (name: string, from: number, to: number) => `${name} zakt van plek ${from} naar plek ${to}, alleen door het laatste contact.`,
  noDrop: 'De volgorde blijft hier gelijk, maar wie lang niet gesproken is krijgt een lagere score.',
  fairness: 'Wie weinig gebeld wordt, wordt zo misschien nog minder gebeld.',
  fairnessLink: { to: '/sprints/6#avg', label: 'Lees mijn AVG-onderzoek bij sprint 6' },
  /** Spoken by screen readers after a change. */
  status: (matches: Match[], rejected: number) =>
    `Bovenaan staat ${matches[0].seeker.name} met ${matches[0].score} van 100. Aantal zoekers in de lijst: ${matches.length}. Afgevallen: ${rejected}.`,
};
