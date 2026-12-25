import react from '@vitejs/plugin-react-swc';
import { Readable } from 'node:stream';
import { loadEnv, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import vercel from './vercel.json';

/** En développement, sert /api/assistant comme le fait Vercel en production. */
function assistantFunction(): Plugin {
  return {
    name: 'assistant-function',
    configureServer(server) {
      server.middlewares.use('/api/assistant', async (req, res) => {
        const { POST } = await server.ssrLoadModule('/server/function.ts');
        const response: Response = await POST(
          new Request('http://localhost/api/assistant', {
            method: req.method,
            headers: { 'x-real-ip': req.socket.remoteAddress ?? '' },
            body: req.method === 'POST' ? (Readable.toWeb(req) as ReadableStream) : undefined,
            // @ts-expect-error requis par Node pour un corps en flux
            duplex: 'half',
          }),
        );
        res.statusCode = response.status;
        response.headers.forEach((value, name) => res.setHeader(name, value));
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Le .env de la racine contient la clé Gemini : elle reste dans le processus Node, jamais dans le bundle.
  const env = loadEnv(mode, '..', 'VERTEX_');
  Object.assign(process.env, { ...env, ...process.env });

  return {
    plugins: [react(), assistantFunction()],
    build: { target: 'es2022', outDir: 'build' },
    server: {
      port: 5173,
      proxy: { '/api/v1': process.env.API_URL ?? 'http://localhost:3000' },
    },
    // `vite preview` sert le build avec les en-têtes de la production : une règle trop stricte se voit avant la mise en ligne.
    preview: { headers: Object.fromEntries(vercel.headers[0].headers.map(({ key, value }) => [key, value])) },
    test: { testTimeout: 10_000 },
  };
});
