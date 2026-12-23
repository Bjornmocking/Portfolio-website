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
  'justlease-klantchatbot': [
    { file: 'klantchatbot-start-desktop', width: 1440, height: 900, alt: 'Startscherm van de klantchatbot op een laptop', caption: 'Het startscherm op een laptop.' },
    { file: 'klantchatbot-vraag-desktop', width: 1440, height: 817, alt: 'Antwoord van de klantchatbot met de bron eronder', caption: 'De chatbot legt uit wat er in de maandprijs zit, met de bron eronder.' },
    { file: 'klantchatbot-start-mobiel', width: 780, height: 1688, alt: 'Startscherm van de klantchatbot op een telefoon', caption: 'Hetzelfde startscherm op een telefoon.' },
    { file: 'klantchatbot-vraag-mobiel', width: 780, height: 2444, alt: 'Antwoord van de klantchatbot op een telefoon', caption: 'Dezelfde vraag op een telefoon.' },
  ],
  'justlease-onboarding-assistent': [
    { file: 'onboarding-start-desktop', width: 1440, height: 900, alt: 'Startscherm van de onboarding-assistent op een laptop', caption: 'Het startscherm, met de openbare documenten ernaast.' },
    { file: 'onboarding-vraag-desktop', width: 1440, height: 1223, alt: 'Antwoord van de onboarding-assistent met de bron eronder', caption: 'De assistent legt uit wat het innameprotocol is en noemt de bron.' },
    { file: 'onboarding-start-mobiel', width: 780, height: 1688, alt: 'Startscherm van de onboarding-assistent op een telefoon', caption: 'Hetzelfde startscherm op een telefoon.' },
    { file: 'onboarding-vraag-mobiel', width: 780, height: 2278, alt: 'Antwoord van de onboarding-assistent op een telefoon', caption: 'Dezelfde vraag op een telefoon.' },
  ],
  'potje-padel': [
    { file: 'potje-padel-filters', width: 780, height: 1500, alt: 'Filters van Potje Padel op een telefoon', caption: 'Met filters kies je de dag, de tijd en het soort baan.' },
    { file: 'potje-padel-status', width: 750, height: 890, alt: 'Statuspagina van Potje Padel met twee werkende bronnen', caption: 'De app controleert elke ochtend of de boekingssystemen nog werken.' },
  ],
};

export const getScreenshots = (slug: string): Screenshot[] => SCREENSHOTS[slug] ?? [];

export const SCREENSHOT_TEXT = {
  title: 'Zo ziet het eruit',
  intro: 'Klik op een beeld om het groot te zien.',
  dialog: 'Schermafbeelding',
  close: 'Sluit het beeld',
  previous: 'Vorig beeld',
  next: 'Volgend beeld',
};
