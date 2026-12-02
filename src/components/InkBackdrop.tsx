// Decorative background for the top of the page, kept spare. No pictures:
// one soft ink-wash ridge fading into the paper and two Song wave lines.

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
          <filter id="wash" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>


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
