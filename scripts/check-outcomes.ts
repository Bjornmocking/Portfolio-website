// Runs after every build. Fails when a learning outcome is green without an assessment:
// green means "assessed as voldoende in that sprint" (demonstratedOutcomes in src/content/sprints.ts).
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECTS, SPRINTS, getProjectAchieved, visibleFeedback } from '../src/content/index';

const errors: string[] = [];
const every = new Set<string>(SPRINTS.flatMap((s) => s.demonstratedOutcomes));

// 1. The content: a story and a teacher quote as shown only name outcomes that were assessed in that sprint.
for (const sprint of SPRINTS) {
  const check = (where: string, ids: readonly string[] = []) =>
    ids.filter((id) => !sprint.demonstratedOutcomes.some((d) => d === id)).forEach((id) => errors.push(`sprint ${sprint.number}, ${where}: ${id} is not assessed`));
  for (const story of sprint.stories) if (!story.outcomesPrefix) check(story.id, story.outcomes);
  for (const f of visibleFeedback(sprint)) check(`quote of ${f.date}`, f.parts?.flatMap((p) => p.outcome ?? []));
}

// 2. The built pages: every green label, whatever component made it.
const GREEN = /<(\w+)[^>]*\bclass="[^"]*\bbg-accent-soft\b[^"]*"[^>]*>\s*(LU\d)/g;
const greens = (html: string) => [...html.matchAll(GREEN)].map((m) => m[2]);
let count = 0;
const check = (where: string, html: string, allowed: Iterable<string>) => {
  const ok = new Set(allowed);
  for (const id of greens(html)) {
    count += 1;
    if (!ok.has(id)) errors.push(`${where}: ${id} is green without an assessment`);
  }
};
const pages = readdirSync('build/client', { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.html'));
for (const page of pages) {
  const html = readFileSync(join('build/client', page), 'utf8');
  check(page, html, every);
  for (const sprint of SPRINTS) {
    if (page === join('sprints', String(sprint.number), 'index.html')) check(page, html, sprint.demonstratedOutcomes);
    // A row or card that links to the sprint.
    for (const [link] of html.matchAll(new RegExp(`<a\\b[^>]*href="/sprints/${sprint.number}"[^>]*>[\\s\\S]*?</a>`, 'g'))) {
      check(`${page}, row of sprint ${sprint.number}`, link, sprint.demonstratedOutcomes);
    }
  }
  for (const project of PROJECTS) {
    const achieved = getProjectAchieved(project);
    if (page === join('projecten', project.slug, 'index.html')) check(page, html, achieved);
    for (const [link] of html.matchAll(new RegExp(`<a\\b[^>]*href="/projecten/${project.slug}"[^>]*>[\\s\\S]*?</a>`, 'g'))) {
      check(`${page}, card of ${project.slug}`, link, achieved);
    }
  }
}
if (count === 0) errors.push('no green label found in the pages; did the style of Tag.tsx change?');

if (errors.length) {
  console.error(`check-outcomes FAILED:\n${[...new Set(errors)].map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`check-outcomes ok: every green learning outcome was assessed in its sprint (${count} checks)`);
