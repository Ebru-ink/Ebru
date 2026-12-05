/** Sends one finished anonymous survey to the public submission route. */
import { BACKEND } from '../links.ts';

export type Row = Record<string, string | number | boolean | string[]>;

/** Waits this long for the API before the student is told to try again. */
const PATIENCE = 15000;

export class SendError extends Error {
  constructor(
    message: string,
    /** True when trying again can help (no connection, a busy server); false when the answer itself was refused. */
    readonly retry: boolean,
  ) {
    super(message);
  }
}

export async function sendAnswers(row: Row, id: string): Promise<void> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), PATIENCE);
  let res: Response;
  try {
    res = await fetch(`${BACKEND.endpoint}/public/survey`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': id },
      body: JSON.stringify(row),
      signal: stop.signal,
    });
  } catch {
    throw new SendError('We could not reach our server. Check your connection and try again.', true);
  } finally {
    clearTimeout(timer);
  }
  if (res.ok) return;
  if (res.status === 429) throw new SendError('Many answers are arriving at once. Please wait a minute and try again.', true);
  if (res.status >= 500) throw new SendError('Our server had a problem. Please try again in a moment.', true);
  throw new SendError('Your answers could not be saved. Please tell the team who sent you this link.', false);
}
