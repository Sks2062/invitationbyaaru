import Mandala, { petalPath } from './Mandala.jsx';
import { wedding } from '../config.js';

// Text positions for each screen shape. Phones get a taller card with larger text.
const LAYOUTS = {
  tall: {
    w: 1000, h: 1400, nameSize: 138,
    heading: 388, hosts: 456, message: 504, names: [662, 802],
    divider: 872, date: 948, english: 998, venue: 1075, city: 1120,
    mandalas: [{ x: 500, y: 0, scale: 1 }, { x: 500, y: 1400, scale: 0.82 }],
  },
  phone: {
    w: 1000, h: 1750, nameSize: 165,
    heading: 440, hosts: 540, message: 602, names: [800, 968],
    divider: 1056, date: 1166, english: 1236, venue: 1346, city: 1414,
    mandalas: [{ x: 500, y: 0, scale: 1 }, { x: 500, y: 1750, scale: 0.85 }],
  },
  wide: {
    w: 1500, h: 880, nameSize: 100,
    heading: 148, hosts: 220, message: 268, names: [420],
    divider: 490, date: 578, english: 628, venue: 712, city: 758,
    mandalas: [{ x: 0, y: 440, scale: 0.9 }, { x: 1500, y: 440, scale: 0.9 }],
  },
};

function Corner() {
  const leaves = [[135, 104, 13], [112, 80, 10], [158, 80, 10], [93, 112, 7], [177, 112, 7]];
  const dots = [[137, 22, 4], [153, 21, 3], [22, 137, 4], [21, 153, 3], [86, 86, 4.5], [97, 97, 3]];
  return (
    <g fill="url(#gold)">
      {leaves.map(([angle, length, width]) => (
        <path key={angle} transform={`rotate(${angle})`} d={petalPath(30, length, width)} />
      ))}
      <path d="M44 8 C110 8 128 28 120 44 C112 58 94 48 102 37 M8 44 C8 110 28 128 44 120 C58 112 48 94 37 102"
        fill="none" stroke="url(#gold)" strokeWidth="3" strokeLinecap="round" />
      {dots.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
      <circle cx="14" cy="14" r="15" />
    </g>
  );
}

function framePath(w, h, i, r) {
  return `M${i + r} ${i} H${w - i - r} A${r} ${r} 0 0 0 ${w - i} ${i + r} V${h - i - r}
    A${r} ${r} 0 0 0 ${w - i - r} ${h - i} H${i + r} A${r} ${r} 0 0 0 ${i} ${h - i - r}
    V${i + r} A${r} ${r} 0 0 0 ${i + r} ${i}Z`;
}

export default function CardArt({ layout }) {
  const L = LAYOUTS[layout];
  const names = L.names.length === 1 ? [wedding.name] : wedding.name.split(' ');
  const line = (y, text, className, delay) => (
    <text x={L.w / 2} y={y} textAnchor="middle" className={`art-line ${className}`} style={{ animationDelay: `${delay}s` }}>
      {text}
    </text>
  );
  const label = [wedding.blessing, wedding.hosts, wedding.message, wedding.name, wedding.date,
    wedding.englishDate, wedding.time, wedding.venue, wedding.city, wedding.closing].filter(Boolean).join(', ');

  return (
    <svg className={`art art--${layout}`} viewBox={`0 0 ${L.w} ${L.h}`} role="img" aria-label={label}>
      <defs>
        <linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="-300" y1="-300" x2="700" y2="900" spreadMethod="reflect">
          <stop offset="0" stopColor="#fbe9b4" />
          <stop offset="0.35" stopColor="#d9ac52" />
          <stop offset="0.6" stopColor="#f6dc92" />
          <stop offset="1" stopColor="#c18f38" />
        </linearGradient>
        <radialGradient id="velvet" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0" stopColor="#8a1724" />
          <stop offset="0.6" stopColor="#690d19" />
          <stop offset="1" stopColor="#43060f" />
        </radialGradient>
      </defs>
      <rect width={L.w} height={L.h} fill="url(#velvet)" />
      <g opacity="0.07" transform={`translate(${L.w / 2} ${L.h / 2}) scale(2.1)`}>
        <Mandala />
      </g>
      <g className="art-frame" fill="none" stroke="url(#gold)">
        <path d={framePath(L.w, L.h, 28, 44)} strokeWidth="5" />
        <path d={framePath(L.w, L.h, 44, 40)} strokeWidth="1.8" />
      </g>
      <g className="art-corners">
        {[[62, 62, 1, 1], [L.w - 62, 62, -1, 1], [62, L.h - 62, 1, -1], [L.w - 62, L.h - 62, -1, -1]].map(([x, y, sx, sy]) => (
          <g key={`${sx}${sy}`} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
            <Corner />
          </g>
        ))}
      </g>
      {L.mandalas.map((m, i) => (
        <g key={i} transform={`translate(${m.x} ${m.y}) scale(${m.scale})`}>
          <g className={`art-mandala art-mandala--${i}`}>
            <Mandala />
          </g>
        </g>
      ))}

      {line(L.heading, wedding.blessing, 'art-blessing', 0.9)}
      {line(L.hosts, wedding.hosts, 'art-intro', 1.15)}
      {line(L.message, wedding.message, 'art-intro', 1.3)}
      {names.map((name, i) => (
        <text key={name} x={L.w / 2} y={L.names[i]} textAnchor="middle" className="art-name"
          fontSize={L.nameSize} style={{ animationDelay: `${1.6 + i * 0.6}s` }}>
          {name}
        </text>
      ))}
      <g transform={`translate(${L.w / 2} ${L.divider})`}>
        <g className="art-line" style={{ animationDelay: '2.7s' }}>
          <path d="M-235 0 H-62 M62 0 H235" stroke="url(#gold)" strokeWidth="2.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path key={a} transform={`rotate(${a}) scale(0.8)`} d={petalPath(6, 36, 12)} fill="url(#gold)" />
          ))}
          <circle r="7" fill="#5a0a14" />
          <circle r="3.5" fill="url(#gold)" />
          <circle cx="-47" r="5" fill="url(#gold)" />
          <circle cx="47" r="5" fill="url(#gold)" />
        </g>
      </g>
      {line(L.date, wedding.date, 'art-strong', 2.9)}
      {line(L.english, [wedding.englishDate, wedding.time].filter(Boolean).join(', '), 'art-small', 3.0)}
      {line(L.venue, wedding.venue, 'art-strong', 3.2)}
      {line(L.city, wedding.city, 'art-small', 3.3)}
      {wedding.closing && line(L.city + 52, wedding.closing, 'art-intro', 3.5)}
    </svg>
  );
}
