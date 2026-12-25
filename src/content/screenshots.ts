/** Screenshots per project. The files are in public/screenshots; "-klein" is the thumbnail (640 x 480). */
export interface Screenshot {
  /** File name without extension. */
  file: string;
  /** Size of the large image in pixels. */
  width: number;
  height: number;
  alt: string;
  /** One sentence under the image. */
  caption: string;
}

export const SCREENSHOTS: Record<string, Screenshot[]> = {
  'zoeklijst-app': [
    { file: 'zoeklijst-vandaag', width: 1440, height: 900, alt: 'Dagoverzicht van de zoeklijst-app op een laptop', caption: 'Het dagoverzicht laat zien wie de makelaar vandaag moet bellen.' },
    { file: 'zoeklijst-matching', width: 1440, height: 900, alt: 'Zoekers met een matchscore bij een vrij pand', caption: 'Bij een vrij pand staan de zoekers met de hoogste score bovenaan.' },
    { file: 'zoeklijst-klantkaart', width: 1440, height: 900, alt: 'Klantkaart met zoekwensen, opvolging en contactlog', caption: 'Op de klantkaart staan de zoekwensen en alle gesprekken bij elkaar.' },
    { file: 'zoeklijst-formulier-mobiel', width: 780, height: 1688, alt: 'Zoekformulier van de zoeklijst-app op een telefoon', caption: 'Een zoeker vult zelf op de telefoon in wat voor pand hij zoekt.' },
  ],
  'justlease-klantchatbot': [
    { file: 'klantchatbot-gesprek-desktop', width: 1440, height: 900, alt: 'Gesprek met de klantchatbot op een laptop, met de bron onder het antwoord', caption: 'De chatbot legt uit wat er in de maandprijs zit, met de bron eronder.' },
    { file: 'klantchatbot-contact-mobiel', width: 780, height: 1688, alt: 'Klantchatbot verwijst op een telefoon door naar de klantenservice', caption: 'Gaat de vraag over je eigen factuur, dan verwijst de chatbot je door.' },
    { file: 'klantchatbot-start-mobiel', width: 780, height: 1688, alt: 'Startscherm van de klantchatbot op een telefoon', caption: 'Het startscherm op een telefoon.' },
  ],
  'justlease-onboarding-assistent': [
    { file: 'onboarding-start-desktop', width: 1440, height: 900, alt: 'Startscherm van de onboarding-assistent op een laptop', caption: 'Het startscherm, met de openbare documenten ernaast.' },
    { file: 'onboarding-vraag-desktop', width: 1440, height: 1223, alt: 'Antwoord van de onboarding-assistent met de bron eronder', caption: 'De assistent legt uit wat het innameprotocol is en noemt de bron.' },
    { file: 'onboarding-start-mobiel', width: 780, height: 1688, alt: 'Startscherm van de onboarding-assistent op een telefoon', caption: 'Hetzelfde startscherm op een telefoon.' },
    { file: 'onboarding-vraag-mobiel', width: 780, height: 2278, alt: 'Antwoord van de onboarding-assistent op een telefoon', caption: 'Dezelfde vraag op een telefoon.' },
  ],
  'potje-padel': [
    { file: 'potje-padel-overzicht', width: 780, height: 1688, alt: 'Overzicht van vrije padelbanen met tijd, prijs en reistijd', caption: 'Bovenaan staan de snelste, de dichtstbijzijnde en de goedkoopste baan.' },
    { file: 'potje-padel-detail', width: 780, height: 1688, alt: 'Vrije starttijden, weer en prijs per baan bij een padelclub', caption: 'Per club zie je de vrije tijden, het weer en de prijs per persoon.' },
    { file: 'potje-padel-delen', width: 780, height: 1688, alt: 'Pagina waarop vrienden aangeven wanneer ze kunnen padellen', caption: 'Vrienden tikken aan wanneer ze kunnen.' },
    { file: 'potje-padel-filters', width: 780, height: 1500, alt: 'Filters van Potje Padel op een telefoon', caption: 'Met filters kies je de dag, de tijd en het soort baan.' },
  ],
  'persoonlijk-dashboard': [
    { file: 'dashboard-vandaag', width: 780, height: 1688, alt: 'Startscherm van het dashboard met herstel, briefing en taken', caption: 'Het startscherm laat zien hoe ik ervoor sta en wat ik vandaag moet doen.' },
    { file: 'dashboard-gym', width: 780, height: 1688, alt: 'Trainingsschema in het dashboard met gewichten per oefening', caption: 'De app stelt per oefening het gewicht voor de volgende training voor.' },
    { file: 'dashboard-taken', width: 780, height: 1688, alt: 'Takenlijst in het dashboard met deadlines', caption: 'Taken voor school en privé staan in één lijst.' },
    { file: 'dashboard-zondag', width: 780, height: 1688, alt: 'Weekplan in het dashboard met afspraken en trainingen', caption: 'Op zondag maak ik in zeven stappen een plan voor de week.' },
  ],
};

/** Projects whose screenshots show made-up data; the gallery says so. */
const INVENTED_DATA = ['zoeklijst-app', 'justlease-klantchatbot', 'potje-padel', 'persoonlijk-dashboard'];
export const hasInventedData = (slug: string): boolean => INVENTED_DATA.includes(slug);

export const getScreenshots = (slug: string): Screenshot[] => SCREENSHOTS[slug] ?? [];

export const SCREENSHOT_TEXT = {
  title: 'Zo ziet het eruit',
  intro: 'Klik op een beeld voor de grote versie',
  introTouch: 'Tik op een beeld voor de grote versie',
  inventedData: 'Schermafbeeldingen met verzonnen gegevens.',
  /** The same, as a hint under the small previews on the home page. */
  inventedDataHint: 'Beelden met verzonnen gegevens',
  dialog: 'Schermafbeelding',
  close: 'Sluit het beeld',
  previous: 'Vorig beeld',
  next: 'Volgend beeld',
};
