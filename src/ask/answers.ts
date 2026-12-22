// local answers from the ask page, read by slide 6
export interface Answer {
  // someone did less work
  less: boolean;
  // same workload expected
  same: boolean;
  // overload visible before deadline
  seen: boolean;
  say: string;
  at: number;
}

const KEY = 'ebru-answers';
// max 12 portraits on the slide
export const MOST = 12;
// min responses before showing on slide
export const ENOUGH = 5;

const valid = (a: unknown): a is Answer => {
  const v = a as Answer;
  return !!v && typeof v.less === 'boolean' && typeof v.same === 'boolean' && typeof v.seen === 'boolean' && typeof v.at === 'number';
};

// parses and sanitizes external answer json
export function parseAnswers(text: string): Answer[] {
  try {
    const list: unknown = JSON.parse(text);
    if (!Array.isArray(list)) return [];
    return list.filter(valid).map((a) => ({ less: a.less, same: a.same, seen: a.seen, at: a.at, say: typeof a.say === 'string' ? a.say.trim().slice(0, 90) : '' }));
  } catch {
    return [];
  }
}

export function readAnswers(): Answer[] {
  try {
    return parseAnswers(localStorage.getItem(KEY) ?? '[]').slice(0, MOST);
  } catch {
    return [];
  }
}

// encodes answers in the url hash so nothing hits a server
const CARRIED = /^#(\d+(?:\.\d+)?)\/answers\/([\w-]+)$/;

// builds a slide url with base64url-encoded answers in the hash
export function answersLink(slides: string, slide: number, list: Answer[]): string {
  let bin = '';
  for (const b of new TextEncoder().encode(JSON.stringify(list))) bin += String.fromCharCode(b);
  return `${slides}#${slide}/answers/${btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
}

// merges hash-carried answers into localstorage and cleans the url
export function takeAnswersFromAddress() {
  const m = CARRIED.exec(location.hash);
  if (!m) return;
  try {
    const bin = atob(m[2].replace(/-/g, '+').replace(/_/g, '/'));
    const known = readAnswers();
    const brought = parseAnswers(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    writeAnswers([...known, ...brought.filter((a) => !known.some((b) => b.at === a.at))]);
  } catch {
    // ignore malformed hash payload
  }
  history.replaceState(null, '', `#${m[1]}`);
}

// returns false if localstorage is unavailable
export function writeAnswers(list: Answer[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MOST)));
    return true;
  } catch {
    return false;
  }
}
