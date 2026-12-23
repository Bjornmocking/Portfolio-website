/**
 * Data of the sphere "Waar ik mee bouw" on the home page: what every project uses and who it is for.
 * Read from the package.json files, the code and the git history of the projects, and from the stories in
 * sprints.ts. Every line has its source. Only names of services and techniques: no keys, addresses, project
 * numbers or amounts, and no banks or payment services. scripts/check-content.ts checks this file.
 */
export type TechKind = 'project' | 'hosting' | 'data' | 'ai' | 'build' | 'app' | 'for';

export interface TechKindInfo {
  id: TechKind;
  label: string;
  /** Bright enough for text on the dark background (4.5:1 or more). */
  color: string;
}

/** Order of the legend and of the labels on a project card. */
export const TECH_KINDS: TechKindInfo[] = [
  { id: 'project', label: 'Projecten', color: '#2dd4bf' },
  { id: 'hosting', label: 'Hosting en code', color: '#f1f5f9' },
  { id: 'data', label: 'Data en opslag', color: '#60a5fa' },
  { id: 'ai', label: 'AI', color: '#c084fc' },
  { id: 'build', label: 'Bouwstenen', color: '#fbbf24' },
  { id: 'app', label: 'Koppelingen met apps', color: '#fb7185' },
  { id: 'for', label: 'Voor wie of waar', color: '#a3e635' },
];

export interface TechNode {
  id: string;
  label: string;
  kind: Exclude<TechKind, 'project'>;
}

export const TECH_NODES: TechNode[] = [
  { id: 'vercel', label: 'Vercel', kind: 'hosting' },
  { id: 'github', label: 'GitHub', kind: 'hosting' },

  { id: 'supabase', label: 'Supabase', kind: 'data' },
  { id: 'pgvector', label: 'pgvector', kind: 'data' },

  { id: 'gemini', label: 'Gemini', kind: 'ai' },
  { id: 'claude', label: 'Claude', kind: 'ai' },
  { id: 'claude-code', label: 'Claude Code', kind: 'ai' },
  { id: 'google-ai-studio', label: 'Google AI Studio', kind: 'ai' },
  { id: 'google-stitch', label: 'Google Stitch', kind: 'ai' },

  { id: 'react', label: 'React', kind: 'build' },
  { id: 'nextjs', label: 'Next.js', kind: 'build' },
  { id: 'react-router', label: 'React Router', kind: 'build' },
  { id: 'vite', label: 'Vite', kind: 'build' },
  { id: 'tailwind', label: 'Tailwind CSS', kind: 'build' },
  { id: 'typescript', label: 'TypeScript', kind: 'build' },
  { id: 'html-css-js', label: 'HTML, CSS en JavaScript', kind: 'build' },
  { id: 'leaflet', label: 'Leaflet', kind: 'build' },
  { id: 'lucide', label: 'Lucide', kind: 'build' },
  { id: 'recharts', label: 'Recharts', kind: 'build' },
  { id: 'web-push', label: 'Web Push', kind: 'build' },
  { id: 'pdf-lib', label: 'pdf-lib', kind: 'build' },
  { id: 'vitest', label: 'Vitest', kind: 'build' },
  { id: 'playwright', label: 'Playwright', kind: 'build' },
  { id: 'mcp', label: 'MCP', kind: 'build' },

  { id: 'whoop', label: 'Whoop', kind: 'app' },
  { id: 'google-agenda', label: 'Google Agenda', kind: 'app' },
  { id: 'gmail', label: 'Gmail', kind: 'app' },
  { id: 'trading212', label: 'Trading 212', kind: 'app' },
  { id: 'finnhub', label: 'Finnhub', kind: 'app' },
  { id: 'nos', label: 'NOS', kind: 'app' },
  { id: 'nu-nl', label: 'NU.nl', kind: 'app' },
  { id: 'scriptable', label: 'Scriptable', kind: 'app' },
  { id: 'mailchimp', label: 'Mailchimp', kind: 'app' },
  { id: 'excel', label: 'Excel', kind: 'app' },
  { id: 'whatsapp', label: 'WhatsApp', kind: 'app' },
  { id: 'pdok', label: 'PDOK', kind: 'app' },
  { id: 'openstreetmap', label: 'OpenStreetMap', kind: 'app' },
  { id: 'playtomic', label: 'Playtomic', kind: 'app' },
  { id: 'knltb', label: 'KNLTB Meet & Play', kind: 'app' },
  { id: 'foys', label: 'FOYS', kind: 'app' },
  { id: 'bookaball', label: 'Bookaball', kind: 'app' },
  { id: 'baanreserveren', label: 'BaanReserveren', kind: 'app' },
  { id: 'open-meteo', label: 'Open-Meteo', kind: 'app' },
  { id: 'osrm', label: 'OSRM', kind: 'app' },

  { id: 'justlease', label: 'JustLease', kind: 'for' },
  { id: 'makelaar', label: 'Een bedrijfsmakelaar in Utrecht', kind: 'for' },
  { id: 'hogeschool-utrecht', label: 'Hogeschool Utrecht', kind: 'for' },
  { id: 'vrienden', label: 'Mijn vrienden', kind: 'for' },
  { id: 'mezelf', label: 'Mezelf', kind: 'for' },
];

