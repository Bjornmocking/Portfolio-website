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
    result: "Sinds 14 december in gebruik bij JB Retail met 174 echte zoekers. Er loopt een proefmaand, met een verwerkersovereenkomst die de eigenaar heeft getekend.",
    reflection: {
      learned: "De klant gebruikt de app vooral om klantgesprekken te loggen. Ik had me juist vooral op de matching gefocust.",
      keep: "Eerst bouwen met verzonnen data en feedback in één ronde verwerken.",
      change: "Eerder vragen wat de gebruiker elke dag echt doet.",
    },
  },
  {
    slug: 'justlease-klantchatbot',
    title: 'JustLease klantchatbot',
    description: 'Een chatbot die vragen over private lease beantwoordt, direct met bron.',
    featured: true,
    stories: [{ sprint: 3, story: 's3-story-1' }],
    evidenceIds: ['s3-ev-1', 's3-ev-2'],
    result: "Werkende demo die vragen over private lease beantwoordt op basis van 38 openbare pagina's van justlease.nl. Hij noemt zijn bron, zegt dat hij AI is, verwijst door bij twijfel en slaat geen persoonsgegevens op.",
    reflection: {
      learned: "Hoe RAG werkt en hoe je een chatbot veilig begrenst.",
      keep: "De veiligheidsregels vanaf het begin inbouwen.",
      change: "De test met echte belvragen heb ik niet gedaan, dus ik weet niet hoeveel telefoontjes hij echt zou schelen.",
    },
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
    result: "Live demo waarin nieuwe salescollega's vragen kunnen stellen over het verkoopdraaiboek. Intern voorgelegd, maar binnen Arval bewust geparkeerd vanwege de voorwaarden voor AI-projecten.",
    reflection: {
      learned: "Binnen een bank ligt AI gevoelig. Toestemming is daar belangrijker dan de techniek.",
      keep: "Alleen openbare informatie gebruiken zolang er geen toestemming is.",
      change: "Eerst de voorwaarden en toestemming regelen, daarna pas bouwen.",
    },
  },
  {
    slug: 'potje-padel',
    title: 'Potje Padel',
    description:
      'Een web-app die in één overzicht laat zien welke padelbanen in de regio Utrecht nog vrij zijn, over vijf boekingssystemen heen. De app boekt zelf niets.',
    featured: true,
    stories: [{ sprint: 4, story: 's4-story-3' }],
    evidenceIds: ['s4-ev-4', 's4-ev-5', 's4-ev-6'],
    result: "Toont vrije padelbanen rond Houten van Playtomic, KNLTB Meet & Play en clubsites in één overzicht, met reistijd, weer en delen via WhatsApp. Mijn vriendengroep gebruikt hem.",
    reflection: {
      learned: "Niet de techniek was het moeilijkst, maar toegang tot de data van andere partijen.",
      keep: "Eerst met vrienden testen voordat ik groter ga.",
      change: "Eerder toestemming vragen aan clubs. Sportclub Houten heeft nooit gereageerd.",
    },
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
    result: "Eén app met mijn Whoop-data, agenda, taken, gymtrainingen, financiën en een zondagplanning, plus een chatbot met een vaste budgetlimiet. Ik gebruik hem dagelijks.",
    reflection: {
      learned: "Meer tabs zorgde voor minder gebruik. Simpeler maken werkte beter.",
      keep: "Kosten laag houden met een goedkoop model en een budgetgrens.",
      change: "Beginnen met wat ik elke dag nodig heb, niet met alles wat kan.",
    },
  },
  {
    slug: 'dagboekje',
    title: 'Digitaal dagboekje',
    description:
      'Een werkend digitaal dagboekje met dagvragen, lokale opslag, een AI-spreuk via Gemini en Excel-export.',
    featured: false,
    stories: [{ sprint: 1, story: 's1-story-2' }],
    evidenceIds: ['s1-ev-1', 's1-ev-2'],
    result: "Losse app waarin ik voor het eerst met een eigen database (Supabase) werkte.",
    // TODO(owner): optional reflection on this project (learned / keep / change).
    reflection: undefined,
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
    result: "Van een one-pager uit Google AI Studio naar een site met eigen pagina's per sprint en project, een LU-matrix, een zoekmenu en Lighthouse-scores van 95 of hoger. De chatbot haalt zijn kennis uit dezelfde content als de site.",
    reflection: {
      learned: "Alle content op één plek bewaren voorkomt dat de site en de chatbot uit elkaar lopen.",
      keep: "Eerst laten plannen, dan pas laten bouwen.",
      change: "Eerder structuur aanbrengen in plaats van alles op één pagina bij te bouwen.",
    },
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
    result: "Oefenopdracht uit de les in sprint 4 om te leren hoe een AI-assistent antwoordt op basis van eigen documenten.",
    // TODO(owner): optional reflection on this project (learned / keep / change).
    reflection: undefined,
  },
];
