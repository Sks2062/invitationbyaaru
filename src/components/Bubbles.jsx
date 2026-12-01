// Soap bubbles that float up the screen without end.
const BUBBLES = Array.from({ length: 16 }, (_, i) => {
  const seconds = 9 + ((i * 5) % 11);
  return {
    left: `${(i * 41 + 3) % 100}%`,
    '--size': `${14 + ((i * 17) % 38)}px`,
    '--sway': `${(i % 2 ? 1 : -1) * (14 + ((i * 7) % 26))}px`,
    '--rise': `${seconds}s`,
    // A negative delay spreads them over the screen from the first moment.
    '--start': `${-((i * 0.618) % 1) * seconds}s`,
  };
});

export default function Bubbles() {
  return (
    <div className="bubbles" aria-hidden="true">
      {BUBBLES.map((style, i) => (
        <span key={i} className="bubble" style={style}>
          <i />
        </span>
      ))}
    </div>
  );
}
