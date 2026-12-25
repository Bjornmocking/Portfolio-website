import { PROJECT_KEYWORDS } from './chat';
import { BASIS_LABEL, CONNECTION_LABELS, PROJECT_CONNECTIONS } from './connections';
import { GLOSSARY } from './glossary';
import { LEARNING_OUTCOMES, REQUIRED_COUNTS } from './outcomes';
import { PLAYGROUND } from './playground';
import { SPRINTS } from './sprints';
import { PROJECTS } from './projects';
import { TECHNIQUE_KINDS, TECH_KINDS, TECH_NODES, TECH_USES, type TechKind } from './tech-map';
import type { EvidenceLink, LearningOutcomeId, Project, Sprint, SprintFeedback, Story } from './types';

export * from './types';
export * from './outcomes';
export * from './sprints';
export * from './projects';
export * from './site';
export * from './playground';
export * from './chat';
export * from './glossary';
export * from './connections';
export * from './project-page';
export * from './screenshots';
export * from './faq';
export * from './next-steps';
export * from './tech-map';

/** True when at least one part of a reflection has real text. */
import type { SprintReflection } from './types';

export const hasReflection = (r: SprintReflection | undefined): r is SprintReflection =>
  !!r && [r.learned, r.keep, r.change].some((v) => isFilled(v));

/** True when a content field has real text: not empty and not an [AANVULLEN...] placeholder. */
export const isFilled = (value: string | null | undefined): value is string =>
  typeof value === 'string' && value.trim() !== '' && !value.includes('[AANVULLEN');

export const OUTCOME_IDS: LearningOutcomeId[] = LEARNING_OUTCOMES.map((lo) => lo.id);

export const getSprint = (number: number): Sprint | undefined =>
  SPRINTS.find((s) => s.number === number);

export const getProject = (slug: string): Project | undefined =>
  PROJECTS.find((p) => p.slug === slug);

export const getOutcome = (id: LearningOutcomeId) => LEARNING_OUTCOMES.find((lo) => lo.id === id);

/** A sprint counts as started once it has stories. */
export const hasContent = (sprint: Sprint): boolean => sprint.stories.length > 0;

/** Sprints that are shown on the site: only those with at least one story. */
export const visibleSprints = (): Sprint[] => SPRINTS.filter(hasContent);

/** A sprint by number, or undefined when it does not exist or is still hidden. */
export const getVisibleSprint = (number: number): Sprint | undefined =>
  visibleSprints().find((s) => s.number === number);

/** The latest sprints that have content, newest first. */
export const getLatestSprints = (count: number): Sprint[] =>
  visibleSprints()
    .sort((a, b) => b.number - a.number)
    .slice(0, count);

export const getFeaturedProjects = (): Project[] => PROJECTS.filter((p) => p.featured);

/** Only outcomes in demonstratedOutcomes count as achieved. */
export interface OutcomeProgress {
  id: LearningOutcomeId;
  achieved: number;
  required: number;
}

export const getOutcomeProgress = (): OutcomeProgress[] =>
  OUTCOME_IDS.map((id) => ({
    id,
    achieved: SPRINTS.filter((s) => s.demonstratedOutcomes.includes(id)).length,
    required: REQUIRED_COUNTS[id],
  }));

/** Outcomes that reached their minimum. */
export const countOutcomesShown = (): number =>
  getOutcomeProgress().filter((p) => p.achieved >= p.required).length;

export const getTotalAchieved = (): number =>
  getOutcomeProgress().reduce((sum, p) => sum + p.achieved, 0);

/** First sentence of a text, used as a short result line. */
export const firstSentence = (text: string): string => {
  const match = text.match(/^.*?[.!?](?=\s|$)/s);
  return (match ? match[0] : text).trim();
};

export const getStory = (ref: { sprint: number; story: string }): Story | undefined =>
  getSprint(ref.sprint)?.stories.find((s) => s.id === ref.story);

export interface ProjectStory {
  sprint: Sprint;
  story: Story;
}

export const getProjectStories = (project: Project): ProjectStory[] =>
  project.stories.flatMap((ref) => {
    const sprint = getSprint(ref.sprint);
    const story = sprint?.stories.find((s) => s.id === ref.story);
    return sprint && story ? [{ sprint, story }] : [];
  });

/** Evidence links of a project, de-duplicated by URL. */
export const getProjectEvidence = (project: Project): EvidenceLink[] => {
  const all = SPRINTS.flatMap((s) => s.evidenceLinks);
  const seen = new Set<string>();
  return project.evidenceIds.flatMap((id) => {
    const link = all.find((l) => l.id === id);
    if (!link || seen.has(link.url)) return [];
    seen.add(link.url);
    return [link];
  });
};

/** Outcomes the project's stories are labelled with ("Past bij", not an assessment). */
export const getProjectOutcomes = (project: Project): LearningOutcomeId[] => {
  const ids = new Set<LearningOutcomeId>();
  getProjectStories(project).forEach(({ story }) => story.outcomes?.forEach((id) => ids.add(id)));
  return OUTCOME_IDS.filter((id) => ids.has(id));
};

/** Outcomes of the project's stories that were assessed as voldoende in the sprint of that story. */
export const getProjectAchieved = (project: Project): LearningOutcomeId[] => {
  const ids = new Set<LearningOutcomeId>();
  getProjectStories(project).forEach(({ sprint, story }) =>
    story.outcomes?.forEach((id) => sprint.demonstratedOutcomes.includes(id) && ids.add(id)),
  );
  return OUTCOME_IDS.filter((id) => ids.has(id));
};

