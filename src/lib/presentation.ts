// Builds the slides of the presentation mode from the existing sprint data. Pure functions, no React.
import { LEARNING_OUTCOMES, firstSentence, isFilled, sprintShortTitle, visibleSprints } from '../content/index';
import type { EvidenceLink, LearningOutcomeId, Sprint } from '../content/index';
import { PRESENTATION_TEXT as TEXT } from '../content/presentation';

export type Slide =
  | { kind: 'title'; title: string; eyebrow: string; text: string }
  | { kind: 'text'; title: string; text: string }
  | { kind: 'evidence'; title: string; links: EvidenceLink[] }
  | { kind: 'timeline'; title: string };

/** A slide with a heading and the first sentence of a text; no slide when the text is empty. */
const textSlide = (title: string, text: string | undefined): Slide[] =>
  isFilled(text) ? [{ kind: 'text', title, text: firstSentence(text) }] : [];

export const buildSlides = (sprint: Sprint): Slide[] => [
  { kind: 'title', eyebrow: TEXT.sprint(sprint.number), title: sprintShortTitle(sprint), text: sprint.period },
  ...textSlide(TEXT.headings.goal, sprint.theme),
  ...sprint.stories.flatMap((story) => textSlide(story.title, story.summary)),
  // Same order of preference as the "Resultaat" section on the sprint page.
  ...textSlide(TEXT.headings.result, isFilled(sprint.result) ? sprint.result : sprint.summary),
  ...(sprint.evidenceLinks.length > 0
    ? [{ kind: 'evidence' as const, title: TEXT.headings.evidence, links: sprint.evidenceLinks }]
    : []),
  { kind: 'timeline', title: TEXT.headings.timeline },
  ...textSlide(TEXT.headings.learned, sprint.reflection?.learned),
];

export interface TimelineRow {
  id: LearningOutcomeId;
  title: string;
  /** Per sprint column: achieved, not achieved, or null when the slider has not reached it yet. */
  cells: (boolean | null)[];
  count: number;
}

export interface Timeline {
  /** Sprint numbers from the first sprint up to and including the presented one. */
  sprints: number[];
  rows: TimelineRow[];
  total: number;
}

/** Outcome matrix up to the presented sprint, filled up to and including sprint `until`. */
export const buildTimeline = (presented: number, until: number): Timeline => {
  const sprints = visibleSprints().filter((s) => s.number <= presented);
  const rows = LEARNING_OUTCOMES.map((lo) => {
    const cells = sprints.map((s) => (s.number <= until ? s.demonstratedOutcomes.includes(lo.id) : null));
    return { id: lo.id, title: lo.title, cells, count: cells.filter(Boolean).length };
  });
  return { sprints: sprints.map((s) => s.number), rows, total: rows.reduce((sum, r) => sum + r.count, 0) };
};
