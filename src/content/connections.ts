import type { ConnectionKind, ProjectConnection } from './types';

/**
 * Links between projects, shown as the network on /projecten and on the project pages.
 * Every reason is based on the stories in sprints.ts; scripts/check-content.ts checks the slugs and shared sprints.
 */
export const PROJECT_CONNECTIONS: ProjectConnection[] = [
  { from: 'justlease-klantchatbot', to: 'justlease-onboarding-assistent', kind: 'builds-on', reason: 'De klantchatbot bouwt voort op de onboarding-assistent. Beide halen hun antwoord uit documenten van JustLease.' },
  { from: 'rag-kloon', to: 'justlease-klantchatbot', kind: 'technique', reason: 'Beide werken met RAG: eerst zoeken in documenten, dan pas antwoorden.' },
  { from: 'portfolio-website', to: 'justlease-klantchatbot', kind: 'technique', reason: 'Beide hebben een chatbot die werkt met Gemini.' },
  { from: 'portfolio-website', to: 'justlease-onboarding-assistent', kind: 'sprint', sprint: 2, reason: 'Aan beide werkte ik in sprint 2. Ze kregen toen een werkende chatbot.' },
  { from: 'zoeklijst-app', to: 'persoonlijk-dashboard', kind: 'technique', reason: 'Beide zijn gemaakt met Next.js en Supabase.' },
  { from: 'zoeklijst-app', to: 'justlease-onboarding-assistent', kind: 'technique', reason: 'Beide bewaren gegevens in Supabase.' },
  { from: 'persoonlijk-dashboard', to: 'potje-padel', kind: 'sprint', sprint: 4, reason: 'Beide bouwde ik in sprint 4 met Claude Code.' },
  { from: 'persoonlijk-dashboard', to: 'rag-kloon', kind: 'sprint', sprint: 4, reason: 'Beide maakte ik in sprint 4 met Supabase.' },
];

export const CONNECTION_LABELS: Record<ConnectionKind, string> = {
  'builds-on': 'Bouwt voort op',
  technique: 'Zelfde techniek',
  sprint: 'Zelfde sprint',
};

/** Label seen from the earlier project of a "builds-on" connection. */
export const BASIS_LABEL = 'Basis voor';

export const NETWORK_TEXT = {
  title: 'Hoe mijn projecten samenhangen',
  intro: 'Elk bolletje is een project. Een lijn betekent dat twee projecten iets met elkaar te maken hebben. Wijs een bolletje aan om te zien wat.',
  label: 'Netwerk van projecten',
  hint: 'Wijs een project aan of tik erop om te zien waarmee het samenhangt.',
  open: (project: string) => `Bekijk ${project}`,
  listLabel: 'Alle verbanden tussen de projecten',
  related: 'Hangt samen met',
  listTitle: 'Alle projecten',
};
