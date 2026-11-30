'use strict';

/**
 * سرویس NodeJS سایت «یونان‌نشین» (greece-iran.ir)
 * اپ React (Vite) را با Express سرو می‌کند: فایل‌های بیلد + fallback تک‌صفحه‌ای.
 * شروع: npm start  (PORT از پنل خوانده می‌شود)
 */

const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const compression = require('compression');

const app = express();
const ROOT = path.join(__dirname, 'public');
const INDEX = path.join(ROOT, 'index.html');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOSTNAME || '0.0.0.0';
const STARTED = new Date().toISOString();

app.disable('x-powered-by');
app.set('trust proxy', true);

/* ── تعداد مسیرهای اپ (routes.json کنار بیلد) ── */
let ROUTES = 0;
try {
  ROUTES = JSON.parse(fs.readFileSync(path.join(ROOT, 'routes.json'), 'utf8')).length;
} catch {
  ROUTES = 0;
}

/* ── gzip ── */
app.use(compression({ threshold: 1024 }));

/* ── هدرهای امنیتی و شناسهٔ سایت ── */
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-Greece', '1');
  next();
});

/* ── سلامت سرویس ── */
const health = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    ok: true,
    service: 'greece-iran',
    app: 'react-spa',
    routes: ROUTES,
    started: STARTED,
    uptime: Math.round(process.uptime()),
  });
};
app.get('/healthz', health);
app.get('/api/health', health);

/* ── کش: فایل‌های بیلد هش‌دار طولانی، خود پوسته کوتاه ── */
const LONG_CACHE = /\/build\/|\/assets\//;

app.use(
  express.static(ROOT, {
    index: false,
    redirect: false,
    etag: true,
    lastModified: true,
    dotfiles: 'ignore',
    setHeaders(res, filePath) {
      if (filePath === INDEX) res.setHeader('Cache-Control', 'no-cache');
      else if (LONG_CACHE.test(filePath)) res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
      else res.setHeader('Cache-Control', 'public, max-age=86400');
    },
  })
);

/* ── پوستهٔ اپ برای همهٔ مسیرهای صفحه ── */
app.get(/^\/[^.]*$/, (req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(INDEX);
});

/* ── ۴۰۴ برای فایل‌های ناموجود ── */
app.use((req, res) => {
  res.status(404).setHeader('Cache-Control', 'no-store');
  res.type('text/plain; charset=utf-8').send('۴۰۴ — فایل پیدا نشد');
});

/* ── خطای سرور ── */
app.use((err, req, res, next) => {
  console.error('[error]', req.method, req.originalUrl, err && err.message);
  res.status(500).type('text/plain; charset=utf-8').send('خطای سرور');
});

app.listen(PORT, HOST, () => {
  console.log(`✔ greece-iran (React SPA) روی http://${HOST}:${PORT} — ${ROUTES} مسیر`);
});

process.on('SIGTERM', () => process.exit(0));
process.on('SIGINT', () => process.exit(0));
