# Sentry playground

Small Express app with a single HTML page and four buttons to trigger intentional client and server errors, wired to Sentry.

## Setup

1. Copy `.env.example` to `.env`.
2. In [Sentry](https://sentry.io), open your project → **Settings** → **Client Keys (DSN)** and copy the DSN.
3. Set `SENTRY_DSN=<your-dsn>` in `.env` (either `sentry-playground/.env` or the parent folder’s `.env` — both are loaded).

## Run

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). Use the **Client** buttons for browser errors and **Server** buttons for Node errors. Confirm events under **Issues** in Sentry.

Optional: set `PORT` in `.env` to change the listen port (default `3000`).

## Files

- `instrument.js` — loads env and initializes `@sentry/node` (required before other app code).
- `server.js` — Express app, API routes, templated `index.html` (injects DSN and browser bundle URL), `Sentry.setupExpressErrorHandler`.
- `public/index.html`, `public/client.js` — UI and browser SDK init.
# sentry-playground
# sentry-playground
