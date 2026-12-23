// Sanity checks for the content in src/content. Run with: npx tsx scripts/check-content.ts
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import {
  CHAT_REPLIES,
  CHAT_TEXT,
  FAQ,
  GLOSSARY,
  LEARNING_OUTCOMES,
  PROJECTS,
  PROJECT_CONNECTIONS,
  SCREENSHOTS,
  SITE,
  SPRINTS,
  TECHNIQUE_KINDS,
  TECH_NODES,
  TECH_USES,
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
import { findRemoved } from './removed.mjs';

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
// Addresses that not everyone can open were dropped on purpose (see scripts/removed.mjs).
for (const url of oldUrls) if (!newUrls.has(url) && findRemoved(url).length === 0) fail(`missing evidence URL: ${url}`);
const oldAnchors = [...old.matchAll(/anchor:\s*'([^']+)'/g)].map((m) => m[1]);
const newAnchors = new Set(SPRINTS.flatMap((s) => s.stories.map((st) => st.anchor)));
for (const a of oldAnchors) if (!newAnchors.has(a)) fail(`missing story anchor: ${a}`);

// 4. The content has no removed address or label, and every screenshot has its files and texts.
const siteContent = { SPRINTS, PROJECTS, SITE, GLOSSARY, CHAT_REPLIES, CHAT_TEXT, SCREENSHOTS, FAQ };
for (const name of findRemoved(JSON.stringify(siteContent))) fail(`content contains ${name}, which was removed on purpose`);
for (const [slug, shots] of Object.entries(SCREENSHOTS)) {
  if (!getProject(slug)) fail(`screenshots: unknown project ${slug}`);
  for (const shot of shots) {
    for (const file of [`${shot.file}.webp`, `${shot.file}-klein.webp`]) {
      if (!existsSync(`public/screenshots/${file}`)) fail(`screenshots: ${file} is missing`);
    }
    if (!shot.alt || !/^[^.]+\.$/.test(shot.caption)) fail(`screenshots: ${shot.file} needs an alt text and a caption of one sentence`);
  }
}

// Selected work on the home page: every featured project has facts, and every number in them is recorded.
for (const project of PROJECTS.filter((p) => p.featured)) {
  const { highlight } = project;
  if (!highlight) {
    fail(`${project.slug}: featured project without highlight`);
    continue;
  }
  if (!SCREENSHOTS[project.slug]?.some((s) => s.file === highlight.preview)) fail(`${project.slug}: preview ${highlight.preview} is not a screenshot of it`);
  for (const [, n] of highlight.fact.matchAll(/Sprint (\d+)/g)) {
    if (!getProjectSprints(project).includes(Number(n))) fail(`${project.slug}: highlight names sprint ${n}, which is not one of its sprints`);
  }
  const recorded = new Set(project.result?.match(/\d+/g));
  for (const n of highlight.fact.replace(/Sprint \d+/g, '').match(/\d+/g) ?? []) {
    if (!recorded.has(n)) fail(`${project.slug}: highlight number ${n} is not in the result`);
  }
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

// 8. The sphere: every line goes from a project to a known node and has a source, and every node has a line.
const nodeIds = new Set(TECH_NODES.map((n) => n.id));
if (nodeIds.size !== TECH_NODES.length) fail('tech map: duplicate node');
const usedNodes = new Set<string>();
for (const project of PROJECTS) {
  const uses = Object.entries(TECH_USES[project.slug] ?? {});
  if (uses.length === 0) fail(`tech map: ${project.slug} has no lines`);
  for (const [id, source] of uses) {
    usedNodes.add(id);
    if (!nodeIds.has(id)) fail(`tech map: ${project.slug} uses unknown node ${id}`);
    if (!source.trim()) fail(`tech map: ${project.slug} - ${id} has no source`);
    if (/https?:|www\.|€|\bsk-/.test(source)) fail(`tech map: ${project.slug} - ${id}: a source may not hold an address, key or amount`);
    for (const [, story] of source.matchAll(/story (s\d+-story-\d+)/g)) {
      if (!SPRINTS.some((s) => s.stories.some((st) => st.id === story))) fail(`tech map: unknown story ${story}`);
    }
  }
  if (!uses.some(([id]) => TECH_NODES.find((n) => n.id === id)?.kind === 'for')) fail(`tech map: ${project.slug} is for nobody`);
  for (const id of project.techniques) if (!TECHNIQUE_KINDS[id]) fail(`${project.slug}: technique ${id} has no kind`);
}
for (const slug of Object.keys(TECH_USES)) if (!getProject(slug)) fail(`tech map: unknown project ${slug}`);
for (const id of nodeIds) if (!usedNodes.has(id)) fail(`tech map: ${id} has no line`);
if (/\bbank|betaal|ideal|paypal|stripe|mollie/i.test(JSON.stringify([TECH_NODES, TECH_USES]))) fail('tech map: names a bank or payment service');

// 9. The questions on the home page are short and link to a real page; no dashes in them or in the project facts.
if (FAQ.items.length !== 5) fail(`faq: expected 5 questions, got ${FAQ.items.length}`);
for (const { q, a, link } of FAQ.items) {
  if ((a.match(/[.!?](?=\s|$)/g) ?? []).length > 2) fail(`faq: answer of "${q}" has more than two sentences`);
  if (link && !getAllPaths().includes(link.to.split('#')[0])) fail(`faq: "${q}" links to unknown page ${link.to}`);
}
if (/[–—]/.test(JSON.stringify([FAQ, PROJECTS.map((p) => p.highlight)]))) fail('faq or project facts: contains a dash');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`content ok: ${oldUrls.size} evidence URLs, ${oldAnchors.length} anchors, ${PROJECTS.length} projects`);
