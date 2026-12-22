// lazy-loads error-only sentry in prod on idle without pii
export function startMonitoring(page: string): void {
  if (!import.meta.env.PROD || import.meta.env.VITE_SENTRY === 'off') return;
  const start = () => void import('./sentry.ts').then((sentry) => sentry.start(page));
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 4000 });
  else setTimeout(start, 2000);
}