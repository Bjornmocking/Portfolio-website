// Copies the prerendered 404 page to build/client/404.html so Vercel serves the
// styled page for unknown URLs.
import { copyFileSync, existsSync } from 'node:fs';

const source = 'build/client/404/index.html';
if (!existsSync(source)) {
  console.error(`postbuild: ${source} not found; was /404 prerendered?`);
  process.exit(1);
}
copyFileSync(source, 'build/client/404.html');
console.log('postbuild: build/client/404.html written');
