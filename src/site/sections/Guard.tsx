import { useGSAP } from '@gsap/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { memberHex } from '../../brand/palette.ts';
import { tasks, team } from '../../data/atlas.ts';
import { applySuggestion, forecast, OVERLOAD, type Forecast } from '../../engine/fairguard.ts';
import { clamp, lerp, smooth, span } from '../../ink/random.ts';
import { pixelRatio, reducedMotion, reportFrame } from '../../ink/quality.ts';
import { plan } from '../data.ts';
import { gsap, revealCopy, revealTitle, scroll, ScrollTrigger } from '../motion.ts';
import { CombEdge } from '../ui/CombEdge.tsx';
import { plop, settle } from '../ui/sound.ts';
import { GuardStage } from './guardStage.ts';
import './guard.css';

const EDGE = ['#2a3df0', '#f4ece0', '#ff5a3c', '#ffb43a'];
const ids = team.members.map((m) => m.id);

/** Forecast before any move, after the first, after the second. */
const steps: Forecast[] = (() => {
  const out = [plan.before];
  let current = tasks;
  for (const s of plan.suggestions.slice(0, 2)) {
    current = applySuggestion(current, s);
    out.push(forecast(team, current));
  }
  while (out.length < 3) out.push(out[out.length - 1]);
  return out;
})();

const loadOf = (f: Forecast, id: string) => f.members.find((m) => m.member.id === id)!.load;
const name = (id: string) => team.members.find((m) => m.id === id)!.first;
const pct = (f: Forecast, id: string) => Math.round(loadOf(f, id) * 100);

/** Scroll positions of the story. */
const BEATS = { rise: [0.05, 0.34], first: [0.43, 0.58], second: [0.6, 0.72], rest: [0.76, 0.95] } as const;
const MARKS = ['Now', 'Move 1', 'Move 2', 'Balanced'] as const;

interface Moment {
  rise: number;
  first: number;
  second: number;
  pos: number;
}

function momentAt(p: number): Moment {
  return {
    rise: smooth(span(p, ...BEATS.rise)),
    first: span(p, ...BEATS.first),
    second: span(p, ...BEATS.second),
    pos: clamp(p),
  };
}

/** Each pour drains its source and fills its target over the same scroll distance. */
function loadsAt(m: Moment): number[] {
  const one = smooth(clamp((m.first - 0.12) / 0.76));
  const two = smooth(clamp((m.second - 0.12) / 0.76));
  return ids.map((id) => {
    const a = loadOf(steps[0], id);
    const b = loadOf(steps[1], id);
    const c = loadOf(steps[2], id);
    return lerp(lerp(a, b, one), c, two) * m.rise;
  });
}

