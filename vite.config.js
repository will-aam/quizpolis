import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { generateQuizInsight } from './api/gemini-summary.js';

function geminiApiDevPlugin() {
  let apiKey = process.env.GEMINI_API_KEY;

  return {
    name: 'quizpolis-gemini-api-dev',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, '');
      apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    },
    configureServer(server) {
      server.middlewares.use('/api/gemini-summary', async (request, response, next) => {
        const pathname = new URL(request.originalUrl, 'http://localhost').pathname;
        if (pathname !== '/api/gemini-summary') return next();

        if (request.method !== 'POST') {
          response.statusCode = 405;
          response.setHeader('Allow', 'POST');
          response.setHeader('Content-Type', 'application/json');
          response.end(JSON.stringify({ error: 'Método não permitido.' }));
          return;
        }

        let body = '';
        try {
          for await (const chunk of request) {
            body += chunk.toString();
            if (body.length > 32768) {
              request.resume();
              response.statusCode = 413;
              response.setHeader('Content-Type', 'application/json');
              response.end(JSON.stringify({ error: 'A solicitação excede o limite permitido.' }));
              return;
            }
          }

          const result = await generateQuizInsight(JSON.parse(body), apiKey);
          response.statusCode = result.status;
          response.setHeader('Content-Type', 'application/json');
          response.end(JSON.stringify(result.body));
        } catch (error) {
          if (error instanceof SyntaxError) {
            response.statusCode = 400;
            response.setHeader('Content-Type', 'application/json');
            response.end(JSON.stringify({ error: 'O corpo da solicitação não é um JSON válido.' }));
            return;
          }
          console.error('Gemini development endpoint failed:', error);
          response.statusCode = 500;
          response.setHeader('Content-Type', 'application/json');
          response.end(JSON.stringify({ error: 'Ocorreu um erro ao processar a análise.' }));
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), geminiApiDevPlugin()],
  server: {
    port: 3000,
    open: true
  }
});
