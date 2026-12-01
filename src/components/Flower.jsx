// A simple five-petal blossom, shared by the garden, the girl and the card.
export default function Flower({ x = 0, y = 0, r = 10, color = '#f28a1c', center = '#ffd04a', turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.55} rx={r * 0.46} ry={r * 0.6} fill={color} transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.3} fill={center} />
    </g>
  );
}
