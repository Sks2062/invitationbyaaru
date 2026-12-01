import Flower from './Flower.jsx';

/*
 * An original flower girl, posed from a single number: `t`, in seconds.
 * Her feet stand on y = 0 and she is about 300 units tall.
 * Legs are posed in depth (z points at the viewer) so she runs forward, not sideways.
 */
const SKIN = '#f6cdb4';
const SKIN_SHADE = '#e9b49b';
const HAIR = '#7a4a3c';
const DRESS = '#c81f33';
const DRESS_SHADE = '#8f0f22';
const GOLD = '#f0bf4e';
const ROSE = '#b3162b';
const INK = '#4e302f';

export const CADENCE = 1.55; // strides per second

// Where the envelope ends up when she holds it out, in her own units.
export const ENVELOPE_SPOT = { x: -8, y: -128 };

const mix = (a, b, k) => a + (b - a) * k;
const mixPoint = (a, b, k) => ({ x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) });

function poseLeg(side, p) {
  const swing = 0.72 * Math.sin(p);
  const bend = 0.18 + 1.35 * Math.max(0, Math.cos(p)) ** 2;
  const hip = { x: side * 17, y: -108, z: 0 };
  const joint = (from, angle, length, x) => ({
    x,
    y: from.y + Math.cos(angle) * length,
    z: from.z + Math.sin(angle) * length,
  });
  const knee = joint(hip, swing, 52, side * 18);
  const ankle = joint(knee, swing - bend, 49, side * 17);
  // Seen from slightly above: nearer points sit lower and look a little larger.
  const project = (j) => ({ x: j.x, y: j.y + j.z * 0.16, s: 1 + j.z / 230 });
  return { hip: project(hip), knee: project(knee), ankle: project(ankle), z: ankle.z };
}

function Leg({ leg }) {
  const { hip, knee, ankle } = leg;
  const sockTop = {
    x: knee.x + (ankle.x - knee.x) * 0.68,
    y: knee.y + (ankle.y - knee.y) * 0.68,
  };
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${hip.x} ${hip.y} L${knee.x} ${knee.y}`} stroke={SKIN} strokeWidth={19 * knee.s} />
      <path d={`M${knee.x} ${knee.y} L${ankle.x} ${ankle.y}`} stroke={SKIN} strokeWidth={15 * knee.s} />
      <path d={`M${sockTop.x} ${sockTop.y} L${ankle.x} ${ankle.y}`} stroke="#fffaf3" strokeWidth={15.5 * ankle.s} />
      <g transform={`translate(${ankle.x} ${ankle.y + 4}) scale(${ankle.s})`}>
        <ellipse rx="13" ry="9.5" fill={ROSE} />
        <path d="M-9 -4 Q0 -10 9 -4" stroke="#fffaf3" strokeWidth="3" />
        <circle cx="0" cy="-6.5" r="2.2" fill={GOLD} />
      </g>
    </g>
  );
}

function Arm({ shoulder, elbow, hand }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${shoulder.x} ${shoulder.y} Q${elbow.x} ${elbow.y} ${hand.x} ${hand.y}`} stroke={SKIN} strokeWidth="14" />
      <circle cx={hand.x} cy={hand.y} r="9.5" fill={SKIN} />
      <ellipse cx={shoulder.x} cy={shoulder.y + 1} rx="17" ry="14" fill={DRESS} />
    </g>
  );
}

function Pigtail({ side, angle }) {
  return (
    <g transform={`translate(${side * 47} -232) rotate(${-side * angle})`}>
      <path
        d={`M0 -6 C${side * 34} -4 ${side * 44} 30 ${side * 24} 58 C${side * 22} 40 ${side * 6} 44 ${side * 4} 54 C${side * -8} 32 ${side * -8} 10 0 -6Z`}
        fill={HAIR}
      />
      <g transform={`translate(${side * 4} 0)`} fill={ROSE}>
        <path d="M0 0 C-18 -16 -22 8 0 0Z" />
        <path d="M0 0 C18 -16 22 8 0 0Z" />
        <path d="M-2 2 L-9 20 L-2 15Z M2 2 L10 19 L3 15Z" />
        <circle r="4.5" fill={GOLD} />
      </g>
    </g>
  );
}

function Envelope({ x, y, turn, size }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <rect x="-30" y="-20" width="60" height="40" rx="4" fill="#fffaf1" stroke={GOLD} strokeWidth="2" />
      <path d="M-28 18 L-6 0 M28 18 L6 0" fill="none" stroke="#e6cfa4" strokeWidth="1.6" />
      <path d="M-29 -18 L0 6 L29 -18" fill="#fdeee6" stroke={GOLD} strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 13 C-13 4 -9 -6 0 0 C9 -6 13 4 0 13Z" fill={ROSE} />
    </g>
  );
}

