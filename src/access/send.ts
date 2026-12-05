/** Sends an access request. The API checks each field and keeps one open request per email. */
import { BACKEND } from '../links.ts';

export interface AccessRequest {
  email: string;
  name: string;
  school: string;
  team: number;
  why: string;
  lang: 'en' | 'ar';
  /** Stays empty: people never see it; scripts fill it in. */
  website: string;
  /** When the form was drawn, in Unix milliseconds. */
  shown: number;
}

/** Waits at most this long for the server before the person is told to try again. */
const PATIENCE = 20000;

export class SendError extends Error {
  constructor(
    readonly kind: 'offline' | 'busy' | 'refused' | 'server',
    readonly fields: Record<string, string> = {},
  ) {
    super(kind);
  }
}

export async function sendRequest(input: AccessRequest): Promise<void> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), PATIENCE);
  let res: Response;
  try {
    res = await fetch(`${BACKEND.endpoint}/public/access-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal: stop.signal,
    });
  } catch {
    throw new SendError('offline');
  } finally {
    clearTimeout(timer);
  }
  if (res.ok) return;
  if (res.status === 429) throw new SendError('busy');
  if (res.status === 400 || res.status === 422) {
    const result = (await res.json().catch(() => null)) as { error?: { fields?: Record<string, string> } } | null;
    throw new SendError('refused', result?.error?.fields ?? {});
  }
  throw new SendError('server');
}
