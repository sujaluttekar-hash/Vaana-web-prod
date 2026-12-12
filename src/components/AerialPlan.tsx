/**
 * ILLUSTRATIVE AERIAL PLAN — stands in for the real top-down drone still.
 * Drawn on a 1600×900 (16:9) canvas, the same frame the hotspot % coordinates use.
 * Once media.aerial.plan / media.aerial.descent are supplied, this is not rendered.
 */
import { tents } from "@/data/tents";

const W = 1600, H = 900;

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const CLEAR = [
  // open areas where canopy should not grow: [cx, cy, rx, ry] in px
  [770, 405, 470, 170], // lawn
  [800, 770, 210, 70], // pool deck
  [190, 450, 110, 90], // amphitheatre
  [1400, 460, 120, 90], // restaurant
];
const inClear = (x: number, y: number) =>
  CLEAR.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) ||
  tents.some((t) => Math.hypot(x - (t.hotspot.x / 100) * W, y - (t.hotspot.y / 100) * H) < 70) ||
  y > 830;

const canopy = (() => {
  const r = rng(7);
  const out: { x: number; y: number; s: number; c: string }[] = [];
  const shades = ["#223026", "#263529", "#2a3a2d", "#1e2b21", "#2e3f31", "#1b261d", "#304233"];
  for (let i = 0; i < 2600; i++) {
    const x = r() * W, y = r() * H;
    if (inClear(x, y)) continue;
    out.push({ x, y, s: 7 + r() * 16, c: shades[Math.floor(r() * shades.length)] });
  }
  return out;
})();

export default function AerialPlan() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="lawn" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#56684f" />
          <stop offset="100%" stopColor="#3d4d3c" />
        </radialGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d4f52" stopOpacity="0" />
          <stop offset="45%" stopColor="#4a5f61" />
          <stop offset="100%" stopColor="#5d7372" />
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="2.4" /></filter>
        <radialGradient id="vignette" cx="50%" cy="45%" r="70%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill="#18211a" />
      {/* Lake at the foot of the property */}
      <rect y="790" width={W} height="110" fill="url(#lake)" />
      {/* Lawn */}
      <path d="M360 395 C 380 290, 600 255, 790 262 S 1190 300, 1200 400 S 1010 560, 780 552 S 345 500, 360 395 Z" fill="url(#lawn)" />
      {/* Paths linking the suites */}
      <g fill="none" stroke="#cbbd9f" strokeOpacity="0.35" strokeWidth="2.2" strokeDasharray="1 7" strokeLinecap="round">
        <path d="M288 270 Q560 90 1120 160 T1250 280" />
        <path d="M465 575 Q800 720 1185 560" />
        <path d="M770 555 L800 720" />
        <path d="M300 450 Q330 300 290 270" />
        <path d="M1250 280 Q1350 380 1400 460" />
      </g>
      {/* Canopy */}
      <g filter="url(#soft)">
        {canopy.map((t, i) => <circle key={i} cx={t.x} cy={t.y} r={t.s} fill={t.c} />)}
      </g>
      {/* Pool */}
      <rect x="690" y="745" width="220" height="56" rx="3" fill="#7f9c97" stroke="#d8ccb6" strokeOpacity="0.5" />
      {/* Amphitheatre */}
      <g fill="none" stroke="#b8aa8e" strokeOpacity="0.55" strokeWidth="3">
        {[40, 60, 80].map((r) => <path key={r} d={`M${190 - r} 470 A${r} ${r} 0 0 1 ${190 + r} 470`} />)}
      </g>
      {/* Restaurant */}
      <rect x="1350" y="425" width="100" height="70" fill="#8a7a62" stroke="#d8ccb6" strokeOpacity="0.4" />
      {/* The Perch */}
      <circle cx="1440" cy="140" r="16" fill="none" stroke="#c9a46a" strokeOpacity="0.6" strokeWidth="2" />
      {/* Tent roofs */}
      {tents.map((t) => {
        const x = (t.hotspot.x / 100) * W, y = (t.hotspot.y / 100) * H;
        return (
          <g key={t.id} transform={`translate(${x} ${y}) rotate(${(t.number * 23) % 40 - 20})`}>
            <rect x="-30" y="-22" width="60" height="44" rx="10" fill="#d9cdb6" />
            <path d="M-30 0 H30" stroke="#a8977a" strokeWidth="1.5" />
            <rect x="34" y="-10" width="18" height="18" rx="9" fill="#8fb0a8" opacity="0.85" />
          </g>
        );
      })}
      <rect width={W} height={H} fill="url(#vignette)" />

      {/* Map labels */}
      <g fill="#f4efe6" fillOpacity="0.55" fontFamily="Inter Variable, sans-serif" fontSize="13" letterSpacing="4">
        <text x="800" y="880" textAnchor="middle">PAWNA LAKE</text>
        <text x="800" y="830" textAnchor="middle" fontSize="11">INFINITY POOL</text>
        <text x="190" y="505" textAnchor="middle" fontSize="11">AMPHITHEATRE</text>
        <text x="1400" y="520" textAnchor="middle" fontSize="11">RESTAURANT</text>
        <text x="1440" y="180" textAnchor="middle" fontSize="11">THE PERCH</text>
        <text x="770" y="410" textAnchor="middle" fontSize="11">THE LAWN</text>
      </g>
    </svg>
  );
}
