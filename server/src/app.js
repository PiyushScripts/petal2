import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import apiRoutes from './routes/index.js';
import { apiLimiter } from './middleware/rateLimiters.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { ApiError } from './utils/ApiError.js';
import { UPLOAD_ROOT, ensureUploadDirs } from './middleware/upload.js';

// The React frontend's production build (created by `npm run build` in client/)
const CLIENT_DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist');
const CLIENT_INDEX = path.join(CLIENT_DIST, 'index.html');

const BUILD_MISSING_PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>PetalWish</title></head>
<body style="font-family:sans-serif;max-width:640px;margin:60px auto;line-height:1.6">
<h1>PetalWish API is running</h1>
<p>The React frontend has not been built yet. Run these commands, then reload this page:</p>
<pre>cd client
npm install
npm run build</pre>
<p>Or, while developing, run <code>npm run dev</code> in <code>client/</code> and open http://localhost:5173.</p>
</body></html>`;

export function createApp() {
  const app = express();

  app.set('trust proxy', 1); // correct client IPs behind Render/Railway/Vercel proxies
  app.disable('x-powered-by');

  // The current frontend loads fonts/scripts from CDNs, so the default CSP is turned off
  app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));

  app.use(
    cors({
      origin(origin, callback) {
        // Allow same-origin / server-to-server requests (no Origin header) and listed origins
        if (!origin || env.clientOrigins.includes(origin)) return callback(null, true);
        callback(ApiError.forbidden(`Origin ${origin} is not allowed by CORS`, { code: 'CORS_BLOCKED' }));
      },
      credentials: true
    })
  );

  // Designs can contain uploaded images as data URLs, so allow reasonably large bodies
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));

  if (!env.isTest) app.use(morgan(env.isProduction ? 'combined' : 'dev'));

  app.use('/api', apiLimiter, apiRoutes);
  app.use('/api', notFound);

  // Images uploaded through multer. Names are random, so they can be cached for a long time.
  // Cross-Origin-Resource-Policy lets pages on other origins (e.g. the Vite dev server) show them.
  ensureUploadDirs();
  app.use(
    '/uploads',
    (_req, res, next) => {
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      next();
    },
    express.static(UPLOAD_ROOT, { index: false, dotfiles: 'deny', maxAge: '30d', immutable: true })
  );

  if (env.SERVE_FRONTEND) {
    // Serve only the built React app (client/dist) — never the server/ folder or .env
    app.use(express.static(CLIENT_DIST, { index: false, dotfiles: 'deny', maxAge: '1h' }));

    // Single-page app fallback: React Router handles /explore, /dashboard, /editor/... in the
    // browser, so those URLs all get index.html. Paths that look like files (have a ".") and
    // API/upload paths are not caught here, so they still 404 normally.
    app.get(/.*/, (req, res, next) => {
      const lastSegment = req.path.split('/').pop();
      if (req.path.startsWith('/api') || req.path.startsWith('/uploads') || lastSegment.includes('.')) return next();
      if (!fs.existsSync(CLIENT_INDEX)) return res.status(200).type('html').send(BUILD_MISSING_PAGE);
      res.sendFile(CLIENT_INDEX);
    });
  }

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
