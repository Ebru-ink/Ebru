/**
 * Sentry for the website: errors only. The pages are static, so nothing is traced or replayed, and the SDK loads after
 * the page is idle, never in the way of the first paint. Nobody is identified: no IP, no cookies, no query strings,
 * and emails or long numbers in a message are hidden before it leaves. Development builds send nothing.
 */
export function startMonitoring(page: string): void {
  if (!import.meta.env.PROD || import.meta.env.VITE_SENTRY === 'off') return;
  const start = () => void import('./sentry.ts').then((sentry) => sentry.start(page));
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 4000 });
  else setTimeout(start, 2000);
}