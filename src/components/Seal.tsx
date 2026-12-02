// A cinnabar name seal (#C8371D, a deeper red that suits the dark brown), the way a Chinese painter signs a scroll.
// The form is 曾 (Zeng) in small seal script, drawn here as strokes. The
// inner strokes of its two boxes are replaced by a T and a Z, so the seal
// reads as the family name and the initials at once.
//
// The outline is a perfect square with a straight inner border, drawn clean
// with no stamp texture.

export function Seal({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <rect x="2" y="2" width="96" height="96" fill="var(--color-seal)" />
      <g fill="none" stroke="var(--color-seal-ink)" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="82" height="82" strokeWidth="2" />
        <g strokeWidth="4.6">
          {/* the two top strokes */}
          <path d="M44,15 C44,23 40,27 26,30" />
          <path d="M56,15 C56,23 60,27 74,30" />
          {/* upper box, holding the T */}
          <rect x="26" y="35" width="48" height="24" rx="9" />
          <path d="M38,42 H62 M50,42 V54" />
          {/* stem and lower box, holding the Z */}
          <path d="M50,59 V65" />
          <rect x="32" y="65" width="36" height="22" rx="3" />
          <path d="M42,71 H58 L42,81 H58" />
        </g>
      </g>
    </svg>
  );
}
