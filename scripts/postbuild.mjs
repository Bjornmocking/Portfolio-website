// Post-build steps:
// 1. Copy the prerendered 404 page to build/client/404.html so Vercel serves the styled page for unknown URLs.
// 2. Guard: fail the build when placeholders or private repository URLs leak into the output.
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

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
const FORBIDDEN = ['[AANVULLEN', 'AANVULLEN:', 'Justlease'];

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
console.log(`postbuild guard ok: ${htmlFiles.length} html files + api/_context.js have no placeholders or private repo URLs`);
