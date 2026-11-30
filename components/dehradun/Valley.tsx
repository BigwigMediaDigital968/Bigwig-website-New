/**
 * The view up from Dehradun: snow peaks faint beyond the Mussoorie ridge (Landour's hump on the right), the
 * nearer hills, then a sal treeline with the Clock Tower, fading into valley mist at the bottom. Drawn loosely in
 * a 1440×260 box and cropped (not stretched) at the sides on narrow screens. Each layer rises in once on load
 * (.doon-rise in brand.css, off with reduced motion). Decorative only.
 */

// a treeline of uneven sal crowns, deterministic (no Math.random) so server and client render the same path
function treeline(base: number, seed: number, scale: number) {
  let d = `M0 260 V${base}`;
  let x = 0;
  let i = 0;
  while (x < 1440) {
    const w = Math.round(10 + 16 * Math.abs(Math.sin(i * 2.31 + seed)));
    const h = Math.round((5 + 13 * Math.abs(Math.sin(i * 1.73 + seed * 2))) * scale);
    // the baseline drifts a little so the canopy isn't a ruler-straight fence
    const drift = Math.round(3 * Math.sin(i * 0.4 + seed));
    d += ` q ${w / 2} ${-h * 2 + drift} ${w} ${drift}`;
    d += ` l 0 ${-drift}`;
    x += w;
    i++;
  }
  return `${d} V260 Z`;
}
const TREES_BACK = treeline(206, 1.3, 0.8);
const TREES = treeline(222, 0.2, 1);

export default function Valley({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 260"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className={className}
    >
      <defs>
        <radialGradient id="doon-dawn" cx="0.66" cy="0.42" r="0.5">
          <stop offset="0" stopColor="#f6deb0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#f6deb0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="doon-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe8ea" />
        </linearGradient>
        <linearGradient id="doon-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8efec" stopOpacity="0" />
          <stop offset="0.55" stopColor="#e8efec" stopOpacity="0.85" />
          <stop offset="1" stopColor="#e8efec" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1440" height="260" fill="url(#doon-dawn)" />

      {/* snow peaks, seen beyond the ridge on clear mornings */}
      <path
        className="doon-rise"
        style={{ animationDelay: "0ms" }}
        fill="url(#doon-snow)"
        stroke="#c3d2d6"
        strokeWidth="1.5"
        strokeLinejoin="round"
        d="M700 132 L782 96 L828 108 L898 54 L938 80 L986 40 L1030 72 L1078 60 L1150 98 L1232 120 L1310 132 Z"
      />

      {/* Mussoorie ridge, Landour on the right */}
      <path
        className="doon-rise"
        style={{ animationDelay: "120ms" }}
        fill="#b9cbd0"
        d="M0 168 C 120 150, 220 130, 340 124 S 560 112, 680 106 C 760 102, 820 94, 880 86 C 920 80, 952 84, 990 96 C 1040 110, 1120 112, 1240 120 S 1380 132, 1440 140 V260 H0 Z"
      />

      {/* nearer hills */}
      <path
        className="doon-rise"
        style={{ animationDelay: "240ms" }}
        fill="#7f97a1"
        d="M0 176 C 140 154, 260 150, 380 164 S 600 144, 760 156 S 1000 176, 1140 162 S 1340 146, 1440 160 V260 H0 Z"
      />

      {/* sal forest, two rows, with the Clock Tower rising out of it */}
      <path className="doon-rise" style={{ animationDelay: "300ms" }} fill="#3f6b58" d={TREES_BACK} />
      <g className="doon-rise" style={{ animationDelay: "380ms" }} fill="#1e4a3b">
        <rect x="553" y="166" width="16" height="64" />
        <rect x="550" y="162" width="22" height="6" />
        <path d="M552 162 L561 150 L570 162 Z" />
        <rect x="560" y="143" width="2" height="8" />
        <circle cx="561" cy="178" r="4" fill="#e8efec" fillOpacity="0.85" />
        <path d={TREES} />
      </g>

      {/* valley mist */}
      <rect x="0" y="196" width="1440" height="64" fill="url(#doon-mist)" />
    </svg>
  );
}