/** Per project: node id and where that is recorded ("package.json", a file, the git history or a story). */
export const TECH_USES: Record<string, Record<string, string>> = {
  'zoeklijst-app': {
    vercel: 'story s5-story-1',
    github: 'git remote',
    supabase: 'package.json: @supabase/supabase-js',
    'claude-code': 'story s5-story-1',
    react: 'package.json: react',
    nextjs: 'package.json: next',
    tailwind: 'package.json: tailwindcss',
    typescript: 'package.json: typescript',
    leaflet: 'package.json: leaflet, used in src/components/Kaart.tsx',
    'web-push': 'package.json: web-push, used in src/lib/push.ts',
    'pdf-lib': 'package.json: pdf-lib, used for the brochure',
    vitest: 'package.json: vitest',
    playwright: 'package.json: @playwright/test',
    mailchimp: 'story s5-story-1 and s6-story-1: export for Mailchimp',
    excel: 'package.json: exceljs, used in src/lib/excel.ts',
    whatsapp: 'src/lib/whatsapp.ts and story s6-story-1',
    pdok: 'src/lib/pdok.ts',
    openstreetmap: 'src/components/Kaart.tsx: map tiles',
    makelaar: 'story s5-story-1',
  },
  'justlease-klantchatbot': {
    vercel: 'story s3-story-1',
    github: 'story s3-story-1',
    supabase: 'story s3-story-1 and lib/log.js',
    gemini: 'story s3-story-1 and lib/gemini.js',
    'claude-code': 'git history: co-author of the commits',
    'html-css-js': 'README.md and index.html, styles.css, script.js',
    justlease: 'story s3-story-1',
  },
  'justlease-onboarding-assistent': {
    vercel: 'story s2-story-2',
    github: 'git remote',
    supabase: 'story s2-story-2 and lib/log.js',
    gemini: 'README.md and lib/gemini.js',
    'claude-code': 'story s2-story-2',
    'html-css-js': 'README.md and index.html, styles.css, script.js',
    justlease: 'story s2-story-2',
  },
  'potje-padel': {
    vercel: 'vercel.json and DEPLOY.md',
    github: 'git remote',
    supabase: 'lib/db.ts and supabase/migrations',
    'claude-code': 'story s4-story-3',
    react: 'package.json: react',
    nextjs: 'package.json: next',
    tailwind: 'package.json: tailwindcss',
    typescript: 'package.json: typescript',
    leaflet: 'package.json: leaflet, used in app/_ui/kaart.tsx',
    lucide: 'package.json: lucide-react',
    whatsapp: 'story s4-story-3',
    openstreetmap: 'app/_ui/kaart.tsx: map tiles',
    playtomic: 'story s4-story-3 and lib/sources/playtomic.ts',
    knltb: 'story s4-story-3 and lib/sources/knltb.ts',
    foys: 'story s4-story-3 and lib/sources/foys.ts',
    bookaball: 'story s4-story-3 and lib/sources/bookaball.ts',
    baanreserveren: 'story s4-story-3 and lib/sources/baanreserveren.ts',
    'open-meteo': 'app/api/weer/route.ts: weather',
    osrm: 'app/api/rijtijden/route.ts: travel times',
    vrienden: 'story s4-story-3',
    mezelf: 'story s4-story-3',
  },
  'persoonlijk-dashboard': {
    vercel: 'story s4-story-2',
    github: 'git remote',
    supabase: 'package.json: @supabase/supabase-js',
    claude: 'package.json: @anthropic-ai/sdk and story s4-story-2',
    'claude-code': 'story s4-story-2',
    react: 'package.json: react',
    nextjs: 'package.json: next',
    tailwind: 'package.json: tailwindcss',
    typescript: 'package.json: typescript',
    'web-push': 'package.json: web-push, used in lib/push.ts',
    whoop: 'story s4-story-2 and lib/whoop.ts',
    'google-agenda': 'story s4-story-2 and lib/calendar.ts',
    gmail: 'story s4-story-2 and lib/gmail.ts',
    trading212: 'story s4-story-2 and lib/trading212.ts',
    finnhub: 'lib/news/finnhub.ts',
    nos: 'lib/news/feeds.ts',
    'nu-nl': 'lib/news/feeds.ts',
    scriptable: 'widgets/dashboard.js and README.md',
    mezelf: 'story s4-story-2',
  },
  'portfolio-website': {
    vercel: 'story s1-story-4',
    github: 'story s1-story-4',
    gemini: 'api/chat.js',
    'claude-code': 'git history: co-author of the commits',
    'google-ai-studio': 'result text in projects.ts',
    react: 'package.json: react',
    'react-router': 'package.json: react-router',
    vite: 'package.json: vite',
    tailwind: 'package.json: tailwindcss',
    typescript: 'package.json: typescript',
    lucide: 'package.json: lucide-react',
    recharts: 'package.json: recharts, used in src/components/ShareBarChart.tsx',
    'hogeschool-utrecht': 'story s1-story-4 and bio in site.ts',
  },
  'rag-kloon': {
    supabase: 'story s4-story-4',
    pgvector: 'story s4-story-4',
    gemini: 'story s4-story-4',
    'claude-code': 'story s4-story-4',
    'google-stitch': 'story s4-story-4',
    mcp: 'story s4-story-4',
    'hogeschool-utrecht': 'story s4-story-4: made in class',
  },
};

