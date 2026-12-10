import { forwardRef } from "react";

/*
 * The hero's container yard, drawn in SVG (viewBox 1600 x 560, ground at y = 540).
 * Hero.jsx animates it on scroll: the gantry lowers its spreader, lifts the
 * GS container off the stack, carries it over the trailer, sets it down and
 * the truck drives off. Everything that moves has a ref; nothing animates here.
 */

export const GROUND = 540;
export const BOX = { w: 356, h: 80 };           // the 40 ft container that gets moved
export const STACK_X = 150;                     // left edge of the stack
export const DECK_Y = 462;                      // top of the trailer deck
export const TRAILER_BOX_X = 852;               // container's left edge once on the trailer

function Wheel({ cx, cy = 516, r = 24, className = "" }) {
  return (
    <g className={`wheel ${className}`} data-cx={cx} data-cy={cy}>
      <circle cx={cx} cy={cy} r={r} fill="#10151f" />
      <circle cx={cx} cy={cy} r={r * 0.46} fill="#8a939c" />
      <rect x={cx - 1.5} y={cy - r * 0.46} width="3" height={r * 0.92} fill="#10151f" />
      <rect x={cx - r * 0.46} y={cy - 1.5} width={r * 0.92} height="3" fill="#10151f" />
      <circle cx={cx} cy={cy} r={r * 0.14} fill="#10151f" />
    </g>
  );
}

function Container({ x, y, w, h, color, label, big }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} />
      <rect x={x} y={y} width={w} height={h} fill="url(#corrugation)" />
      <rect x={x} y={y} width={w} height="6" fill="rgba(0,0,0,.22)" />
      <rect x={x} y={y + h - 6} width={w} height="6" fill="rgba(0,0,0,.28)" />
      {[x, x + w - 12].map((cx) => (
        <g key={cx}>
          <rect x={cx} y={y} width="12" height="10" fill="rgba(0,0,0,.35)" />
          <rect x={cx} y={y + h - 10} width="12" height="10" fill="rgba(0,0,0,.35)" />
        </g>
      ))}
      {label && (
        <text x={x + 22} y={y + 28} className="yard-label" fill="rgba(255,255,255,.92)">
          {label}
        </text>
      )}
      {big && (
        <text x={x + 22} y={y + h - 20} className="yard-big" fill="#fff">
          {big}
        </text>
      )}
    </g>
  );
}

const Yard = forwardRef(function Yard(_, ref) {
  return (
    <svg
      ref={ref}
      className="yard"
      viewBox="0 0 1600 560"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label="A gantry crane lifts a container labelled Gourav Sharma onto a truck, which drives away"
    >
      <defs>
        <pattern id="corrugation" width="12" height="10" patternUnits="userSpaceOnUse">
          <rect width="5" height="10" fill="rgba(0,0,0,.10)" />
          <rect x="5" width="1.5" height="10" fill="rgba(255,255,255,.08)" />
        </pattern>
        <linearGradient id="steel" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a9aa1" />
          <stop offset="1" stopColor="#17767c" />
        </linearGradient>
      </defs>

      {/* ground */}
      <rect x="0" y={GROUND} width="1600" height="20" fill="#0a1330" />
      <line x1="0" x2="1600" y1={GROUND + 0.5} y2={GROUND + 0.5} stroke="#0a1330" strokeWidth="2" />

      {/* gantry crane: A-frame legs + girder (drawn first, so the truck passes in front) */}
      <g className="crane">
        {[[118, 60, 176], [1338, 1280, 1396]].map(([top, l, r]) => (
          <g key={top}>
            <polygon points={`${top - 10},96 ${top + 10},96 ${r},${GROUND} ${r - 18},${GROUND} ${top},130 ${l + 18},${GROUND} ${l},${GROUND}`} fill="url(#steel)" />
            <rect x={l + 12} y="330" width={r - l - 24} height="10" fill="#17767c" />
            <rect x={l - 8} y={GROUND - 18} width={r - l + 16} height="18" rx="4" fill="#10151f" />
          </g>
        ))}
        <rect x="70" y="64" width="1320" height="34" fill="url(#steel)" />
        <rect x="70" y="64" width="1320" height="6" fill="rgba(255,255,255,.25)" />
        {Array.from({ length: 22 }, (_, i) => (
          <line key={i} x1={100 + i * 60} x2={130 + i * 60} y1="70" y2="96" stroke="rgba(0,0,0,.18)" strokeWidth="3" />
        ))}
        <rect x="86" y="30" width="64" height="34" fill="#10151f" />
        <rect x="96" y="38" width="22" height="14" fill="#9db7d6" />
      </g>

      {/* the stack the container comes from */}
      <Container x={STACK_X} y={GROUND - 80} w={176} h={80} color="#1f3a8a" label="GSRU 102 4" />
      <Container x={STACK_X + 180} y={GROUND - 80} w={176} h={80} color="#1e8c93" label="GSRU 117 0" />
      <Container x={STACK_X + 384} y={GROUND - 80} w={176} h={80} color="#e0901f" label="GSRU 131 8" />

      {/* truck (moves as one group) */}
      <g data-part="truck">
        <rect x="840" y={DECK_Y} width="392" height="16" fill="#10151f" />
        <rect x="860" y={DECK_Y + 16} width="350" height="8" fill="#2b323d" />
        <rect x="1150" y={DECK_Y + 24} width="8" height="40" fill="#2b323d" />
        <rect x="1140" y={DECK_Y + 60} width="28" height="6" fill="#2b323d" />
        <rect x="836" y={DECK_Y + 14} width="10" height="26" fill="#d8432e" />
        <Wheel cx={886} />
        <Wheel cx={940} />
        {/* cab */}
        <rect x="1238" y="500" width="160" height="14" fill="#2b323d" />
        <path d="M1244 504 V402 Q1244 388 1258 388 H1342 L1392 436 V504 Z" fill="#0e1524" />
        <path d="M1304 400 H1338 L1378 440 H1304 Z" fill="#9db7d6" />
        <path d="M1304 400 H1318 L1350 440 H1338 Z" fill="rgba(255,255,255,.35)" />
        <rect x="1256" y="400" width="38" height="70" rx="3" fill="#172033" />
        <rect x="1250" y="470" width="142" height="8" fill="#d8432e" />
        <rect x="1386" y="476" width="14" height="30" rx="2" fill="#2b323d" />
        <rect x="1386" y="452" width="10" height="10" fill="#ffd27a" />
        <rect x="1232" y="340" width="8" height="120" rx="3" fill="#2b323d" />
        <Wheel cx={1278} />
        <Wheel cx={1356} />
      </g>

      {/* spreader + cables + trolley; Hero.jsx moves these */}
      <g data-part="trolley">
        <rect x="-56" y="98" width="112" height="26" fill="#10151f" />
        <rect x="-40" y="104" width="22" height="12" fill="#ffd27a" />
      </g>
      <line data-part="cableL" stroke="#10151f" strokeWidth="3" />
      <line data-part="cableR" stroke="#10151f" strokeWidth="3" />
      <g data-part="spreader">
        <rect x={-BOX.w / 2 - 6} y="0" width={BOX.w + 12} height="14" fill="#2b323d" />
        <rect x={-BOX.w / 2 - 6} y="0" width={BOX.w + 12} height="3" fill="#ffd27a" />
      </g>

      {/* the container that gets moved */}
      <g data-part="box">
        <Container x={0} y={0} w={BOX.w} h={BOX.h} color="#d8432e" label="GSRU 202612 7" big="GOURAV SHARMA" />
      </g>
    </svg>
  );
});

export default Yard;
