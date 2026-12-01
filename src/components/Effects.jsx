// Small moving details. Everything is calculated from the time, so replays look the same.
import { seeded } from './Scenery.jsx';
import { CADENCE } from './Girl.jsx';

const rand = seeded(23);
const SCATTER = Array.from({ length: 40 }, () => [rand(), rand(), rand()]);
const PETAL_COLORS = ['#ff9a1f', '#ffd257', '#e0303c', '#fbe3a6'];

function Petal({ x, y, r, turn, color, opacity }) {
  return (
    <ellipse rx={r} ry={r * 0.58} fill={color} opacity={opacity}
      transform={`translate(${x} ${y}) rotate(${turn})`} />
  );
}

// A little burst of petals each time a foot lands.
export function StepPuffs({ t, pathAt }) {
  const stepLength = 1 / (CADENCE * 2);
  const latest = Math.floor(t / stepLength);
  return [latest, latest - 1].filter((n) => n > 0).flatMap((n) => {
    const age = t - n * stepLength;
    const life = age / 0.62;
    if (life >= 1) return [];
    const { x, y, scale } = pathAt(n * stepLength);
    return Array.from({ length: 8 }, (_, i) => {
      const [a, b, c] = SCATTER[(n * 8 + i) % SCATTER.length];
      const side = i % 2 ? 1 : -1;
      return (
        <Petal key={`${n}-${i}`}
          x={x + side * scale * (22 + a * 110 * life)}
          y={y - scale * (b * 120 * life - 90 * life * life)}
          r={scale * (4 + c * 4)} turn={a * 360 + life * 220} color={PETAL_COLORS[i % 4]} opacity={1 - life} />
      );
    });
  });
}

// Petals tumbling out of her basket as she runs.
export function BasketTrail({ t, pathAt }) {
  const gap = 0.11;
  const latest = Math.floor(t / gap);
  return Array.from({ length: 9 }, (_, i) => latest - i).filter((n) => n > 2).map((n) => {
    const age = t - n * gap;
    const { x, y, scale } = pathAt(n * gap);
    const [a, b, c] = SCATTER[n % SCATTER.length];
    return (
      <Petal key={n}
        x={x + scale * (88 + (30 + a * 90) * age + Math.sin(age * 9 + b * 6) * 10)}
        y={y + scale * (-105 - 70 * b * age + 130 * age * age)}
        r={scale * (5 + c * 4)} turn={a * 360 + age * 300} color={PETAL_COLORS[n % 4]}
        opacity={Math.max(0, 1 - age)} />
    );
  });
}

function Butterfly({ x, y, size, flap, tilt, color }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${size / 20})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side * (0.25 + 0.75 * flap)} 1)`}>
          <path d="M1 -2 C8 -22 27 -18 20 -3 C18 2 8 2 1 1Z" fill={color} />
          <path d="M1 1 C14 2 20 16 9 17 C4 17 1 8 1 1Z" fill={color} opacity="0.85" />
          <circle cx="13" cy="-8" r="3" fill="#fff8ee" />
        </g>
      ))}
      <rect x="-1.5" y="-9" width="3" height="22" rx="1.5" fill="#7a4a3c" />
      <path d="M0 -8 L-6 -17 M0 -8 L6 -17" stroke="#7a4a3c" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}

export function Butterflies({ t, w, h }) {
  const unit = Math.min(w, h);
  return [
    { x: 0.18, y: 0.5, color: '#ffb22e', phase: 0, size: 0.034 },
    { x: 0.82, y: 0.4, color: '#f6d57e', phase: 2.1, size: 0.028 },
    { x: 0.7, y: 0.66, color: '#f4741f', phase: 4.2, size: 0.04 },
  ].map((b) => (
    <Butterfly key={b.phase} color={b.color} size={unit * b.size}
      x={w * b.x + Math.sin(t * 1.3 + b.phase) * w * 0.09}
      y={h * b.y + Math.sin(t * 2.6 + b.phase) * h * 0.035 - t * h * 0.012}
      flap={Math.abs(Math.sin(t * 13 + b.phase))}
      tilt={Math.cos(t * 1.3 + b.phase) * 22} />
  ));
}

// Golden twinkles around the envelope as she holds it out.
export function Sparkles({ t, x, y, spread, strength }) {
  if (strength <= 0) return null;
  return Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2 + t * 0.9;
    const reach = spread * (0.75 + 0.45 * SCATTER[i][0]);
    const size = spread * 0.14 * Math.abs(Math.sin(t * 6 + i * 1.9)) * strength;
    return (
      <path key={i} fill={i % 3 ? '#f2c75c' : '#ffffff'}
        transform={`translate(${x + Math.cos(angle) * reach} ${y + Math.sin(angle) * reach * 0.7}) scale(${size})`}
        d="M0 -1 Q0.16 -0.16 1 0 Q0.16 0.16 0 1 Q-0.16 0.16 -1 0 Q-0.16 -0.16 0 -1Z" />
    );
  });
}
