import type { Config } from '@react-router/dev/config';
import { getAllPaths } from './src/content/index';

export default {
  appDirectory: 'src',
  // Static site: every route is prerendered to its own HTML file.
  ssr: false,
  async prerender() {
    // '/404' matches the catch-all route and becomes the styled 404 page.
    return [...getAllPaths(), '/404'];
  },
} satisfies Config;
