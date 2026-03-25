(function () {
  var dsn = window.__SENTRY_DSN__;
  var environment = window.__SENTRY_ENV__ || 'development';

  if (dsn) {
    Sentry.init({
      dsn: dsn,
      environment: environment,
      tracesSampleRate: 1.0,
    });
  } else {
    console.warn(
      '[sentry-playground] SENTRY_DSN is empty; browser errors will not be sent to Sentry.',
    );
  }

  document.getElementById('btn-client-throw').addEventListener('click', function () {
    throw new Error('Deliberate client error (Sentry playground)');
  });

  document
    .getElementById('btn-client-typeerror')
    .addEventListener('click', function () {
      var x = null;
      x.someProperty = 1;
    });

  document.getElementById('btn-server-sync').addEventListener('click', function () {
    fetch('/api/throw-sync').catch(function () {});
  });

  document.getElementById('btn-server-async').addEventListener('click', function () {
    fetch('/api/throw-async').catch(function () {});
  });
})();
