import 'dotenv/config';
import tailwindcss from '@tailwindcss/vite';
import { reactRouter } from '@react-router/dev/vite';
import {defineConfig, type Plugin} from 'vite';

// Runs the Vercel serverless function (api/chat.js) inside the Vite dev server,
// so "npm run dev" alone is enough to test the chatbot locally.
const localApiPlugin = (): Plugin => ({
  name: 'local-api-chat',
  configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end('Method Not Allowed');
        return;
      }

      let rawBody = '';
      req.on('data', (chunk) => {
        rawBody += chunk;
      });

      req.on('end', async () => {
        try {
          (req as typeof req & { body?: unknown }).body = rawBody ? JSON.parse(rawBody) : {};

          const vercelRes = {
            statusCode: 200,
            status(code: number) {
              this.statusCode = code;
              return this;
            },
            json(payload: unknown) {
              res.statusCode = this.statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
            },
            setHeader: res.setHeader.bind(res),
          };

          const { default: handler } = await import('./api/chat.js');
          await handler(req as never, vercelRes as never);
        } catch (error) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Onbekende serverfout.' }));
        }
      });
    });
  },
});

export default defineConfig(() => {
  return {
    plugins: [tailwindcss(), reactRouter(), localApiPlugin()],
    // Join very small shared files, so a page needs fewer requests on a slow phone.
    build: { rollupOptions: { output: { experimentalMinChunkSize: 6000 } } },
    // Pre-bundle React and the router in one pass. Without this Vite re-optimizes
    // mid-session and loads two React copies ("Invalid hook call" in dev).
    optimizeDeps: {
      include: [
        'react',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'react-dom',
        'react-dom/client',
        'react-router',
        'react-router/dom',
        'lucide-react',
        'recharts',
      ],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify: file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
