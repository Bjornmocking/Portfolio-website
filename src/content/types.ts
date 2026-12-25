export type LearningOutcomeId = 'LU1' | 'LU2' | 'LU3' | 'LU4' | 'LU5';

export interface LearningOutcome {
  id: LearningOutcomeId;
  code: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  color: string;
  /** What the outcome means, as one question in plain language. */
  question: string;
  /** One example from my own work, with the page that shows it. At most two lines on a narrow card (about 40 characters). */
  example: { text: string; to: string; label: string };
}

export type StoryType = 'research' | 'user' | 'learning';

/** Grouped bar chart (before and after) shown in the "Lees meer" modal. */
export interface ShareChart {
  title: string;
  caption: string;
  beforeLabel: string;
  afterLabel: string;
  rows: { label: string; before: number; after: number }[];
}

export interface Story {
  id: string;
  /** Fixed anchor so the story can be linked as /#anchor. */
  anchor?: string;
  type: StoryType;
  title: string;
  summary: string;
  /** Volledige inhoud voor langere bewijsstukken, getoond via een "Lees meer"-modal. */
  details?: string;
  /** Stappen van een eenvoudige flow, getoond als plaatje bovenaan de "Lees meer"-modal. */
  flow?: string[];
  /** Leeruitkomsten waar deze story bij hoort, getoond als labels. */
  outcomes?: LearningOutcomeId[];
  /** Label before the outcomes, for stories that only "fit" outcomes (not submitted, not assessed). */
  outcomesPrefix?: string;
  chart?: ShareChart;
}

export type EvidenceType = 'app' | 'document' | 'video' | 'code' | 'other';

export interface EvidenceLink {
  id: string;
  title: string;
  /** Must open for everyone, without logging in. */
  url: string;
  type: EvidenceType;
  description?: string;
}

export interface SprintFeedback {
  date: string;
  from: string;
  comment: string;
  action: string;
  /**
   * Comment split per learning outcome. Every text is an exact substring of `comment`.
   * Required for teacher feedback: only parts of outcomes that are assessed as voldoende are shown.
   * A part without outcome is not about a specific outcome and is not shown.
   */
  parts?: { outcome?: LearningOutcomeId; text: string }[];
  /** Outcome the action belongs to; the action is hidden when that outcome is not achieved in the sprint. */
  actionOutcome?: LearningOutcomeId;
}

export interface SprintReflection {
  learned: string;
  keep: string;
  change: string;
}

export interface Sprint {
  id: number;
  number: number;
  title: string;
  period: string;
  theme: string;
  summary: string;
  stories: Story[];
  evidenceLinks: EvidenceLink[];
  demonstratedOutcomes: LearningOutcomeId[];
  /** Ingediend voor beoordeling, maar nog niet beoordeeld. Telt nergens als behaald. */
  submittedOutcomes?: LearningOutcomeId[];
  /** Past bij deze leeruitkomsten, maar nog niet ingediend en niet beoordeeld. */
  fittingOutcomes?: LearningOutcomeId[];
  /** Gepland maar niet gedaan en verplaatst. */
  adjustment?: { title: string; text: string; outcomes?: LearningOutcomeId[] };
  /** Korte feitelijke toelichting bij de beoordeling van deze sprint. */
  assessmentNote?: string;
  /** Optional result text; empty or placeholder values are not rendered (see isFilled). */
  result?: string;
  outcomeNotes?: Partial<Record<LearningOutcomeId, string>>;
  feedback?: SprintFeedback[];
  reflection?: SprintReflection;
}

export interface Reference {
  /** Sprint number the story belongs to. */
  sprint: number;
  /** Story id, for example "s5-story-1". */
  story: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One-line description, taken from existing story text. */
  description: string;
  featured: boolean;
  /** Case study in plain language, summarised from the stories below. */
  problem: string;
  solution: string;
  howItWorks: string;
  /** Techniques used, as ids of glossary entries. */
  techniques: string[];
  /** Stories this project is built from; text is never copied. */
  stories: Reference[];
  /** Evidence links belonging to this project (ids of sprint evidence links). */
  evidenceIds: string[];
  /** Short facts for the list of selected work on the home page; required for featured projects. */
  highlight?: {
    kind: string;
    fact: string;
    /** Screenshot file name, without extension. */
    preview: string;
  };
  /** Result of the project; not rendered while empty (see isFilled). */
  result?: string;
  /** Reflection on the project; not rendered while empty (see isFilled). */
  reflection?: SprintReflection;
}

export type ConnectionKind = 'builds-on' | 'technique' | 'sprint';

export interface ProjectConnection {
  /** Project slugs. For "builds-on", `from` is the later project. */
  from: string;
  to: string;
  kind: ConnectionKind;
  /** The shared sprint, only for kind "sprint". */
  sprint?: number;
  reason: string;
}

export interface SiteInfo {
  name: string;
  role: string;
  subheading: string;
  portfolioTitle: string;
  minorTitle: string;
  /** Short hero line, condensed from the bio. */
  heroText: string;
  bio: string;
  productionUrl: string;
  /** Empty or placeholder values are not rendered (see isFilled). */
  contact: { linkedin: string; email: string };
}
