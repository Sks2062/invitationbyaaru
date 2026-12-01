import { memo } from 'react';

// Gold mandala artwork, drawn around (0, 0) with a radius of about 300.
const around = (count, children, offset = 0) =>
  Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${(i * 360) / count + offset})`}>{children}</g>
  ));

export function petalPath(r0, r1, half) {
  const mid = r0 + (r1 - r0) * 0.45;
  const tip = r1 - (r1 - r0) * 0.2;
  return `M0 ${-r0} C${half} ${-mid} ${half * 0.7} ${-tip} 0 ${-r1} C${-half * 0.7} ${-tip} ${-half} ${-mid} 0 ${-r0}Z`;
}

function scallopPath(count, radius, depth) {
  const point = (angle, r) => `${(r * Math.sin(angle)).toFixed(2)} ${(-r * Math.cos(angle)).toFixed(2)}`;
  const step = (Math.PI * 2) / count;
  let d = `M${point(0, radius)}`;
  for (let i = 0; i < count; i += 1) {
    d += ` Q${point((i + 0.5) * step, radius + depth * 2)} ${point((i + 1) * step, radius)}`;
  }
  return `${d}Z`;
}

function Mandala({ gold = 'url(#gold)', deep = '#5a0a14' }) {
  const petal = (r0, r1, half, fill = gold, width = 0) => (
    <path d={petalPath(r0, r1, half)} fill={fill} stroke={width ? gold : 'none'} strokeWidth={width} />
  );
  const dot = (r, size) => <circle cy={-r} r={size} fill={gold} />;
  const ring = (r, width, fill = 'none', dash) => (
    <circle r={r} fill={fill} stroke={gold} strokeWidth={width} strokeDasharray={dash} strokeLinecap={dash ? 'round' : undefined} />
  );
  const lace = (count, radius, depth, fill = 'none') => (
    <path d={scallopPath(count, radius, depth)} fill={fill} stroke={gold} strokeWidth="2.5" />
  );

  return (
    <g>
      {lace(48, 278, 12, deep)}
      {around(48, dot(296, 3.6), 3.75)}
      {around(48, dot(272, 3))}
      {ring(264, 2)}
      {ring(254, 6, 'none', '0.1 13')}
      {ring(244, 3)}
      {around(24, <>{petal(180, 242, 28, 'none', 3)}{petal(192, 226, 13)}{dot(176, 4)}</>)}
      {around(24, petal(200, 240, 10), 7.5)}
      {ring(168, 4, deep)}
      {lace(32, 148, 8)}
      {around(32, dot(139, 3.2), 5.625)}
      {ring(128, 2)}
      {around(16, <>{petal(70, 126, 25)}{petal(82, 112, 12, deep)}{dot(96, 3.5)}</>)}
      {around(16, petal(88, 124, 9, 'none', 2), 11.25)}
      {ring(70, 3, deep)}
      {ring(60, 5, 'none', '0.1 11')}
      {around(10, <>{petal(14, 52, 17, 'none', 3)}{petal(20, 42, 7)}</>)}
      {ring(14, 3, deep)}
      <circle r="7" fill={gold} />
    </g>
  );
}

export default memo(Mandala);
