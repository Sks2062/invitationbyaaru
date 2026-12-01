import { useEffect, useState } from 'react';
import Girl, { ENVELOPE_SPOT } from './Girl.jsx';
import Flower from './Flower.jsx';
import { BasketTrail, Butterflies, Sparkles, StepPuffs } from './Effects.jsx';
import Scenery, { seeded } from './Scenery.jsx';
import { intro, wedding } from '../config.js';

const readSize = () => ({ w: window.innerWidth, h: window.innerHeight });
const mix = (a, b, k) => a + (b - a) * k;
const ease = (from, to, v) => {
  const k = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return k * k * (3 - 2 * k);
};

// Her position and size on screen at a given time, in seconds.
function approach(time, { w, h }) {
  const u = Math.min((time * 1000) / intro.runDuration, 1);
  // She grows by a steady ratio, which reads as running closer at a quickening pace.
  const farScale = (Math.min(w, h) * 0.17) / 300;
  const nearScale = Math.min(h * 1.2, w * 2.1) / 300;
  const scale = farScale * (nearScale / farScale) ** (u ** 1.25);
  const k = (scale - farScale) / (nearScale - farScale);
  return {
    x: w / 2 + Math.sin(time * 2.4) * w * 0.035 * (1 - u),
    y: mix(h * 0.485, h * 0.5 + 220 * nearScale, k),
    scale,
  };
}

// Large blooms at the corners that slide past as the view moves forward.
function Foreground({ w, h, push }) {
  const r = Math.min(w, h) * 0.07;
  return [-1, 1].map((side) => (
    <g key={side} transform={`translate(${w / 2 + side * (w / 2 + push * r * 1.6)} ${h + push * r}) scale(${side * -(1 + push * 0.5)} 1)`}>
      <ellipse cx={r} cy="0" rx={r * 2.6} ry={r * 1.3} fill="#35502f" />
      <Flower x={r * 0.5} y={-r * 0.9} r={r} color="#f28a1c" turn={14} />
      <Flower x={r * 1.9} y={-r * 0.45} r={r * 0.78} color="#ffc22e" center="#d9650f" turn={40} />
      <Flower x={r * 0.2} y={-r * 2.1} r={r * 0.55} color="#d92a35" turn={65} />
      <Flower x={r * 2.8} y={0} r={r * 0.55} color="#fbe3a6" />
    </g>
  ));
}

const rand = seeded(5);
const PETALS = Array.from({ length: 16 }, () => ({
  x: rand(),
  y: rand(),
  speed: 0.06 + rand() * 0.1,
  size: 0.008 + rand() * 0.012,
  phase: rand() * 6.28,
  color: rand() > 0.5 ? '#ff9a1f' : '#ffd257',
}));

export default function Intro({ onFlash, onDone, onSkip }) {
  const [elapsed, setElapsed] = useState(0);
  const [size, setSize] = useState(readSize);

  useEffect(() => {
    const onResize = () => setSize(readSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onSkip();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSkip]);

  // One clock drives the whole opening. It pauses while the tab is hidden.
  useEffect(() => {
    let frame;
    let last = null;
    let time = 0;
    let flashed = false;
    const tick = (now) => {
      if (last !== null) time += Math.min(now - last, 64);
      last = now;
      setElapsed(time);
      if (!flashed && time >= intro.runDuration - intro.flashLead) {
        flashed = true;
        onFlash();
      }
      if (time >= intro.runDuration) onDone();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onFlash, onDone]);

  const { w, h } = size;
  const t = elapsed / 1000;
  const u = Math.min(elapsed / intro.runDuration, 1);

  const pathAt = (time) => approach(time, size);
  const girl = pathAt(t);
  const present = ease(0.6, 0.84, u);
  const push = u ** 1.6;
  const horizon = h * 0.46;

  return (
    <section className="intro">
      <p className="visually-hidden">A little flower girl is running to bring you the invitation.</p>
      {/* The garden sits on its own layer, so moving it forward stays smooth. */}
      <svg className="stage stage--garden" viewBox={`0 0 ${w} ${h}`} aria-hidden="true"
        style={{ transformOrigin: `50% ${horizon}px`, transform: `scale(${1 + 0.18 * push})` }}>
        <Scenery w={w} h={h} />
      </svg>
      <svg className="stage" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        <Butterflies t={t} w={w} h={h} />
        <StepPuffs t={t} pathAt={pathAt} />
        <g transform={`translate(${girl.x} ${girl.y}) scale(${girl.scale})`} opacity={ease(0, 0.08, u)}>
          <Girl t={t} present={present} />
        </g>
        <BasketTrail t={t} pathAt={pathAt} />
        <Sparkles t={t} strength={present} spread={70 * girl.scale}
          x={girl.x + ENVELOPE_SPOT.x * girl.scale} y={girl.y + (ENVELOPE_SPOT.y - 6) * girl.scale} />
        <Foreground w={w} h={h} push={push} />
        {PETALS.map((p, i) => {
          const y = ((p.y + t * p.speed) % 1.1) - 0.05;
          const px = p.x * w + Math.sin(t * 1.7 + p.phase) * 22;
          const r = p.size * Math.min(w, h);
          return (
            <ellipse key={i} rx={r} ry={r * 0.6} fill={p.color} opacity="0.9"
              transform={`translate(${px} ${y * h}) rotate(${(t * 90 + p.phase * 57) % 360})`} />
          );
        })}
      </svg>
      <p className="greeting" style={{ opacity: u < 0.55 ? Math.min(1, t / 0.7) : Math.max(0, 1 - (u - 0.55) / 0.2) }}>
        {wedding.name}
        <span>has something to share with you</span>
      </p>
      <button type="button" className="skip" onClick={onSkip}>
        Skip animation
      </button>
    </section>
  );
}
