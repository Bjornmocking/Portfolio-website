/** Headings and small texts of the project pages. */
export const PROJECT_TEXT = {
  problem: 'Probleem',
  solution: 'Oplossing',
  howItWorks: 'Hoe het werkt',
  flow: 'In stappen',
  moreTech: 'Meer over de techniek',
  techniques: 'Gebruikte techniek',
  techniquesIntro: 'Klik op een woord voor een korte uitleg',
  techniquesIntroTouch: 'Tik op een woord voor een korte uitleg',
  timeline: 'Tijdlijn',
  result: 'Resultaat',
  evidence: 'Bewijsstukken',
  outcomes: 'Leeruitkomsten',
  outcomesIntro: 'Dit project past bij deze leeruitkomsten. Op de pagina van elke sprint zie je welke ik heb aangetoond.',
  learned: 'Wat ik leerde',
};

/** The numbered list of selected work on the home page. */
export const WORK_TEXT = {
  title: 'Geselecteerd werk',
  all: (count: number) => `Alle ${count} projecten`,
};

/** Row labels of a project card. */
export const PROJECT_CARD_TEXT = {
  sprint: 'Sprint',
  sprints: 'Sprints',
  techniques: 'Techniek',
  outcomes: 'Leeruitkomsten',
  /** Instead of the outcomes, for a project whose stories have no outcome labels. */
  builtIn: 'Gebouwd in',
};

/** Shown on every evidence card that can be opened. */
export const EVIDENCE_TEXT = { newTab: 'Opent in een nieuw tabblad' };
