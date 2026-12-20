// Generates build-time assets into public/: OG images (public/og/<slug>.png),
// sitemap.xml and robots.txt. Run with: npx tsx scripts/generate-og.ts
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { SITE, getAllPaths } from '../src/content/index';
import { absoluteUrl } from '../src/lib/meta';
import { getPageInfo, ogSlug } from '../src/lib/pages';

const root = (p: string) => fileURLToPath(new URL(`../${p}`, import.meta.url));

// Design tokens are read from index.css so the images follow the site theme.
const css = readFileSync(root('src/index.css'), 'utf8');
const token = (name: string): string => {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{3,8})`));
  if (!match) throw new Error(`Design token --color-${name} not found in index.css`);
  return match[1];
};
const colors = {
  bg: token('bg'),
  text: token('text'),
  muted: token('muted'),
  accent: token('accent'),
};

// satori needs static .woff/.ttf fonts (no woff2).
const font = (weight: 400 | 700) =>
  readFileSync(root(`node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`));
const fonts = [
  { name: 'Inter', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font(700), weight: 700 as const, style: 'normal' as const },
];

const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style: { display: 'flex', ...style }, children },
});

async function render(title: string, slug: string) {
  const tree = el('div', { width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: colors.bg, fontFamily: 'Inter' }, [
    el('div', { flexDirection: 'column' }, [
      el('div', { width: 72, height: 8, background: colors.accent, borderRadius: 4, marginBottom: 40 }),
      el('div', { fontSize: title.length > 40 ? 60 : 76, fontWeight: 700, color: colors.text, lineHeight: 1.1, letterSpacing: -2 }, title),
    ]),
    el('div', { flexDirection: 'column' }, [
      el('div', { fontSize: 38, fontWeight: 700, color: colors.text }, SITE.name),
      el('div', { fontSize: 28, color: colors.muted, marginTop: 8 }, 'Minor Futureproof met AI!'),
    ]),
  ]);
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  writeFileSync(root(`public/og/${slug}.png`), png);
}

const paths = getAllPaths();
mkdirSync(root('public/og'), { recursive: true });

await render(SITE.portfolioTitle, 'default');
for (const path of paths) {
  const info = getPageInfo(path);
  await render(path === '/' ? SITE.name : info.title, ogSlug(path));
}

const urls = paths.map((p) => `  <url><loc>${absoluteUrl(p)}</loc></url>`).join('\n');
writeFileSync(
  root('public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
writeFileSync(root('public/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.productionUrl}/sitemap.xml\n`);

console.log(`generate-og: ${paths.length + 1} images, sitemap.xml and robots.txt written to public/`);
