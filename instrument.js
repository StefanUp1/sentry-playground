const path = require('path');

// App dir first; then parent (e.g. .env next to app folder)
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const Sentry = require('@sentry/node');

const environment = process.env.NODE_ENV || 'development';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment,
  sendDefaultPii: true,
  integrations: [Sentry.expressIntegration()],
  tracesSampleRate: 1.0,
});
