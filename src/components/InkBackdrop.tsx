// Decorative background for the top of the page, kept spare: one soft
// ink-wash ridge fading into the paper, a few Song wave arcs along the bottom,
// and a single English rose above the ridge.

import { Rose } from "@/components/Rose";

export function InkBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden">
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <defs>
          <linearGradient id="ridge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c6454" stopOpacity="0.16" />
            <stop offset="1" stopColor="#2c6454" stopOpacity="0" />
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
          <g fill="none" stroke="#12213f" strokeOpacity="0.1" strokeWidth="1.2">
            {[640, 664].map((y, i) => (
              <path key={y} d={`M${-30 + i * 30},${y} ${"q30,-18 60,0 ".repeat(26).trim()}`} />
            ))}
          </g>
        </g>

        {/* the rose, on a short stem with two leaves */}
        <g transform="translate(1160 270)">
          <path d="M-96,150 Q-52,92 -18,24" stroke="#2c6454" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M-70,116 q40,-4 52,24 q-40,6 -52,-24 Z" fill="#2c6454" />
          <path d="M-54,94 q-38,-14 -38,-48 q36,12 38,48 Z" fill="#2c6454" />
          <Rose x={0} y={0} size={78} rotate={8} />
        </g>
      </svg>
    </div>
  );
}