// `present` goes from 0 (waving the envelope) to 1 (holding it out to the guest).
export default function Girl({ t, present = 0 }) {
  const p = t * Math.PI * 2 * CADENCE;
  const bounce = Math.abs(Math.sin(p));
  const legs = [poseLeg(-1, p), poseLeg(1, p + Math.PI)].sort((a, b) => a.z - b.z);
  const sway = Math.sin(p - 0.7);
  const flare = Math.sin(p * 2 - 1.2);
  const lift = -17 * bounce + 3;

  // Left arm waves the invitation; right arm swings a basket of petals.
  const wave = Math.sin(p * 1.0 + 0.4);
  const envelope = {
    ...mixPoint({ x: -96 - 6 * wave, y: -212 - 20 * wave }, ENVELOPE_SPOT, present),
    turn: mix(-22 + 12 * wave, -4 + 3 * Math.sin(p), present),
    size: mix(0.85, 1.45, present),
  };
  const grip = { x: envelope.x + mix(6, -34, present), y: envelope.y + mix(16, 14, present) };
  const leftArm = {
    shoulder: { x: -30, y: -164 },
    elbow: mixPoint({ x: -78, y: -150 - 10 * wave }, { x: -70, y: -118 }, present),
    hand: grip,
  };
  const blink = (t + 0.4) % 1.7 < 0.12;
  const joyful = present > 0.75;
  const squash = 0.045 * (1 - bounce) ** 3;
  const rightArm = {
    shoulder: { x: 30, y: -164 },
    elbow: { x: 68, y: -138 + 6 * wave },
    hand: { x: 78 + 5 * wave, y: -118 + 14 * wave },
  };

  const hem = (x, y) => `${x + sway * 7} ${y - flare * 3}`;

  return (
    <g>
      <ellipse cx="0" cy="6" rx={66 - 12 * bounce} ry={13 - 3 * bounce} fill="#8a6a55" opacity={0.24 - 0.08 * bounce} />
      <g transform={`translate(${Math.sin(p) * 4} ${lift}) scale(${1 + squash} ${1 - squash})`}>
        {/* hair behind the shoulders */}
        <g transform={`rotate(${Math.sin(p) * 3.5} 0 -180)`}>
          <ellipse cx="0" cy="-226" rx="57" ry="55" fill={HAIR} />
          <Pigtail side={-1} angle={14 + 17 * Math.sin(p * 2 - 0.9)} />
          <Pigtail side={1} angle={14 + 17 * Math.sin(p * 2 - 1.3)} />
        </g>

        {legs.map((leg) => (
          <Leg key={leg.hip.x} leg={leg} />
        ))}

        {/* dress */}
        <path
          d={`M-28 -176 C-30 -150 -27 -140 -25 -132
              C-40 -116 -58 -92 ${hem(-68, -76 - flare * 4)}
              Q${hem(-51, -60)} ${hem(-34, -73)}
              Q${hem(-17, -56)} ${hem(0, -70)}
              Q${hem(17, -56)} ${hem(34, -73)}
              Q${hem(51, -60)} ${hem(68, -76 + flare * 4)}
              C58 -92 40 -116 25 -132 C27 -140 30 -150 28 -176 Q0 -188 -28 -176Z`}
          fill={DRESS}
        />
        <path d={`M-12 -128 Q-22 -100 ${hem(-34, -73)} Q${hem(-24, -70)} ${hem(-17, -67)} Q-10 -100 -6 -128Z`} fill={DRESS_SHADE} opacity="0.55" />
        <path d={`M12 -128 Q22 -100 ${hem(34, -73)} Q${hem(26, -70)} ${hem(19, -66)} Q12 -100 5 -128Z`} fill={DRESS_SHADE} opacity="0.55" />
        {[[-40, -88], [-14, -96], [22, -87], [45, -91], [3, -78]].map(([x, y]) => (
          <circle key={x} cx={x + sway * 5} cy={y} r="2.6" fill="#f6d57e" />
        ))}
        <path d="M-26 -136 Q0 -127 26 -136 L25 -127 Q0 -118 -25 -127Z" fill={GOLD} />
        <Flower x={0} y={-127} r={9} color="#fff1cc" center={ROSE} />

        <Arm {...leftArm} />
        <Arm {...rightArm} />

        {/* flower basket */}
        <g transform={`translate(${rightArm.hand.x} ${rightArm.hand.y}) rotate(${-12 * Math.sin(p - 0.9)})`}>
          <path d="M-22 28 C-22 -9 22 -9 22 28" fill="none" stroke="#b98a45" strokeWidth="5" />
          <Flower x={-15} y={24} r={11} color="#f28a1c" center="#ffd04a" />
          <Flower x={2} y={19} r={12} color="#ffc22e" center="#d9650f" />
          <Flower x={17} y={25} r={10} color={ROSE} />
          <path d="M-29 27 L29 27 L21 55 Q0 62 -21 55Z" fill="#d9ad66" />
          <path d="M-26 37 Q0 43 26 37 M-23 47 Q0 53 23 47" fill="none" stroke="#b98a45" strokeWidth="3" />
        </g>
        <circle cx={rightArm.hand.x} cy={rightArm.hand.y} r="8" fill={SKIN} />

        {/* neck and collar */}
        <path d="M-10 -190 h20 v17 q-10 8 -20 0Z" fill={SKIN_SHADE} />
        <path d="M0 -172 C-8 -184 -28 -184 -29 -173 C-22 -164 -8 -164 0 -172 C8 -164 22 -164 29 -173 C28 -184 8 -184 0 -172Z" fill="#f6d57e" />

        {/* head */}
        <g transform={`rotate(${Math.sin(p) * 3.5} 0 -180)`}>
          <circle cx="-48" cy="-222" r="10" fill={SKIN} />
          <circle cx="48" cy="-222" r="10" fill={SKIN} />
          <path d="M-49 -234 C-49 -200 -26 -180 0 -180 C26 -180 49 -200 49 -234 C49 -262 28 -280 0 -280 C-28 -280 -49 -262 -49 -234Z" fill={SKIN} />
          {/* fringe */}
          <path d="M-52 -224 C-60 -268 -32 -290 2 -289 C40 -288 61 -262 52 -224 C47 -236 42 -246 37 -251 C28 -240 12 -240 6 -253 C-4 -240 -22 -238 -30 -250 C-40 -243 -47 -235 -52 -224Z" fill={HAIR} />
          <path d="M-27 -274 Q-8 -283 13 -279" fill="none" stroke="#a26b55" strokeWidth="4" strokeLinecap="round" />
          {/* face */}
          <path d="M-30 -234 q9 -7 18 -2 M12 -236 q9 -5 18 2" fill="none" stroke={HAIR} strokeWidth="2.6" strokeLinecap="round" />
          {[-20, 20].map((x) =>
            joyful || blink ? (
              <path key={x} d={joyful ? `M${x - 8} -216 Q${x} -229 ${x + 8} -216` : `M${x - 8} -220 Q${x} -214 ${x + 8} -220`}
                fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
            ) : (
              <g key={x}>
                <ellipse cx={x} cy="-219" rx="7" ry="9" fill={INK} />
                <circle cx={x + 2.5} cy="-223" r="3" fill="#fff" />
                <circle cx={x - 2.5} cy="-215" r="1.4" fill="#fff" />
              </g>
            ),
          )}
          <ellipse cx="-32" cy="-204" rx="10" ry="6" fill="#ef8f93" opacity="0.5" />
          <ellipse cx="32" cy="-204" rx="10" ry="6" fill="#ef8f93" opacity="0.5" />
          <path d="M-2 -208 q2 3 5 0" fill="none" stroke={SKIN_SHADE} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-14 -200 Q0 -197 14 -200 C12 -182 -12 -182 -14 -200Z" fill="#9c3f4c" />
          <path d="M-8 -189 Q0 -194 8 -189 Q0 -184 -8 -189Z" fill="#ec8b92" />
          {/* flower crown */}
          <path d="M-47 -253 Q0 -291 47 -253" fill="none" stroke="#8fa585" strokeWidth="5" strokeLinecap="round" />
          <Flower x={-43} y={-257} r={10} color="#fff6ea" />
          <Flower x={-24} y={-269} r={13} color="#f28a1c" center="#ffd04a" turn={20} />
          <Flower x={1} y={-275} r={11} color="#fff6ea" turn={40} />
          <Flower x={25} y={-269} r={13} color="#ffc22e" center="#d9650f" />
          <Flower x={43} y={-256} r={9} color="#f28a1c" center="#ffd04a" />
        </g>

        <Envelope {...envelope} />
        <circle cx={grip.x} cy={grip.y} r="8.5" fill={SKIN} />
      </g>
    </g>
  );
}
