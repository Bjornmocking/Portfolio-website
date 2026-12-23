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
    highlight: { kind: 'Web-app', fact: '174 echte zoekers · in gebruik', preview: 'zoeklijst-matching' },
    problem: "Een bedrijfsmakelaar houdt bij welke bedrijven een pand zoeken. Die gegevens stonden in Excel, een klantsysteem en een mailprogramma, en liepen door elkaar.",
    solution: "Ik bouwde één app met alle zoekers en panden. Komt er een pand vrij, dan ziet de makelaar direct wie hij het beste kan bellen.",
    howItWorks: "De app vergelijkt een pand met de wensen van elke zoeker. De bestemming, zoals kantoor, moet altijd kloppen. Daarna tellen de oppervlakte, het budget en het gebied mee. Zo krijgt elke zoeker een score van 0 tot 100.",
    techniques: ['nextjs', 'supabase', 'rls', 'vercel', 'claude-code'],
    stories: [
      { sprint: 5, story: 's5-story-1' },
      { sprint: 6, story: 's6-story-1' },
      { sprint: 6, story: 's6-story-2' },
      { sprint: 7, story: 's7-story-1' },
      { sprint: 7, story: 's7-story-2' },
      { sprint: 7, story: 's7-story-3' },
    ],
    evidenceIds: ['s6-ev-1', 's7-ev-1', 's7-ev-2'],
    result: "Sinds 14 december in gebruik bij een bedrijfsmakelaar in Utrecht met 174 echte zoekers. Er loopt een proefmaand, met een verwerkersovereenkomst die de eigenaar heeft getekend.",
    reflection: {
      learned: "Ik ontdekte dat de klant de app vooral gebruikt om gesprekken te loggen. Daar bouw ik nu op verder.",
      keep: "Eerst bouwen met verzonnen data en feedback in één ronde verwerken.",
      change: "Eerder vragen wat de gebruiker elke dag echt doet.",
    },
  },
  {
    slug: 'justlease-klantchatbot',
    title: 'JustLease klantchatbot',
    description: 'Een chatbot die vragen over private lease beantwoordt, direct met bron.',
    featured: true,
    highlight: { kind: 'Chatbot', fact: "Werkende demo · 38 openbare pagina's als bron", preview: 'klantchatbot-gesprek-desktop' },
    problem: "Wie een vraag heeft over private lease, belt naar JustLease. Dat kost tijd, voor de klant en voor de medewerkers.",
    solution: "Ik bouwde een chatbot die de vraag direct beantwoordt en laat zien waar het antwoord vandaan komt.",
    howItWorks: "De chatbot zoekt eerst de juiste stukken in de documenten en websiteteksten van JustLease. Met die stukken schrijft een AI-model het antwoord. Staat het antwoord er niet in, dan zegt hij dat eerlijk en verwijst hij door.",
    techniques: ['rag', 'gemini', 'supabase', 'vercel', 'claude-code'],
    stories: [{ sprint: 3, story: 's3-story-1' }],
    evidenceIds: [],
    result: "Werkende demo die vragen over private lease beantwoordt op basis van 38 openbare pagina's van justlease.nl. Hij noemt zijn bron, zegt dat hij AI is, verwijst door bij twijfel en slaat geen persoonsgegevens op.",
    reflection: {
      learned: "Hoe RAG werkt en hoe je een chatbot veilig begrenst.",
      keep: "De veiligheidsregels vanaf het begin inbouwen.",
      change: "Volgende keer wil ik testen met echte belvragen, zodat ik weet hoeveel telefoontjes hij echt scheelt.",
    },
  },
  {
    slug: 'justlease-onboarding-assistent',
    title: 'JustLease onboarding-assistent',
    description:
      'Een plek voor nieuwe salesmedewerkers om vragen te stellen over voorwaarden, verzekeringen, de kredietcheck en het verkoopgesprek.',
    featured: false,
    problem: "Op de salesafdeling van JustLease beginnen vaak nieuwe collega's. Zij leren door mee te luisteren en vragen te stellen aan een ervaren collega. Elke vraag kost dan twee mensen tijd.",
    solution: "Ik bouwde een website waar nieuwe collega's zelf hun vragen stellen. Er staan ook een verkoopdraaiboek en een quiz op.",
    howItWorks: "De assistent zoekt het antwoord in openbare documenten van JustLease en toont de bron erbij. Weet hij iets niet, dan zegt hij dat. De vraag wordt dan bewaard, zodat ik weet welke informatie ik nog moet toevoegen.",
    techniques: ['claude-code', 'supabase', 'gemini', 'vercel'],
    stories: [
      { sprint: 2, story: 's2-story-2' },
      { sprint: 3, story: 's3-story-2' },
    ],
    evidenceIds: [],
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
    highlight: { kind: 'Web-app', fact: 'Sprint 4 · voor mijn vrienden', preview: 'potje-padel-overzicht' },
    problem: "In de regio Utrecht gebruiken padelclubs vijf verschillende boekingssystemen. Een vrije baan zoeken betekent dus op veel plekken kijken.",
    solution: "Potje Padel zet de vrije banen bij elkaar in één overzicht. Je deelt ze met vrienden via WhatsApp.\n\nIk bouwde Potje Padel voor mezelf en mijn vrienden. Ik maak de app niet openbaar, hij is alleen voor ons.",
    howItWorks: "De app haalt op welke banen vrij zijn en toont ze samen met de reistijd en het weer. Hij bewaart de gegevens even, zodat hij de andere websites niet te vaak bezoekt. De app boekt zelf niets.",
    techniques: ['nextjs', 'supabase', 'vercel', 'claude-code'],
    stories: [{ sprint: 4, story: 's4-story-3' }],
    evidenceIds: [],
    result: "Toont vrije padelbanen rond Houten van Playtomic, KNLTB Meet & Play en clubsites in één overzicht, met reistijd, weer en delen via WhatsApp. Mijn vriendengroep gebruikt hem.",
    reflection: {
      learned: "Ik leerde dat ik zelf moet testen, ook als de AI zegt dat iets klaar is.",
      keep: "Testen met mijn vrienden, want zij gebruiken de app.",
      change: "",
    },
  },
  {
    slug: 'persoonlijk-dashboard',
    title: 'Persoonlijk dashboard',
    description:
      'Een persoonlijke app die mijn eigen data van Whoop, Google Agenda, Gmail en Trading 212 combineert, met een ochtendkrant met AI-redactie.',
    featured: false,
    problem: "Mijn geld, training, school en taken stonden in losse apps. Ik wilde alles op één plek zien.",
    solution: "Ik bouwde een app die mijn eigen gegevens combineert. Elke dag zie ik wat ik moet doen en wat ik kan uitgeven.",
    howItWorks: "De app haalt gegevens op uit onder andere mijn sportband, mijn agenda en mijn beleggingen. AI maakt er een ochtendkrant bij. Mijn gezondheidsgegevens en mijn mail gaan niet naar de AI.",
    techniques: ['nextjs', 'supabase', 'vercel', 'claude-code', 'api'],
    stories: [
      { sprint: 4, story: 's4-story-2' },
      { sprint: 5, story: 's5-story-3' },
    ],
    evidenceIds: [],
    result: "Eén app met mijn Whoop-data, agenda, taken, gymtrainingen, financiën en een zondagplanning, plus een chatbot met een vaste budgetlimiet. Ik gebruik hem dagelijks.",
    reflection: {
      learned: "Meer tabs zorgde voor minder gebruik. Simpeler maken werkte beter.",
      keep: "Kosten laag houden met een goedkoop model en een budgetgrens.",
      change: "Beginnen met wat ik elke dag nodig heb, niet met alles wat kan.",
    },
  },
  {
    slug: 'portfolio-website',
    title: 'Portfolio-website',
    description: 'Een portfolio-website die mijn minor-voortgang per sprint laat zien, met een chatbot.',
    featured: false,
    problem: "Ik wil mijn docent en toekomstige werkgevers laten zien wat ik bouw en leer. Dat moet overzichtelijk zijn.",
    solution: "Ik bouwde deze website, met een pagina per sprint en per project. De chatbot beantwoordt vragen en brengt je naar de juiste pagina.",
    howItWorks: "Alle teksten staan op één plek. De pagina's en de chatbot gebruiken dezelfde teksten, dus ze vertellen hetzelfde.",
    techniques: ['google-ai-studio', 'github', 'vercel', 'gemini', 'claude-code'],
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
    problem: "Ik wilde leren hoe een chatbot kan zoeken op betekenis.",
    solution: "In de les bouwde ik een oefenversie van zo'n chatbot.",
    howItWorks: "Elke tekst wordt omgezet in getallen. Teksten met bijna dezelfde betekenis krijgen getallen die op elkaar lijken. Zo vindt de chatbot het stuk tekst dat bij de vraag past en maakt hij daar een antwoord van.",
    techniques: ['rag', 'embeddings', 'supabase', 'gemini', 'mcp', 'claude-code'],
    stories: [{ sprint: 4, story: 's4-story-4' }],
    // The clone is not online, so there is no link (stated in the story itself).
    evidenceIds: [],
    result: "Oefenopdracht uit de les in sprint 4 om te leren hoe een AI-assistent antwoordt op basis van eigen documenten.",
    reflection: {
      learned: "Ik leerde hoe een chatbot zoekt op betekenis in plaats van op losse woorden.",
      keep: "",
      change: "",
    },
  },
];
