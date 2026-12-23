import { PLAYGROUND } from './playground';

/** Questions of visitors who know nothing about the minor. Every answer only says what the site shows elsewhere. */
export const FAQ: { title: string; items: { q: string; a: string; link?: { to: string; label: string } }[] } = {
  title: 'Veelgestelde vragen',
  items: [
    {
      q: 'Wat is de minor Futureproof met AI?',
      a: 'Dat is een onderdeel van mijn studie Commerciële Economie aan de Hogeschool Utrecht. Ik leer er hoe ik AI kan gebruiken in mijn vak.',
    },
    {
      q: 'Wat is een leeruitkomst?',
      a: 'Dat is iets wat ik aan het eind van de minor moet kunnen. Er zijn er vijf, en ik toon ze aan met mijn projecten.',
    },
    {
      q: 'Wat is een sprint?',
      a: 'Dat is een periode van een paar weken waarin ik aan een paar doelen werk. Daarna laat ik mijn docent zien wat af is.',
    },
    {
      q: 'Heb jij de apps zelf geprogrammeerd?',
      a: 'Nee, ik bouw ze met Claude Code, een AI-hulp die de code schrijft. Ik ben zelf opdrachtgever en tester: ik bepaal wat er komt en controleer of het werkt.',
    },
    {
      q: 'Kan ik de apps zelf gebruiken?',
      a: 'Nee, de meeste apps zijn niet openbaar, maar per project zie je wel schermafbeeldingen. Bij de zoeklijst-app kun je zelf spelen met de matchscore.',
      link: { to: `/projecten/${PLAYGROUND.projectSlug}#${PLAYGROUND.anchor}`, label: 'Speel met de matchscore' },
    },
  ],
};
