import type { LearningOutcome, LearningOutcomeId } from './types';

/** Minimum number of "voldoende" assessments per learning outcome. */
export const REQUIRED_COUNTS: Record<LearningOutcomeId, number> = { LU1: 2, LU2: 4, LU3: 2, LU4: 4, LU5: 6 };

/** Minimum total of "voldoende" assessments for "Boven niveau". */
export const ABOVE_LEVEL_MINIMUM = 24;

export const LEARNING_OUTCOMES: LearningOutcome[] = [
  {
    id: 'LU1',
    code: 'LU1',
    title: 'AI-impact',
    shortDesc: 'AI-impact op de toekomstige beroepspraktijk analyseren en evalueren',
    fullDesc: 'Zelfstandig onderzoek doen naar de impact van AI in jouw toekomstig beroep en vaststellen welke nieuwe AI- en digitale vaardigheden daarvoor nodig zijn.',
    color: 'emerald',
  },
  {
    id: 'LU2',
    code: 'LU2',
    title: 'AI Praktijkoplossing',
    shortDesc: 'Praktijkgerichte AI-oplossing ontwerpen, realiseren en presenteren',
    fullDesc: 'Zelfstandig een AI-oplossing ontwerpen, realiseren en presenteren die een specifieke beroepspraktijk radicaal transformeert.',
    color: 'sky',
  },
  {
    id: 'LU3',
    code: 'LU3',
    title: 'Ethiek',
    shortDesc: 'Ethiek en verantwoordelijk AI-gebruik beoordelen',
    fullDesc: 'Zelfstandig de ethische vraagstukken en uitdagingen van AI in je vakgebied identificeren en aanbevelingen formuleren voor verantwoord AI-gebruik, rekening houdend met privacy, bias en transparantie.',
    color: 'violet',
  },
  {
    id: 'LU4',
    code: 'LU4',
    title: 'AI Tools en technieken',
    shortDesc: 'AI-tools en technieken gebruiken',
    fullDesc: 'Zelfstandig verschillende AI-tools en platforms toepassen (zoals machine learning technieken, chatbots, agents, prompts) en deze gebruiken om specifieke taken binnen je vakgebied op te lossen.',
    color: 'amber',
  },
  {
    id: 'LU5',
    code: 'LU5',
    title: 'Zelfstandig werken',
    shortDesc: 'Zelfstandig en zelfsturend werken',
    fullDesc: 'Een eigen leerroute vaststellen en uitvoeren waarbij je zelfstandig je leervragen stelt, relevante bronnen en tools selecteert, je eigen voortgang monitort en kritisch reflecteert op je leerproces en persoonlijke ontwikkeling in het AI-landschap.',
    color: 'rose',
  },
];
