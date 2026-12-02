// Decorative background for the top of the page, kept spare. No pictures:
// one soft ink-wash ridge and two Song wave lines (China), and the crossed
// lines of the Union flag drawn as faint geometry (Britain). All of it takes
// its colour from the current theme.

export function InkBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden">
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <defs>
          <linearGradient id="ridge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-celadon-deep)" stopOpacity="0.16" />
            <stop offset="1" stopColor="var(--color-celadon-deep)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.5" stopColor="#fff" />
            <stop offset="0.95" stopColor="#000" />
          </linearGradient>
          <mask id="soft">
            <rect width="1440" height="760" fill="url(#fade)" />
          </mask>
          <radialGradient id="flag-fade" cx="62%" cy="42%" r="60%">
            <stop offset="0.25" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>
          <mask id="flag-mask">
            <rect x="860" y="60" width="620" height="330" fill="url(#flag-fade)" />
          </mask>
          <clipPath id="flag-clip">
            <rect x="900" y="90" width="540" height="270" />
          </clipPath>
          <filter id="wash" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        {/* Union flag geometry: the diagonals and the cross, as paired hairlines */}
        <g mask="url(#flag-mask)">
          <g clipPath="url(#flag-clip)" fill="none" stroke="var(--color-ink)" strokeOpacity="0.16" strokeWidth="1.2">
            {[-13, 13].map((o) => (
              <g key={o}>
                <line x1="900" y1={90 + o} x2="1440" y2={360 + o} />
                <line x1="900" y1={360 + o} x2="1440" y2={90 + o} />
              </g>
            ))}
            {[-24, 24].map((o) => (
              <g key={o}>
                <line x1={1170 + o} y1="90" x2={1170 + o} y2="360" />
                <line x1="900" y1={225 + o} x2="1440" y2={225 + o} />
              </g>
            ))}
          </g>
          <g clipPath="url(#flag-clip)" fill="none" stroke="var(--color-pop)" strokeOpacity="0.5" strokeWidth="1.4">
            <line x1="1170" y1="90" x2="1170" y2="360" />
            <line x1="900" y1="225" x2="1440" y2="225" />
          </g>
        </g>

        <g mask="url(#soft)">
          <path filter="url(#wash)" fill="url(#ridge)" d="M760,620 C860,540 930,430 1010,450 C1080,468 1110,330 1190,300 C1270,270 1310,380 1380,360 C1420,348 1450,320 1500,330 L1500,760 L760,760 Z" />
          <g fill="none" stroke="var(--color-ink)" strokeOpacity="0.1" strokeWidth="1.2">
            {[640, 664].map((y, i) => (
              <path key={y} d={`M${-30 + i * 30},${y} ${"q30,-18 60,0 ".repeat(26).trim()}`} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
