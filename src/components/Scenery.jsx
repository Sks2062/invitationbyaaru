import { memo } from 'react';
import Flower from './Flower.jsx';
import Mandala from './Mandala.jsx';

// Repeatable pseudo-random numbers, so the garden looks the same on every visit.
export function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const BLOOMS = ['#f28a1c', '#ffc22e', '#d92a35', '#ff9f1f', '#fbe3a6'];

function Scenery({ w, h }) {
  const horizon = h * 0.46;
  const cx = w / 2;
  const unit = Math.min(w, h);
  const arch = unit * 0.17;
  const rand = seeded(11);

  // Flower clumps along both edges of the path; nearer ones are larger.
  const clumps = [];
  for (let i = 0; i < 11; i += 1) {
    const d = (i / 10) ** 1.7;
    const y = horizon + 8 + d * (h - horizon);
    const edge = arch * 0.5 + d * Math.max(w * 0.46, unit * 0.4);
    const size = unit * (0.008 + d * 0.036);
    [-1, 1].forEach((side) => {
      for (let j = 0; j < 5; j += 1) {
        clumps.push({
          key: `${i}${side}${j}`,
          x: cx + side * (edge + size * (0.4 + j * 1.15 + rand())),
          y: y + (rand() - 0.5) * size * 2.2,
          r: size * (0.65 + rand() * 0.55),
          color: BLOOMS[Math.floor(rand() * BLOOMS.length)],
          turn: rand() * 70,
        });
      }
    });
  }

  const archRoses = Array.from({ length: 21 }, (_, i) => {
    const a = Math.PI * (i / 20);
    return { x: cx - Math.cos(a) * arch * 0.62, y: horizon - arch * 0.62 - Math.sin(a) * arch * 0.62 };
  });

  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c030a" />
          <stop offset="0.65" stopColor="#7c1322" />
          <stop offset="1" stopColor="#e0913f" />
        </linearGradient>
        <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a1620" />
          <stop offset="1" stopColor="#2f050c" />
        </linearGradient>
        <linearGradient id="path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3a4" />
          <stop offset="1" stopColor="#d9a45a" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffe6a3" stopOpacity="1" />
          <stop offset="1" stopColor="#f0a844" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill="url(#sky)" />
      <circle cx={cx} cy={horizon - arch * 0.7} r={unit * 0.55} fill="url(#glow)" />
      <g opacity="0.5" transform={`translate(${cx} ${horizon - arch * 0.75}) scale(${(unit * 0.5) / 300})`}>
        <Mandala gold="#e9bd62" deep="transparent" />
      </g>
      {Array.from({ length: 34 }, (_, i) => {
        const x = ((i * 0.618) % 1) * w;
        const y = ((i * 0.377) % 1) * horizon * 0.7;
        const r = 2 + (i % 4);
        return (
          <path key={i} transform={`translate(${x} ${y}) scale(${r})`} fill="#ffe7a6" opacity={0.45 + (i % 3) * 0.2}
            d="M0 -1.6 Q0.2 -0.2 1.6 0 Q0.2 0.2 0 1.6 Q-0.2 0.2 -1.6 0 Q-0.2 -0.2 0 -1.6Z" />
        );
      })}
      <path d={`M0 ${horizon - h * 0.07} C${w * 0.2} ${horizon - h * 0.15} ${w * 0.35} ${horizon - h * 0.01} ${w * 0.55} ${horizon - h * 0.03} S${w * 0.88} ${horizon - h * 0.14} ${w} ${horizon - h * 0.09} V${horizon + 20} H0Z`} fill="#6e1424" opacity="0.75" />
      <path d={`M0 ${horizon - h * 0.025} C${w * 0.18} ${horizon - h * 0.07} ${w * 0.4} ${horizon + h * 0.01} ${w * 0.6} ${horizon - h * 0.005} S${w * 0.85} ${horizon - h * 0.065} ${w} ${horizon - h * 0.03} V${horizon + 20} H0Z`} fill="#501019" />
      <rect y={horizon} width={w} height={h - horizon} fill="url(#lawn)" />
      <path d={`M${cx - arch * 0.42} ${horizon} C${cx - arch * 0.7} ${horizon + (h - horizon) * 0.35} ${cx - w * 0.4} ${h * 0.82} ${cx - Math.max(w * 0.46, unit * 0.4)} ${h} H${cx + Math.max(w * 0.46, unit * 0.4)} C${cx + w * 0.4} ${h * 0.82} ${cx + arch * 0.7} ${horizon + (h - horizon) * 0.35} ${cx + arch * 0.42} ${horizon}Z`} fill="url(#path)" />
      <path d={`M${cx - arch * 0.62} ${horizon} v${-arch * 0.62} a${arch * 0.62} ${arch * 0.62} 0 0 1 ${arch * 1.24} 0 v${arch * 0.62}`} fill="none" stroke="#f3cd6c" strokeWidth={unit * 0.008} />
      {archRoses.map((a, i) => (
        <Flower key={i} x={a.x} y={a.y} r={unit * (i % 2 ? 0.014 : 0.019)} color={BLOOMS[i % 4]} turn={i * 31} />
      ))}
      {clumps.map(({ key, ...c }) => (
        <g key={key}>
          <ellipse cx={c.x} cy={c.y + c.r * 0.55} rx={c.r * 1.35} ry={c.r * 0.62} fill="#35502f" opacity="0.8" />
          <Flower {...c} />
        </g>
      ))}
    </g>
  );
}

export default memo(Scenery);
