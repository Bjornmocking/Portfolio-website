// Post-build steps:
// 1. Copy the prerendered 404 page to build/client/404.html so Vercel serves the styled page for unknown URLs.
// 2. Guard: fail the build when placeholders, private repository URLs or the removed practice app leak into the output.
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { GUARD_EXEMPT_LINES, NAVIGATION_TARGETS, SYSTEM_CONTEXT } from '../api/_context.js';

const source = 'build/client/404/index.html';
if (!existsSync(source)) {
  console.error(`postbuild: ${source} not found; was /404 prerendered?`);
  process.exit(1);
}
copyFileSync(source, 'build/client/404.html');
console.log('postbuild: build/client/404.html written');

const PRIVATE_REPOS = [
  'github.com/Bjornmocking/justlease-klantchatbot',
  'github.com/Bjornmocking/Dagboek',
  'github.com/Bjornmocking/bjorn-dashboard',
  'github.com/Bjornmocking/potje-padel',
];
// 'nog niet op niveau' is a teacher quote about an outcome that was not achieved; it is filtered at display time.
// A hidden sprint (without stories) must not leave a page, a link or a chat context block behind.
const FORBIDDEN = ['[AANVULLEN', 'AANVULLEN:', 'Justlease', 'nog niet op niveau', 'sprints/8', 'Sprint 8 (', 'KvK', 'betaalmethode'];
if (existsSync('build/client/sprints/8')) {
  console.error('postbuild: build/client/sprints/8 exists; a sprint without stories must stay hidden');
  process.exit(1);
}

// The removed practice app must not show up anywhere, except in the sprint 1 story that describes it.
// HTML: that story is rendered as <article id="s1-story-2">, which is cut out before scanning.
// Chat context: the generator lists the exact line(s) of that story in GUARD_EXEMPT_LINES.
const REMOVED_APP = /dagboek/i;
const EXEMPT_STORY_ID = 's1-story-2';
const stripExemptStory = (html) =>
  html.replace(new RegExp(`<article\\b[^>]*\\bid="${EXEMPT_STORY_ID}"[^>]*>[\\s\\S]*?</article>`, 'g'), '');
const scannedContext = [
  ...SYSTEM_CONTEXT.split('\n').filter((line) => !GUARD_EXEMPT_LINES.includes(line)),
  ...NAVIGATION_TARGETS,
].join('\n');

const htmlFiles = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith('.html')) htmlFiles.push(full);
  }
};
walk('build/client');

const problems = [];
for (const file of [...htmlFiles, 'api/_context.js']) {
  const text = readFileSync(file, 'utf8');
  const scanned = file.endsWith('.html') ? stripExemptStory(text) : scannedContext;
  if (REMOVED_APP.test(scanned)) problems.push(`${file}: mentions the removed practice app outside the sprint 1 story`);
  for (const needle of FORBIDDEN) {
    if (text.includes(needle)) problems.push(`${file}: contains "${needle}"`);
  }
  for (const repo of PRIVATE_REPOS) {
    if (text.includes(repo)) problems.push(`${file}: contains private repository URL ${repo}`);
  }
}

if (problems.length > 0) {
  console.error(`postbuild guard FAILED:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`postbuild guard ok: ${htmlFiles.length} html files + api/_context.js have no placeholders, private repo URLs or mentions of the removed practice app`);
