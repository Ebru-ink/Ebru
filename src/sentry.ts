import { init } from '@sentry/browser';

const DSN = 'https://32cbecd6ec5b9bdad6fe4f3109a2f4ec@o4512516857069568.ingest.de.sentry.io/4512522741416016';

const scrub = (text: string) => text.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[email]').replace(/\d{6,}/g, '[number]');

/** Only init is imported, so the chunk carries the error handlers and nothing else. */
export function start(page: string): void {
  init({
    dsn: DSN,
    environment: import.meta.env.MODE === 'staging' ? 'staging' : 'production',
    release: import.meta.env.VITE_RELEASE || undefined,
    dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false },
    tracesSampleRate: 0,
    initialScope: { tags: { page } },
    ignoreErrors: ['ResizeObserver loop', 'Failed to fetch dynamically imported module'],
    beforeSend(event) {
      if (event.message) event.message = scrub(event.message);
      for (const ex of event.exception?.values ?? []) if (ex.value) ex.value = scrub(ex.value);
      return event;
    },
  });
}