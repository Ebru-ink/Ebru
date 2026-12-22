import { tasks } from '../../data/atlas.ts';
import { checkRubric, SAMPLE_RUBRIC } from '../../engine/rubric.ts';
import { plan } from '../data.ts';

// sample rubric (30 marks) evaluated against fictional team atlas; live marks stay unchecked
export interface Criterion {
  id: string;
  name: string;
  marks: number;
  // marks awarded live rather than from board evidence
  live: number;
  // fraction of checkable marks with evidence
  cover: number;
  asks: string;
  found: string[];
  missing: string | null;
  // suggested task to close the gap and its coverage gain
  task?: { title: string; gain: number };
}

const tidy = (title: string) => title.replace(' — ', ', ');

export const CRITERIA: Criterion[] = checkRubric(SAMPLE_RUBRIC.criteria, tasks).map(({ criterion: c, cover, found, missing }) => {
  const next = missing[0];
  const task = c.live ? undefined : next ? { title: tidy(next.title), gain: 1 - cover } : cover === 0 ? { title: c.start, gain: 1 } : undefined;
  return {
    id: c.id,
    name: c.name,
    marks: c.marks,
    live: c.live ? c.marks : 0,
    cover,
    asks: c.asks,
    found: found.slice(0, 4).map((f) => `${tidy(f.title)}, ${f.proven.toFixed(1)} points proven`),
    missing: c.live ? null : next ? `${tidy(next.title)}: ${next.why}.` : cover === 0 ? 'Nobody has started on this one.' : null,
    task,
  };
});

export const TOTAL = CRITERIA.reduce((s, c) => s + c.marks, 0);
export const LIVE = CRITERIA.reduce((s, c) => s + c.live, 0);
export const CHECKABLE = TOTAL - LIVE;

// lowest-load teammate from rebalance forecast
const calm = [...plan.before.members].sort((a, b) => a.load - b.load)[0];
export const HELPER = { id: calm.member.id, first: calm.member.first, load: Math.round(calm.load * 100) };
