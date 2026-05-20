import * as Sentry from "@sentry/astro";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [Sentry.browserTracingIntegration()],
  tracesSampleRate: 1.0,
});