/** Kind, and so the color, of a technique (glossary id) on the project cards. */
export const TECHNIQUE_KINDS: Record<string, Exclude<TechKind, 'project' | 'for'>> = {
  vercel: 'hosting',
  github: 'hosting',
  supabase: 'data',
  rls: 'data',
  rag: 'ai',
  embeddings: 'ai',
  gemini: 'ai',
  'claude-code': 'ai',
  'google-ai-studio': 'ai',
  nextjs: 'build',
  mcp: 'build',
  api: 'app',
};

export const getTechKind = (kind: TechKind): TechKindInfo => TECH_KINDS.find((k) => k.id === kind)!;

export const TECH_MAP_ID = 'waar-ik-mee-bouw';

export const TECH_MAP_TEXT = {
  title: 'Waar ik mee bouw',
  nav: 'Techniek',
  intro: 'Elk bolletje is een project of iets wat ik ervoor gebruik. Een lijn laat zien wat bij elkaar hoort.',
  hint: 'Sleep om te draaien · klik op een bolletje',
  hintTouch: 'Sleep om te draaien · tik op een bolletje',
  colorHint: 'Klik op een kleur voor één soort',
  colorHintTouch: 'Tik op een kleur voor één soort',
  legend: 'Laat één soort zien',
  names: 'Kies een naam, dan komt het bolletje naar voren',
  asList: 'Toon als lijst',
  asSphere: 'Toon als bol',
  search: 'Techniek',
  label: 'Draaiende bol met mijn projecten en wat ik ervoor gebruik. Gebruik de pijltjestoetsen om langs de bolletjes te gaan.',
  pause: 'Zet de bol stil',
  play: 'Laat de bol draaien',
  close: 'Sluit het kaartje',
  usedBy: 'Gebruikt in',
  madeFor: 'Gemaakt voor',
  projects: 'Projecten',
  open: 'Bekijk het project',
  list: 'Wat elk project gebruikt',
  link: 'Bekijk waar ik mee bouw',
  linkText: 'Een draaiende bol met al mijn projecten, de technieken en de apps die ik eraan koppelde.',
};

/** Button of the band with names under the hero. */
export const TECH_BAND_TEXT = {
  pause: 'Zet de band stil',
  play: 'Laat de band lopen',
};
