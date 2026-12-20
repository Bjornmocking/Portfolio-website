import type { SiteInfo } from './types';

/** Site-wide facts. Contact details are placeholders until they are added here (one place only). */
export const SITE: SiteInfo = {
  name: 'Bjorn Mocking',
  role: 'Commerciële economie, Justlease',
  subheading: 'Commercieel denken, AI-gedreven bouwen.',
  portfolioTitle: 'Portfolio Minor: Futureproof met AI!',
  minorTitle: 'Minor Futureproof met AI! (30 EC)',
  introText:
    'Welkom op mijn persoonlijke portfolio voor de minor "Futureproof met AI!". In deze online leeromgeving documenteer ik chronologisch mijn ontwikkeling, verkenningen, gebouwde AI-oplossingen en reflecties verdeeld over 8 intensieve sprints van elk twee weken.',
  heroText:
    'Vierdejaars student Commerciële Economie en sales-collega bij Justlease. In de minor bouw ik zelf AI-oplossingen om te ontdekken wat AI voor mijn vakgebied kan betekenen.',
  bio:
    'Ik ben Bjorn, vierdejaars student Commerciële Economie aan de Hogeschool Utrecht. Naast mijn studie werk ik in sales bij Justlease, waar ik klanten help bij het vinden van hun perfecte leaseauto.\n\nMijn interesse ligt bij sales, en alles wat daaromheen efficiënter kan. Ik wil ontdekken wat AI voor mijn vakgebied kan betekenen.\n\nMijn motivatie is praktisch. Ik zie in mijn werk dagelijks waar tijd verloren gaat aan dingen die met de juiste tool sneller of slimmer kunnen, van het inwerken van nieuwe collega\'s tot het bijhouden van klantcontact. Deze minor geeft me de ruimte om daar zelf iets aan te bouwen, te leren wat er wel en niet werkt, en te ontdekken hoe ver ik kan komen zonder technische achtergrond.',
  productionUrl: 'https://portfolio-website-azure-psi-52.vercel.app',
  contact: {
    linkedin: '[AANVULLEN: LinkedIn-URL]',
    email: '[AANVULLEN: e-mailadres]',
  },
};

/** True when a contact value is still a placeholder. */
export const isPlaceholder = (value: string): boolean => value.startsWith('[AANVULLEN:');
