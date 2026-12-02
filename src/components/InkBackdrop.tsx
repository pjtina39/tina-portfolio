// Decorative background for the top of the page. Nothing literal: soft ink-wash
// ridges (Song landscape painting) blurred into the paper, the faint ring of a
// manuscript roundel, wave arcs, and a few scattered jasmine petals.

const petals: [number, number, number, number][] = [
  [1040, 120, 20, 1], [1180, 260, -30, 0.8], [880, 70, 60, 0.7], [1320, 150, 10, 0.9], [760, 210, -50, 0.6],
];

export function InkBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden">
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <defs>
          <linearGradient id="ridge-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3d6b5c" stopOpacity="0.17" />
            <stop offset="1" stopColor="#3d6b5c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ridge-b" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f2426" stopOpacity="0.11" />
            <stop offset="1" stopColor="#1f2426" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.55" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <linearGradient id="fade-x" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.2" stopColor="#000" />
            <stop offset="0.6" stopColor="#fff" />
          </linearGradient>
          <mask id="soft">
            <rect width="1440" height="760" fill="url(#fade)" />
          </mask>
          <mask id="right">
            <rect width="1440" height="760" fill="url(#fade-x)" />
          </mask>
          <filter id="wash" x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="wash-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <g mask="url(#soft)">
          <g mask="url(#right)">
            {/* far ridges, heavily blurred like wet ink on paper */}
            <path filter="url(#wash)" fill="url(#ridge-a)" d="M520,520 C640,420 700,300 790,330 C860,350 880,220 960,180 C1040,140 1080,260 1150,240 C1230,215 1260,120 1340,150 C1400,172 1440,230 1500,260 L1500,760 L520,760 Z" />
            {/* nearer ridge, a little sharper and darker */}
            <path filter="url(#wash-soft)" fill="url(#ridge-b)" d="M700,600 C800,520 860,430 940,450 C1010,468 1040,360 1110,350 C1180,340 1210,430 1280,410 C1340,392 1380,330 1460,360 L1460,760 L700,760 Z" />
            {/* mist band */}
            <ellipse cx="1080" cy="470" rx="420" ry="26" fill="#f3ede1" opacity="0.8" filter="url(#wash)" />
          </g>

          {/* roundel: gold rings of a manuscript medallion, very faint */}
          <g fill="none" transform="translate(1130 250)">
            <circle r="230" stroke="#a8843f" strokeOpacity="0.22" />
            <circle r="222" stroke="#a8843f" strokeOpacity="0.16" strokeWidth="3" strokeDasharray="10 6" />
            <circle r="214" stroke="#3d6b5c" strokeOpacity="0.14" />
          </g>

          {/* Song wave arcs along the bottom edge */}
          <g fill="none" stroke="#3d6b5c" strokeOpacity="0.12" strokeWidth="1.2">
            {[600, 625, 650].map((y, i) => (
              <path key={y} d={`M${-30 + i * 20},${y} ${"q30,-18 60,0 ".repeat(26).trim()}`} />
            ))}
          </g>
        </g>

        {/* a few jasmine petals drifting across */}
        {petals.map(([x, y, a, s]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity="0.55">
            {[0, 72, 144, 216, 288].map((r) => (
              <ellipse key={r} cy="-7" rx="3.6" ry="7" fill="#fffdf6" stroke="#a8843f" strokeOpacity="0.35" strokeWidth="0.6" transform={`rotate(${r})`} />
            ))}
            <circle r="1.8" fill="#a8843f" fillOpacity="0.5" />
          </g>
        ))}
      </svg>
    </div>
  );
}
