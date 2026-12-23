import type { LearningOutcome, LearningOutcomeId } from './types';

/** Minimum number of "voldoende" assessments per learning outcome. */
export const REQUIRED_COUNTS: Record<LearningOutcomeId, number> = { LU1: 2, LU2: 4, LU3: 2, LU4: 4, LU5: 6 };

export const LEARNING_OUTCOMES: LearningOutcome[] = [
  {
    id: 'LU1',
    code: 'LU1',
    title: 'AI-impact',
    shortDesc: 'AI-impact op de toekomstige beroepspraktijk analyseren en evalueren',
    fullDesc: 'Zelfstandig onderzoek doen naar de impact van AI in jouw toekomstig beroep en vaststellen welke nieuwe AI- en digitale vaardigheden daarvoor nodig zijn.',
    color: 'emerald',
    question: 'Begrijp ik wat AI verandert aan mijn werk?',
    example: { text: 'Ik onderzocht hoe AI mijn werk als accountmanager in private lease verandert.', to: '/sprints/6#ai-in-mijn-werk', label: 'Onderzoek in sprint 6' },
  },
  {
    id: 'LU2',
    code: 'LU2',
    title: 'AI Praktijkoplossing',
    shortDesc: 'Praktijkgerichte AI-oplossing ontwerpen, realiseren en presenteren',
    fullDesc: 'Zelfstandig een AI-oplossing ontwerpen, realiseren en presenteren die een specifieke beroepspraktijk radicaal transformeert.',
    color: 'sky',
    question: 'Kan ik met AI iets bouwen dat echt een probleem oplost?',
    example: { text: 'Mijn zoeklijst-app laat een makelaar zien welke bedrijven bij een vrij pand passen.', to: '/projecten/zoeklijst-app', label: 'Zoeklijst-app' },
  },
  {
    id: 'LU3',
    code: 'LU3',
    title: 'Ethiek',
    shortDesc: 'Ethiek en verantwoordelijk AI-gebruik beoordelen',
    fullDesc: 'Zelfstandig de ethische vraagstukken en uitdagingen van AI in je vakgebied identificeren en aanbevelingen formuleren voor verantwoord AI-gebruik, rekening houdend met privacy, bias en transparantie.',
    color: 'violet',
    question: 'Gebruik ik AI op een eerlijke en veilige manier?',
    example: { text: 'Ik zocht uit wat de privacywet vraagt, voordat er echte klantgegevens in mijn app kwamen.', to: '/sprints/6#avg', label: 'Onderzoek in sprint 6' },
  },
  {
    id: 'LU4',
    code: 'LU4',
    title: 'AI Tools en technieken',
    shortDesc: 'AI-tools en technieken gebruiken',
    fullDesc: 'Zelfstandig verschillende AI-tools en platforms toepassen (zoals machine learning technieken, chatbots, agents, prompts) en deze gebruiken om specifieke taken binnen je vakgebied op te lossen.',
    color: 'amber',
    question: 'Kan ik verschillende AI-tools goed gebruiken?',
    example: { text: 'Ik bouwde een chatbot die eerst in documenten zoekt en dan antwoord geeft, met de bron erbij.', to: '/projecten/justlease-klantchatbot', label: 'JustLease klantchatbot' },
  },
  {
    id: 'LU5',
    code: 'LU5',
    title: 'Zelfstandig werken',
    shortDesc: 'Zelfstandig en zelfsturend werken',
    fullDesc: 'Een eigen leerroute vaststellen en uitvoeren waarbij je zelfstandig je leervragen stelt, relevante bronnen en tools selecteert, je eigen voortgang monitort en kritisch reflecteert op je leerproces en persoonlijke ontwikkeling in het AI-landschap.',
    color: 'rose',
    question: 'Kan ik zelf plannen, kiezen en bijsturen?',
    example: { text: 'Ik sprak zelf een proefmaand af met de makelaar die mijn app gebruikt.', to: '/sprints/7#s7-story-3', label: 'De proefmaand in sprint 7' },
  },
];
