import { SITE, firstSentence, getAllPaths, getProject, getVisibleSprint, sprintShortTitle } from '../content/index';

export interface PageInfo {
  path: string;
  title: string;
  description: string;
}

const MAX_DESCRIPTION = 160;

/** Shortens text to the meta description limit, preferring a word boundary. */
export function clampDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= MAX_DESCRIPTION) return clean;
  const cut = clean.slice(0, MAX_DESCRIPTION - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

const STATIC_PAGES: Record<string, { title: string; description: string }> = {
  '/': { title: SITE.name, description: SITE.heroText },
  '/sprints': {
    title: 'Sprints',
    description: 'Alle sprints van de minor Futureproof met AI. Per sprint zie je wat ik deed en welke leeruitkomsten ik aantoonde.',
  },
  '/projecten': {
    title: 'Projecten',
    description: 'De projecten die ik bouwde tijdens de minor Futureproof met AI, met per project de techniek en de sprints.',
  },
  '/leeruitkomsten': {
    title: 'Leeruitkomsten',
    description: 'Vijf dingen die ik aan het eind van de minor moet kunnen, en in welke sprints ik ze heb aangetoond.',
  },
  '/over-mij': { title: 'Over mij', description: `${SITE.role}. ${SITE.subheading}` },
  '/404': { title: 'Pagina niet gevonden', description: 'Deze pagina bestaat niet of is verplaatst.' },
};

/** Title and description of any route. Single source for <meta> tags and OG images. */
export function getPageInfo(path: string): PageInfo {
  const fixed = STATIC_PAGES[path];
  if (fixed) return { path, ...fixed, description: clampDescription(fixed.description) };

  const sprint = path.match(/^\/sprints\/(\d+)$/);
  if (sprint) {
    const s = getVisibleSprint(Number(sprint[1]));
    if (s) {
      const result = firstSentence(s.summary);
      return {
        path,
        title: `Sprint ${s.number}: ${sprintShortTitle(s)}`,
        description: clampDescription(result || `Sprint ${s.number} van de minor Futureproof met AI (${s.period}).`),
      };
    }
  }

  const project = path.match(/^\/projecten\/([^/]+)$/);
  if (project) {
    const p = getProject(project[1]);
    if (p) return { path, title: p.title, description: clampDescription(p.description) };
  }

  return { path, ...STATIC_PAGES['/404'] };
}

/** Every indexable route (the 404 page is excluded). */
export const getIndexablePaths = (): string[] => getAllPaths();

/** File name (without extension) of the OG image of a route. */
export const ogSlug = (path: string): string => (path === '/' ? 'home' : path.replace(/^\//, '').replace(/\//g, '-'));
