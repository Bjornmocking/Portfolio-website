// Post-build steps:
// 1. Copy the prerendered 404 page to build/client/404.html so Vercel serves the styled page for unknown URLs.
// 2. Guard: fail the build when placeholders, private repository URLs or the removed practice app leak into the output.
// 3. Guard: fail the build when a confidential name appears in any text file of build/client or in api/_context.js.
import { createHash } from 'node:crypto';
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
const FORBIDDEN = ['[AANVULLEN', 'AANVULLEN:', 'Justlease', 'nog niet op niveau', 'sprints/8', 'Sprint 8 (', 'KvK', 'betaalmethode', 'zoeklijst-app.vercel.app'];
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

// Confidential names. This repository is public, so only a hash is stored here, never the name itself.
// To add a name: lowercase it, drop everything except a-z and 0-9, and store the length and the SHA-256 of the result.
// Spaces, hyphens, capitals, markup and escapes between the letters therefore make no difference.
const CONFIDENTIAL_NAMES = [
  { length: 8, sha256: '0d4e09a6f42617a84f363efb02a26dd1a11ba806464afd75a6eda98a3a7e3a77' },
];
const normalize = (text) =>
  text
    .replace(/<!--\s*-->|<\/?[a-z][a-z0-9]*>/gi, '')
    .replace(/&(?:#x?[0-9a-f]+|nbsp|shy|amp);/gi, '')
    .replace(/\\(?:u[0-9a-f]{4}|x[0-9a-f]{2}|[nrt])/gi, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
const containsConfidentialName = (text) => {
  const normalized = normalize(text);
  return CONFIDENTIAL_NAMES.some(({ length, sha256 }) => {
    const seen = new Set();
    for (let i = 0; i + length <= normalized.length; i += 1) {
      const part = normalized.slice(i, i + length);
      if (seen.has(part)) continue;
      seen.add(part);
      if (createHash('sha256').update(part).digest('hex') === sha256) return true;
    }
    return false;
  });
};

const TEXT_FILE = /\.(?:html|js|css|txt|xml|json|data|svg)$/;
const textFiles = [];
const htmlFiles = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else {
      if (name.endsWith('.html')) htmlFiles.push(full);
      if (TEXT_FILE.test(name)) textFiles.push(full);
    }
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

// The message leaves the name out on purpose, because build logs can be shared.
for (const file of [...textFiles, 'api/_context.js']) {
  if (containsConfidentialName(readFileSync(file, 'utf8'))) problems.push(`${file}: contains a confidential name`);
}

if (problems.length > 0) {
  console.error(`postbuild guard FAILED:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`postbuild guard ok: ${htmlFiles.length} html files + api/_context.js have no placeholders, private repo URLs or mentions of the removed practice app`);
console.log(`postbuild guard ok: ${textFiles.length} text files + api/_context.js have no confidential names`);
