// Generates api/_context.js (plain ESM) from src/content, so the chatbot always
// knows exactly what the site shows. Run with: npx tsx scripts/generate-chat-context.ts
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  ABOVE_LEVEL_MINIMUM,
  LEARNING_OUTCOMES,
  PROJECTS,
  SPRINTS,
  getAllPaths,
  getOutcomeProgress,
  getTotalAchieved,
  hasContent,
  isFilled,
  hasReflection,
} from '../src/content/index';
import type { Sprint } from '../src/content/index';

// --- Handwritten persona and rules (kept from the original chatbot) ---
const PERSONA = `Je bent de portfolio-assistent op de website van Bjorn Mocking, vierdejaars student Commerciële Economie aan de Hogeschool Utrecht. Hij volgt de minor "Futureproof met AI!" en werkt daarnaast als sales bij JustLease. Doel van deze minor: leren zelfstandig AI-tools en -technieken toepassen op zijn eigen vakgebied, verdeeld over 8 sprints van 2 weken, met 5 leeruitkomsten (${LEARNING_OUTCOMES.map((lo) => `${lo.id} ${lo.title}`).join(', ')}).`;

const RULES = `Instructies: antwoord kort, vriendelijk en in het Nederlands. Baseer je alleen op de informatie hierboven. Als iets niet in deze context staat (bijvoorbeeld details over sprint 8, die ik nog invul), zeg dan eerlijk dat je dat niet weet in plaats van te verzinnen. Als de gebruiker vraagt om iets te laten zien, te openen of ernaartoe te gaan (bijvoorbeeld "laat sprint 4 zien" of "ga naar de leeruitkomsten"), roep dan de functie navigate_to_section aan met de juiste target (een pagina-pad van de site) in plaats van dit in tekst te beschrijven.`;

/** The only story that may describe the removed practice app (see the guard in scripts/postbuild.mjs). */
const GUARD_EXEMPT_STORY = 's1-story-2';
const guardExemptLines: string[] = [];

const sprintBlock = (sprint: Sprint): string => {
  const lines: string[] = [];
  lines.push(`Sprint ${sprint.number} (${sprint.period}), titel: ${sprint.title}. Thema: ${sprint.theme}`);
  lines.push(`Samenvatting: ${sprint.summary}`);
  if (sprint.demonstratedOutcomes.length > 0) {
    lines.push(`Voldoende beoordeeld: ${sprint.demonstratedOutcomes.join(', ')}.`);
  } else {
    lines.push('De beoordeling volgt na afloop van deze sprint.');
  }
  if (sprint.submittedOutcomes?.length) lines.push(`Ingediend voor beoordeling: ${sprint.submittedOutcomes.join(', ')}.`);
  if (sprint.fittingOutcomes?.length) lines.push(`Past bij (nog niet ingediend): ${sprint.fittingOutcomes.join(', ')}.`);
  if (sprint.assessmentNote) lines.push(`Beoordeling: ${sprint.assessmentNote}`);
  sprint.stories.forEach((story, i) => {
    const labels = story.outcomes?.length ? ` (${story.outcomesPrefix ?? 'Leeruitkomsten'}: ${story.outcomes.join(', ')})` : '';
    const line = `(${i + 1}) ${story.type} story "${story.title}"${labels}: ${story.summary}`;
    // The build guard (scripts/postbuild.mjs) skips these exact lines when it looks for the removed practice app.
    if (story.id === GUARD_EXEMPT_STORY) guardExemptLines.push(line);
    lines.push(line);
  });
  if (sprint.adjustment) lines.push(`${sprint.adjustment.title}: ${sprint.adjustment.text}`);
  Object.entries(sprint.outcomeNotes ?? {}).forEach(([id, note]) => {
    if (isFilled(note)) lines.push(`Toelichting ${id}: ${note}`);
  });
  if (isFilled(sprint.result)) lines.push(`Resultaat: ${sprint.result}`);
  sprint.feedback?.forEach((f) => lines.push(`Feedback van ${f.from} (${f.date}): ${f.comment} Actie: ${f.action}`));
  if (sprint.evidenceLinks.length > 0) {
    lines.push(
      `Bewijsstukken: ${sprint.evidenceLinks
        .map((l) => (l.private ? `"${l.title}" (privé repository, op aanvraag)` : `"${l.title}" (${l.url})`))
        .join(', ')}.`,
    );
  }
  if (sprint.reflection && isFilled(sprint.reflection.learned) && isFilled(sprint.reflection.keep) && isFilled(sprint.reflection.change)) {
    lines.push(`Reflectie sprint ${sprint.number}: geleerd: ${sprint.reflection.learned} Behouden: ${sprint.reflection.keep} Anders: ${sprint.reflection.change}`);
  }
  return lines.join('\n');
};

const started = SPRINTS.filter(hasContent);
const notStarted = SPRINTS.filter((s) => !hasContent(s));

const status = `Status: sprint ${started[0].number} t/m ${started[started.length - 1].number} zijn op de site ingevuld.${
  notStarted.length ? ` Sprint ${notStarted.map((s) => s.number).join(', ')} vul ik in zodra die van start gaat.` : ''
}`;

const progress = `Actuele stand van de leeruitkomsten, aantal keer voldoende beoordeeld van het minimaal benodigde aantal: ${getOutcomeProgress()
  .map((p) => `${p.id} ${p.achieved} (nodig: ${p.required})`)
  .join(', ')}. Totaal ${getTotalAchieved()} voldoendes${getTotalAchieved() < ABOVE_LEVEL_MINIMUM ? `, nog ${ABOVE_LEVEL_MINIMUM - getTotalAchieved()} te gaan voor Boven niveau (${ABOVE_LEVEL_MINIMUM} nodig)` : `, genoeg voor Boven niveau (${ABOVE_LEVEL_MINIMUM} nodig)`}. Alleen leeruitkomsten die echt voldoende zijn beoordeeld tellen mee. Deze stand is leidend voor vragen over voortgang.`;

const projects = `Projecten op de site (pagina's onder /projecten): ${PROJECTS.map((p) => `${p.title} (/projecten/${p.slug}): ${p.description}${isFilled(p.result) ? ` Resultaat: ${p.result}` : ''}${hasReflection(p.reflection) ? ` Reflectie: ${[['geleerd', p.reflection.learned], ['behouden', p.reflection.keep], ['anders', p.reflection.change]].filter(([, v]) => isFilled(v)).map(([k, v]) => `${k}: ${v}`).join(' ')}` : ''}`).join(' ')}`;

const paths = getAllPaths();
const pages = `Pagina's van de site (mogelijke targets voor navigeren): ${paths.join(', ')}.`;

const SYSTEM_CONTEXT = [PERSONA, status, progress, ...SPRINTS.map(sprintBlock), projects, pages, RULES].join('\n\n');

const output = `// AUTO-GENERATED by scripts/generate-chat-context.ts from src/content. Do not edit by hand.
// Re-generate with: npm run prebuild

export const NAVIGATION_TARGETS = ${JSON.stringify(paths, null, 2)};

export const SYSTEM_CONTEXT = ${JSON.stringify(SYSTEM_CONTEXT)};

// Lines of SYSTEM_CONTEXT that the build guard does not scan for the removed practice app.
export const GUARD_EXEMPT_LINES = ${JSON.stringify(guardExemptLines)};
`;

const target = fileURLToPath(new URL('../api/_context.js', import.meta.url));
writeFileSync(target, output);
console.log(`api/_context.js written (${SYSTEM_CONTEXT.length} chars, ${paths.length} targets)`);