export function Guard() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const progress = useRef(0);
  const marker = useRef<HTMLElement>(null);
  const [loads, setLoads] = useState<number[]>(() => ids.map(() => 0));
  const [stage, setStage] = useState(0);
  const [approved, setApproved] = useState<number[]>([]);

  const pairs = useMemo(() => plan.suggestions.slice(0, 2).map((s) => ({ ...s, fromIndex: ids.indexOf(s.from), toIndex: ids.indexOf(s.to) })), []);

  useEffect(() => {
    const still = reducedMotion();
    const el = canvas.current!;
    let stageInk: GuardStage | null = null;
    let visible = false;
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        try {
          stageInk = new GuardStage(el, ids);
        } catch {
          el.dataset.inkFailed = '';
        }
      },
      { rootMargin: '60% 0px' },
    );
    near.observe(el);
    const seen = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
    });
    seen.observe(el);
    let lastText = '';
    let lastStage = 0;
    const tick = (time: number, deltaMs: number) => {
      if (!visible) return;
      const dt = Math.min(0.033, deltaMs / 1000);
      const p = still ? 1 : progress.current;
      const m = momentAt(p);
      const now = loadsAt(m);
      stageInk?.draw({
        loads: now,
        pours: pairs.map((pair, i) => ({ from: pair.fromIndex, to: pair.toIndex, q: i === 0 ? m.first : m.second })),
        time: still ? 2 : time,
        dt,
        still,
        push: still ? 0 : scroll.velocity,
        ratio: Math.min(pixelRatio(), 1.5),
      });
      reportFrame(deltaMs / 1000);
      if (marker.current) marker.current.style.left = `${m.pos * 100}%`;
      const rounded = now.map((v) => Math.round(v * 100));
      const text = rounded.join();
      if (text !== lastText) {
        lastText = text;
        setLoads(rounded);
      }
      const s = m.second > 0.5 ? 3 : m.first > 0.5 ? 2 : p > BEATS.rise[1] - 0.03 ? 1 : 0;
      if (s !== lastStage) {
        if (s > lastStage) (s === 1 ? settle : () => plop(0.6))();
        lastStage = s;
        setStage(s);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      near.disconnect();
      seen.disconnect();
      gsap.ticker.remove(tick);
      stageInk?.dispose();
    };
  }, [pairs]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const track = q('.guard-track')[0];
      ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progress.current = self.progress;
        },
      });
      if (reducedMotion()) {
        progress.current = 1;
        return;
      }
      revealTitle(q('.guard-title')[0], track, 'top 45%');
      revealCopy(q('.guard-lead, .guard-balance'), track, 'top 38%');
    },
    { scope: root },
  );

  const balance = stage >= 3 ? steps[2].balance : stage >= 2 ? steps[1].balance : steps[0].balance;
  const worst = plan.before.members.find((m) => m.member.id === 'omar')!;

  const caption =
    stage === 0
      ? 'Each teammate’s share of the whole project.'
      : stage === 1
        ? `${worst.member.first} holds ${pct(steps[0], worst.member.id)}% of an even share.`
        : stage === 2
          ? 'One move takes most of the pressure off.'
          : 'Two moves. The team is back in balance.';

  return (
    <section className="guard" id="guard" ref={root} data-nav="light">
      <CombEdge from="#0f9d8f" bands={EDGE} />
      <div className="guard-track">
        <div className="guard-pin">
          <div className="guard-head">
            <h2 className="display guard-title">Spread it before it spills.</h2>
            <p className="guard-lead lead">FairGuard tracks every teammate’s share of the whole project, spots overload early, and proposes the fewest fair moves that respect skills. People approve. Always.</p>
          </div>

          <div className="guard-board">
            <div className="guard-jars">
              <p className="guard-caption" key={caption}>
                {caption}
              </p>
              <canvas ref={canvas} aria-hidden="true" />
              <ul className="guard-names">
                {ids.map((id, i) => (
                  <li key={id} data-over={loads[i] > OVERLOAD * 100}>
                    <b>{name(id)}</b>
                    <span>{loads[i]}%</span>
                  </li>
                ))}
              </ul>
              <div className="guard-days" aria-hidden="true">
                <i ref={marker} />
                {MARKS.map((label, i) => (
                  <span key={label} style={{ left: `${(i / (MARKS.length - 1)) * 100}%` }} data-on={i === stage} data-storm={i === 0}>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="guard-side">
              <div className="guard-balance">
                <span className="guard-number" key={balance}>
                  {balance}
                </span>
                <span>team balance, out of 100</span>
              </div>
              {pairs.map((s, i) => {
                const shown = stage >= 1;
                const done = approved.includes(i);
                return (
                  <article key={s.taskId} className="move" data-shown={shown} data-run={stage >= i + 2} data-done={done} style={{ transitionDelay: shown ? `${i * 0.12}s` : '0s' }}>
                    <div className="move-dots" aria-hidden="true">
                      <i style={{ background: memberHex(s.from) }} />
                      <i style={{ background: memberHex(s.to) }} />
                    </div>
                    <h3>
                      {s.kind === 'move' ? `Move ${s.taskTitle} to ${name(s.to)}` : `Share ${s.taskTitle} between ${name(s.from)} and ${name(s.to)}`}
                    </h3>
                    <p>
                      {s.kind === 'move' ? `${name(s.to)} has the skills and room. ` : `${name(s.to)} can pair on it. `}
                      {name(s.from)} {pct(steps[i], s.from)}% to {pct(steps[i + 1], s.from)}%, {name(s.to)} {pct(steps[i], s.to)}% to {pct(steps[i + 1], s.to)}%.
                    </p>
                    <button
                      type="button"
                      aria-pressed={done}
                      onClick={() => {
                        setApproved(done ? approved.filter((k) => k !== i) : [...approved, i]);
                        plop(done ? 0.8 : 0.3);
                      }}
                    >
                      <span className="move-ink" aria-hidden="true" />
                      <span>{done ? 'Approved by you' : 'Approve'}</span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
          <p className="sr-only">
            Workload for a fictional team: without changes {worst.member.first} holds {pct(steps[0], 'omar')} percent of an even share of the project. Two approved moves raise team balance from {steps[0].balance} to {steps[2].balance}.
          </p>
        </div>
      </div>
    </section>
  );
}
