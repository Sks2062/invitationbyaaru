import Flower from './Flower.jsx';

// Marigolds and blossoms that drift down the screen without end.
const COLORS = [
  ['#f28a1c', '#ffd04a'],
  ['#ffc22e', '#d9650f'],
  ['#d92a35', '#ffd04a'],
  ['#fbe3a6', '#e0912a'],
];

const FLOWERS = Array.from({ length: 16 }, (_, i) => {
  const seconds = 8 + ((i * 7) % 9);
  const inset = (i * 5) % 12; // how far in from the side, over the card screen
  return {
    colors: COLORS[i % COLORS.length],
    style: {
      '--x': `${(i * 53 + 7) % 96}%`,
      // Beside the card, flowers keep to the edges so the words stay clear.
      '--edge': i % 2 ? `${inset}%` : `calc(${100 - inset}% - var(--size))`,
      '--size': `${15 + ((i * 11) % 20)}px`,
      '--drift': `${(i % 2 ? 1 : -1) * (10 + ((i * 5) % 22))}px`,
      '--turn': `${i % 3 ? 360 : -360}deg`,
      '--time': `${seconds}s`,
      // A negative delay spreads them over the screen from the first moment.
      '--start': `${-((i * 0.382) % 1) * seconds}s`,
    },
  };
});

export default function FallingFlowers() {
  return (
    <div className="falling" aria-hidden="true">
      {FLOWERS.map(({ colors: [color, center], style }, i) => (
        <span key={i} className="bloom" style={style}>
          <svg viewBox="-12 -12 24 24">
            <Flower r={11} color={color} center={center} />
          </svg>
        </span>
      ))}
    </div>
  );
}
