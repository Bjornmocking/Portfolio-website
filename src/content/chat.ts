/** All texts of the chatbot: the window, the fixed answers of the API and the words that point to a page. */
export const CHAT_TEXT = {
  title: 'Vraag het de chatbot',
  open: 'Open de chatbot',
  short: 'Vraag',
  openShort: 'Vraag het de chatbot',
  close: 'Sluit de chatbot',
  log: 'Gesprek met de chatbot',
  welcome:
    'Hoi! Ik ben de chatbot van dit portfolio. Vraag me iets over de minor, de sprints of de projecten van Bjorn. Ik kan je ook naar een pagina brengen.',
  examplesTitle: 'Probeer bijvoorbeeld',
  examples: ['Wat is deze minor?', 'Wat bouwde Bjorn in sprint 5?', 'Laat de zoeklijst-app zien'],
  inputLabel: 'Jouw vraag',
  placeholder: 'Stel een vraag',
  send: 'Verstuur',
  loading: 'De chatbot denkt na',
  /** Read by screen readers before every message. */
  you: 'Jij: ',
  bot: 'Chatbot: ',
  notice: 'De antwoorden komen van AI en kunnen fouten bevatten.',
  /** Shown under an answer after navigating: "Ik heb je naar [link] gebracht." */
  navigatedBefore: 'Ik heb je naar ',
  navigatedAfter: ' gebracht.',
  homeIntro: 'Heb je een vraag over mijn minor of mijn projecten? De chatbot geeft kort antwoord en brengt je naar de juiste pagina.',
  homeButton: 'Stel een vraag',
};

/** Fixed texts of the API. They never come from the model. */
export const CHAT_REPLIES = {
  offTopic: [
    'Dat is geen vraag over Bjorns portfolio. Ik beantwoord alleen vragen over zijn minor, sprints en projecten.',
    'Deze vraag hoort niet bij dit portfolio. Vraag me iets over Bjorns sprints, projecten of leeruitkomsten.',
    'Daar geef ik geen antwoord op, want het gaat niet over dit portfolio. Ik help je graag met vragen over Bjorns minor en projecten.',
    'Dat is geen vraag voor deze chat. Ik weet alleen iets over Bjorns minor, sprints en projecten.',
  ],
  blocked: 'Dat kan ik hier niet delen. Vraag me gerust iets anders over Bjorns sprints of projecten.',
  pageOnly: (page: string) => `Hier vind je meer over ${page}.`,
  alreadyThere: 'Je bent al op de goede pagina.',
  unknown: 'Dat weet ik niet. Vraag me gerust iets over Bjorns sprints, projecten of leeruitkomsten.',
  level: 'Op de pagina met leeruitkomsten zie je hoe vaak Bjorn elke leeruitkomst heeft aangetoond, en hoe vaak dat minimaal moet.',
  security: 'Bjorn besprak de beveiligingsmaatregelen met de makelaar en ze kozen samen wat past bij hoe zij werken. Wat er geregeld is, lees je in het document "Beveiliging van de zoeklijst-app".',
  empty: 'Typ eerst een vraag.',
  tooLong: 'Je vraag is te lang. Gebruik maximaal 500 tekens.',
  tooMany: 'Je hebt veel vragen achter elkaar gesteld. Wacht even en probeer het dan opnieuw.',
  unavailable: 'De chatbot is nu niet bereikbaar. Probeer het over een paar minuten opnieuw.',
};

/** Longest question a visitor can send. */
export const CHAT_MAX_LENGTH = 500;
/** Number of messages that go along as memory. */
export const CHAT_HISTORY = 10;

/** Extra words that point to one project, next to its title. */
export const PROJECT_KEYWORDS: Record<string, string[]> = {
  'zoeklijst-app': ['zoeklijst', 'makelaar'],
  'justlease-klantchatbot': ['klantchatbot'],
  'justlease-onboarding-assistent': ['onboarding'],
  'potje-padel': ['padel'],
  'persoonlijk-dashboard': ['dashboard'],
  'portfolio-website': ['portfoliowebsite'],
  'rag-kloon': ['rag kloon', 'kloon'],
};
