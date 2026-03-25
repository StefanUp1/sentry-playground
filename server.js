require('./instrument');

const fs = require('fs');
const path = require('path');
const express = require('express');
const Sentry = require('@sentry/node');

const browserPkg = require('@sentry/browser/package.json');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const publicDir = path.join(__dirname, 'public');

app.get('/api/throw-sync', (req, res) => {
  throw new Error('Deliberate synchronous server error (Sentry playground)');
});

app.get('/api/throw-async', (req, res, next) => {
  Promise.reject(
    new Error('Deliberate async server rejection (Sentry playground)'),
  ).catch(next);
});

app.use(express.static(publicDir, { index: false }));

app.get('/', (req, res) => {
  const htmlPath = path.join(publicDir, 'index.html');
  const html = fs.readFileSync(htmlPath, 'utf8');
  const dsn = process.env.SENTRY_DSN || '';
  const environment = process.env.NODE_ENV || 'development';
  const bundleUrl = `https://browser.sentry-cdn.com/${browserPkg.version}/bundle.min.js`;

  res.type('html').send(
    html
      .replaceAll('__SENTRY_DSN_JSON__', JSON.stringify(dsn))
      .replaceAll('__SENTRY_ENV_JSON__', JSON.stringify(environment))
      .replaceAll('__SENTRY_BROWSER_BUNDLE_URL__', bundleUrl),
  );
});

Sentry.setupExpressErrorHandler(app);

app.use((req, res) => {
  res.status(404).send('Not found');
});

app.listen(PORT, () => {
  console.log(`Sentry playground listening on http://localhost:${PORT}`);
});
