// Sanity checks for the content in src/content. Run with: npx tsx scripts/check-content.ts
import { execSync } from 'node:child_process';
import {
  GLOSSARY,
  LEARNING_OUTCOMES,
  PROJECTS,
  PROJECT_CONNECTIONS,
  SPRINTS,
  getAllPaths,
  getGlossaryEntry,
  getOutcomeProgress,
  getProjectSprints,
  getProject,
  getProjectStories,
  getTotalAchieved,
  visibleFeedback,
  visibleSprints,
} from '../src/content/index';

const errors: string[] = [];
const fail = (msg: string) => errors.push(msg);

// 1. Outcome progress equals the known state after sprint 7.
const expected: Record<string, number> = { LU1: 2, LU2: 5, LU3: 4, LU4: 6, LU5: 6 };
for (const p of getOutcomeProgress()) {
  if (p.achieved !== expected[p.id]) fail(`${p.id}: expected ${expected[p.id]}, got ${p.achieved}`);
}
if (getTotalAchieved() !== 23) fail(`total expected 23, got ${getTotalAchieved()}`);

// 2. Every project story reference and evidence id resolves.
const evidenceIds = new Set(SPRINTS.flatMap((s) => s.evidenceLinks.map((l) => l.id)));
for (const project of PROJECTS) {
  const resolved = getProjectStories(project).length;
  if (resolved !== project.stories.length) fail(`${project.slug}: unresolved story reference`);
  for (const id of project.evidenceIds) {
    if (!evidenceIds.has(id)) fail(`${project.slug}: unknown evidence id ${id}`);
  }
}

// 3. Every evidence URL (and story anchor) of the old data file still exists.
// The old data file was removed from main by the multipage redesign (d7f61b8); read it from the commit before.
const old = execSync('git show d7f61b8^:src/data/initialData.ts', { encoding: 'utf8', maxBuffer: 10_000_000 });
const oldUrls = new Set([...old.matchAll(/url:\s*'([^']+)'/g)].map((m) => m[1]));
const newUrls = new Set(SPRINTS.flatMap((s) => s.evidenceLinks.map((l) => l.url)));
// Dropped on purpose: the removed practice app, and the client's own app (now a label without a link).
const REMOVED_URLS = new Set([
  'https://dagboek-ten.vercel.app/',
  'https://github.com/Bjornmocking/Dagboek.git',
  'https://zoeklijst-app.vercel.app/vandaag',
]);
// The security report is only shared on request. This repo is public, so only the start of its id is here.
for (const url of oldUrls) if (url.includes('/QHkPqRrB')) REMOVED_URLS.add(url);
for (const url of oldUrls) if (!newUrls.has(url) && !REMOVED_URLS.has(url)) fail(`missing evidence URL: ${url}`);
const oldAnchors = [...old.matchAll(/anchor:\s*'([^']+)'/g)].map((m) => m[1]);
const newAnchors = new Set(SPRINTS.flatMap((s) => s.stories.map((st) => st.anchor)));
for (const a of oldAnchors) if (!newAnchors.has(a)) fail(`missing story anchor: ${a}`);

// 4. Private repositories keep their URL in the data but are flagged private.
const privateUrls = [
  'https://github.com/Bjornmocking/justlease-klantchatbot',
  'https://github.com/Bjornmocking/Dagboek.git',
  'https://github.com/Bjornmocking/bjorn-dashboard',
  'https://github.com/Bjornmocking/potje-padel',
];
for (const link of SPRINTS.flatMap((s) => s.evidenceLinks)) {
  if (link.url && privateUrls.includes(link.url) && !link.private) fail(`${link.id}: private repository not flagged private`);
}

// 5. Teacher feedback: every Gert entry has parts, and every part is an exact substring of the comment.
for (const sprint of SPRINTS) {
  for (const f of sprint.feedback ?? []) {
    if (!f.from.startsWith('Docent (Gert)')) continue;
    if (!f.parts || f.parts.length === 0) {
      fail(`sprint ${sprint.number} ${f.date}: teacher feedback has no parts`);
      continue;
    }
    for (const part of f.parts) {
      if (!f.comment.includes(part.text)) fail(`sprint ${sprint.number} ${f.date}: part is not verbatim in comment: ${part.text}`);
    }
  }
}

// 6. Display filter: teacher quotes only for achieved outcomes; sprints without stories stay hidden.
for (const sprint of SPRINTS) {
  for (const f of visibleFeedback(sprint)) {
    if (!f.from.startsWith('Docent (Gert)')) continue;
    if (f.comment.includes('nog niet op niveau')) fail(`sprint ${sprint.number}: unachieved teacher quote is visible`);
  }
}
for (const link of SPRINTS.flatMap((s) => s.evidenceLinks)) {
  if (!link.url && !link.accessNote) fail(`${link.id}: evidence has neither a URL nor an access note`);
}
if (visibleSprints().some((s) => s.stories.length === 0)) fail('a sprint without stories is visible');

// 7. Connections, glossary and examples point to things that exist, and a "sprint" connection is a really shared sprint.
const pairs = new Set<string>();
for (const c of PROJECT_CONNECTIONS) {
  const [a, b] = [getProject(c.from), getProject(c.to)];
  const pair = [c.from, c.to].sort().join(' + ');
  if (!a || !b || a === b) fail(`connection ${pair}: unknown project`);
  else if (c.kind === 'sprint' && ![a, b].every((p) => c.sprint && getProjectSprints(p).includes(c.sprint))) fail(`connection ${pair}: sprint is not shared`);
  if (pairs.has(pair)) fail(`connection ${pair}: listed twice`);
  pairs.add(pair);
}
if (new Set(GLOSSARY.map((g) => g.id)).size !== GLOSSARY.length) fail('glossary: duplicate id');
for (const p of PROJECTS) for (const id of p.techniques) if (!getGlossaryEntry(id)) fail(`${p.slug}: unknown technique ${id}`);
const anchors = new Set(SPRINTS.flatMap((s) => s.stories.map((st) => `/sprints/${s.number}#${st.anchor ?? st.id}`)));
for (const lo of LEARNING_OUTCOMES) {
  if (!getAllPaths().includes(lo.example.to) && !anchors.has(lo.example.to)) fail(`${lo.id}: example links to unknown page ${lo.example.to}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`content ok: ${oldUrls.size} evidence URLs, ${oldAnchors.length} anchors, ${PROJECTS.length} projects`);
