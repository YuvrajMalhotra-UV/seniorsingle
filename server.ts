import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '1mb' }));

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'seniors-single-web' });
  });

  // Permanent 301 redirects from retired form URLs
  app.get(['/forms/will', '/forms/will/*'], (_req, res) => {
    res.redirect(301, '/legal-awareness/will');
  });
  app.get(['/forms/rti', '/forms/rti/*'], (_req, res) => {
    res.redirect(301, '/legal-awareness/rti');
  });
  app.get(['/forms/grievances', '/forms/grievances/*'], (_req, res) => {
    res.redirect(301, '/legal-awareness');
  });
  app.get(['/forms/membership', '/forms/membership/*'], (_req, res) => {
    res.redirect(301, '/contact');
  });

  // Explicit sitemap.xml and robots.txt routes with APP_URL support
  app.get('/robots.txt', (_req, res) => {
    const baseUrl = process.env.APP_URL || '';
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (_req, res) => {
    const baseUrl = (process.env.APP_URL || '').replace(/\/$/, '');
    const routes = [
      '/',
      '/about',
      '/services',
      '/activities',
      '/gallery',
      '/books',
      '/legal-awareness',
      '/legal-awareness/will',
      '/legal-awareness/rti',
      '/contact',
      '/donate',
    ];
    const urls = routes
      .map((route) => `  <url><loc>${baseUrl}${route}</loc><priority>${route === '/' ? '1.0' : '0.8'}</priority></url>`)
      .join('\n');

    res
      .type('application/xml')
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Seniors Single server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