export const getProjectSprints = (project: Project): number[] =>
  Array.from(new Set(project.stories.map((r) => r.sprint))).sort((a, b) => a - b);

export interface RelatedProject {
  project: Project;
  /** Kind of connection, seen from the given project. */
  label: string;
  reason: string;
}

/** Projects connected to the given one, with the reason of every connection. */
export const getRelatedProjects = (slug: string): RelatedProject[] =>
  PROJECT_CONNECTIONS.flatMap((c) => {
    const other = c.from === slug ? c.to : c.to === slug ? c.from : undefined;
    const project = other && getProject(other);
    return project ? [{ project, label: c.kind === 'builds-on' && c.to === slug ? BASIS_LABEL : CONNECTION_LABELS[c.kind], reason: c.reason }] : [];
  });

export interface TechMapNode {
  id: string;
  label: string;
  kind: TechKind;
}

/** All dots of the sphere: the projects first, then what they use. */
export const getTechMapNodes = (): TechMapNode[] => [
  ...PROJECTS.map((p) => ({ id: p.slug, label: p.title, kind: 'project' as const })),
  ...TECH_NODES,
];

/** All lines of the sphere, from a project to something it uses. */
export const getTechEdges = (): { from: string; to: string }[] =>
  Object.entries(TECH_USES).flatMap(([from, uses]) => Object.keys(uses).map((to) => ({ from, to })));

/** Techniques of a project with their kind, in the order of the legend. */
export const getProjectTechniques = (project: Project): { id: string; term: string; kind: TechKind }[] =>
  project.techniques
    .map((id) => ({ id, term: getGlossaryEntry(id)?.term ?? id, kind: TECHNIQUE_KINDS[id] }))
    .sort((a, b) => TECH_KINDS.findIndex((k) => k.id === a.kind) - TECH_KINDS.findIndex((k) => k.id === b.kind));

export const getGlossaryEntry = (id: string) => GLOSSARY.find((g) => g.id === id);

/** Sprints in which an outcome is assessed as voldoende. */
export const getSprintsOfOutcome = (id: LearningOutcomeId): Sprint[] =>
  visibleSprints().filter((s) => s.demonstratedOutcomes.includes(id));

/** Projects that contain a story of the given sprint. */
export const getProjectsOfSprint = (sprintNumber: number): Project[] =>
  PROJECTS.filter((p) => p.stories.some((r) => r.sprint === sprintNumber));

/** All routes that must be prerendered. */
export const getAllPaths = (): string[] => [
  '/',
  '/sprints',
  ...visibleSprints().map((s) => `/sprints/${s.number}`),
  '/projecten',
  ...PROJECTS.map((p) => `/projecten/${p.slug}`),
  '/leeruitkomsten',
  '/over-mij',
];

export interface ChatPage {
  path: string;
  /** Fits in "Ik heb je naar ... gebracht." */
  label: string;
  /** Lowercase words that point to this page. */
  keywords: string[];
  /** Overview pages lose from a more specific page in the same question. */
  overview?: boolean;
}

/** The fixed list of pages the chatbot can open. */
export const getChatPages = (): ChatPage[] => [
  { path: '/', label: 'de homepage', keywords: ['homepage', 'home', 'startpagina'], overview: true },
  { path: '/sprints', label: 'het overzicht van de sprints', keywords: ['sprints'], overview: true },
  ...visibleSprints().map((s) => ({ path: `/sprints/${s.number}`, label: `sprint ${s.number}`, keywords: [`sprint ${s.number}`] })),
  { path: '/projecten', label: 'de projecten', keywords: ['projecten'], overview: true },
  ...PROJECTS.map((p) => ({
    path: `/projecten/${p.slug}`,
    label: `het project ${p.title}`,
    keywords: [p.title.toLowerCase(), ...(PROJECT_KEYWORDS[p.slug] ?? [])],
  })),
  { path: `/projecten/${PLAYGROUND.projectSlug}#${PLAYGROUND.anchor}`, label: 'de speeltuin', keywords: ['speeltuin', 'matchscore'] },
  { path: '/leeruitkomsten', label: 'de leeruitkomsten', keywords: ['leeruitkomst', 'leeruitkomsten'], overview: true },
  { path: '/over-mij', label: 'de pagina Over mij', keywords: ['over mij', 'over bjorn', 'contact'], overview: true },
];

/** Sprint title without the "Sprint N: " prefix (the number is shown separately). */
export const sprintShortTitle = (sprint: Sprint): string => sprint.title.replace(/^Sprint \d+:\s*/, '');

const isTeacher = (f: SprintFeedback): boolean => f.from.startsWith('Docent (Gert)');

/**
 * Feedback as shown on the site and in the chatbot context. Data stays complete; this filters at display time.
 * Teacher feedback keeps only the parts about outcomes assessed as voldoende in this sprint.
 * Other feedback (for example from a client) is shown as is.
 */
export const visibleFeedback = (sprint: Sprint): SprintFeedback[] =>
  (sprint.feedback ?? []).flatMap((f) => {
    if (!isTeacher(f)) return [f];
    const parts = (f.parts ?? []).filter((p) => p.outcome && sprint.demonstratedOutcomes.includes(p.outcome));
    if (parts.length === 0) return [];
    const hideAction = !!f.actionOutcome && !sprint.demonstratedOutcomes.includes(f.actionOutcome);
    return [{ ...f, comment: parts.map((p) => p.text).join(' '), parts, action: hideAction ? '' : f.action }];
  });
