import type { Project } from './types';

/**
 * Projects are built from existing stories and evidence links (see sprints.ts).
 * Nothing is copied: the story text and links are resolved in index.ts.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'zoeklijst-app',
    title: 'Zoeklijst-app',
    description:
      'Een app voor een bedrijfsmakelaar in Utrecht: bij een vrijgekomen pand direct zien welke zoekende bedrijven erbij passen, met een matchscore.',
    featured: true,
    stories: [
      { sprint: 5, story: 's5-story-1' },
      { sprint: 6, story: 's6-story-1' },
      { sprint: 6, story: 's6-story-2' },
      { sprint: 7, story: 's7-story-1' },
      { sprint: 7, story: 's7-story-2' },
      { sprint: 7, story: 's7-story-3' },
    ],
    evidenceIds: ['s5-ev-3', 's6-ev-1', 's6-ev-4', 's7-ev-1', 's7-ev-2'],
    // TODO(owner): fill in the result of this project. Shows a "Resultaat" section once filled.
    result: '',
    // TODO(owner): fill in your reflection on this project. Shows "Wat ik leerde" once filled.
    reflection: '',
  },
  {
    slug: 'justlease-klantchatbot',
    title: 'JustLease klantchatbot',
    description: 'Een chatbot die vragen over private lease beantwoordt, direct met bron.',
    featured: true,
    stories: [{ sprint: 3, story: 's3-story-1' }],
    evidenceIds: ['s3-ev-1', 's3-ev-2'],
    // TODO(owner): fill in the result of this project. Shows a "Resultaat" section once filled.
    result: '',
    // TODO(owner): fill in your reflection on this project. Shows "Wat ik leerde" once filled.
    reflection: '',
  },
  {
    slug: 'justlease-onboarding-assistent',
    title: 'JustLease onboarding-assistent',
    description:
      'Een plek voor nieuwe salesmedewerkers om vragen te stellen over voorwaarden, verzekeringen, de kredietcheck en het verkoopgesprek.',
    featured: false,
    stories: [
      { sprint: 2, story: 's2-story-2' },
      { sprint: 3, story: 's3-story-2' },
    ],
    evidenceIds: ['s2-ev-1', 's2-ev-2', 's3-ev-3', 's3-ev-4'],
    // TODO(owner): fill in the result of this project. Shows a "Resultaat" section once filled.
    result: '',
    // TODO(owner): fill in your reflection on this project. Shows "Wat ik leerde" once filled.
    reflection: '',
  },
  {
    slug: 'potje-padel',
    title: 'Potje Padel',
    description:
      'Een web-app die in één overzicht laat zien welke padelbanen in de regio Utrecht nog vrij zijn, over vijf boekingssystemen heen. De app boekt zelf niets.',
    featured: true,
    stories: [{ sprint: 4, story: 's4-story-3' }],
    evidenceIds: ['s4-ev-4', 's4-ev-5', 's4-ev-6'],
    // TODO(owner): fill in the result of this project. Shows a "Resultaat" section once filled.
    result: '',
    // TODO(owner): fill in your reflection on this project. Shows "Wat ik leerde" once filled.
    reflection: '',
  },
  {
    slug: 'persoonlijk-dashboard',
    title: 'Persoonlijk dashboard',
    description:
      'Een persoonlijke app die mijn eigen data van Whoop, Google Agenda, Gmail en Trading 212 combineert, met een ochtendkrant met AI-redactie.',
    featured: false,
    stories: [
      { sprint: 4, story: 's4-story-2' },
      { sprint: 5, story: 's5-story-3' },
    ],
    evidenceIds: ['s4-ev-2', 's4-ev-3', 's5-ev-4', 's5-ev-5'],
    // TODO(owner): fill in the result of this project. Shows a "Resultaat" section once filled.
    result: '',
    // TODO(owner): fill in your reflection on this project. Shows "Wat ik leerde" once filled.
    reflection: '',
  },
  {
    slug: 'dagboekje',
    title: 'Digitaal dagboekje',
    description:
      'Een werkend digitaal dagboekje met dagvragen, lokale opslag, een AI-spreuk via Gemini en Excel-export.',
    featured: false,
    stories: [{ sprint: 1, story: 's1-story-2' }],
    evidenceIds: ['s1-ev-1', 's1-ev-2'],
    // TODO(owner): fill in the result of this project. Shows a "Resultaat" section once filled.
    result: '',
    // TODO(owner): fill in your reflection on this project. Shows "Wat ik leerde" once filled.
    reflection: '',
  },
  {
    slug: 'portfolio-website',
    title: 'Portfolio-website',
    description: 'Een portfolio-website die mijn minor-voortgang per sprint laat zien, met een chatbot.',
    featured: false,
    stories: [
      { sprint: 1, story: 's1-story-4' },
      { sprint: 2, story: 's2-story-4' },
      { sprint: 2, story: 's2-story-5' },
    ],
    evidenceIds: ['s1-ev-3', 's1-ev-4', 's2-ev-3', 's2-ev-4'],
    // TODO(owner): fill in the result of this project. Shows a "Resultaat" section once filled.
    result: '',
    // TODO(owner): fill in your reflection on this project. Shows "Wat ik leerde" once filled.
    reflection: '',
  },
  {
    slug: 'rag-kloon',
    title: 'RAG-kloon',
    description:
      'Een RAG-chatbot met embeddings en een vectordatabase, om te leren hoe zoeken op betekenis werkt.',
    featured: false,
    stories: [{ sprint: 4, story: 's4-story-4' }],
    // The clone is not online, so there is no link (stated in the story itself).
    evidenceIds: [],
    // TODO(owner): fill in the result of this project. Shows a "Resultaat" section once filled.
    result: '',
    // TODO(owner): fill in your reflection on this project. Shows "Wat ik leerde" once filled.
    reflection: '',
  },
];
