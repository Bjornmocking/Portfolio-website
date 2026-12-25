import type { SiteInfo } from './types';

/** Site-wide facts. Contact details live here (one place only); empty values are not rendered. */
export const SITE: SiteInfo = {
  name: 'Bjorn Mocking',
  role: 'Commerciële economie, JustLease',
  subheading: 'Commercieel denken, bouwen met AI.',
  portfolioTitle: 'Portfolio Minor: Futureproof met AI',
  minorTitle: 'Minor Futureproof met AI (30 EC)',
  heroText:
    'Accountmanager bij JustLease en student Commerciële Economie. In de minor Futureproof met AI bouw ik AI-tools die echte problemen oplossen.',
  bio:
    'Ik ben Bjorn, vierdejaars student Commerciële Economie aan de Hogeschool Utrecht. Naast mijn studie werk ik in sales bij JustLease, waar ik klanten help bij het vinden van hun perfecte leaseauto.\n\nMijn interesse ligt bij sales, en alles wat daaromheen efficiënter kan. Ik wil ontdekken wat AI voor mijn vakgebied kan betekenen.\n\nMijn motivatie is praktisch. Ik zie in mijn werk dagelijks waar tijd verloren gaat aan dingen die met de juiste tool sneller of slimmer kunnen, van het inwerken van nieuwe collega\'s tot het bijhouden van klantcontact. Deze minor geeft me de ruimte om daar zelf iets aan te bouwen, te leren wat er wel en niet werkt, en te ontdekken hoe ver ik kan komen zonder technische achtergrond.',
  productionUrl: 'https://portfolio-website-azure-psi-52.vercel.app',
  contact: {
    linkedin: 'https://www.linkedin.com/in/bjorn-mocking-664a61224',
    email: 'bjorn.mocking@gmail.com',
  },
};


/** Short explanation for visitors who have never heard of the minor. */
export const WHAT_IS_THIS = {
  title: 'Wat is dit?',
  /** Labels of the three numbers under the steps. */
  stats: { projects: 'projecten', sprints: 'sprints', outcomes: 'leeruitkomsten aangetoond' },
  steps: [
    { title: 'Een minor over AI', text: 'Futureproof met AI is een onderdeel van mijn studie. Ik leer er hoe ik AI kan gebruiken in mijn vak.' },
    { title: 'Werken in sprints', text: 'Ik werk in sprints van een paar weken. Elke sprint laat ik mijn werk zien aan mijn docent.' },
    { title: 'Vijf leeruitkomsten', text: 'Aan het eind moet ik vijf dingen kunnen. Dat zijn de leeruitkomsten, en die toon ik aan met mijn projecten.' },
  ],
};
