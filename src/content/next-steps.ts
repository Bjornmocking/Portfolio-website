/** The next step at the end of an overview page, and after the last sprint and the last project. */
export interface NextStepLink {
  to: string;
  title: string;
  text: string;
}

export const NEXT_STEP_LABEL = 'Volgende stap';

export const NEXT_STEPS = {
  sprints: { to: '/projecten', title: 'Bekijk de projecten', text: 'Zie wat ik in de sprints bouwde.' },
  projects: { to: '/leeruitkomsten', title: 'Bekijk de leeruitkomsten', text: 'Zie wat ik met deze projecten heb aangetoond.' },
  outcomes: { to: '/sprints', title: 'Bekijk de sprints', text: 'Lees per sprint wat ik deed en wat ik leerde.' },
  about: { to: '/projecten', title: 'Bekijk mijn projecten', text: 'Zie wat ik tijdens de minor bouwde.' },
} satisfies Record<string, NextStepLink>;
