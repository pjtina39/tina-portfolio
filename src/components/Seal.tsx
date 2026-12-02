// A vermilion name seal, the way a Chinese painter signs a scroll.
// The form is 曾 (Zeng) in small seal script, drawn here as strokes. The
// inner strokes of its two boxes are replaced by a T and a Z, so the seal
// reads as the family name and the initials at once.

export function Seal({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <rect x="2" y="2" width="96" height="96" rx="7" fill="#c22a2e" />
      <rect x="8" y="8" width="84" height="84" rx="3.5" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <g fill="none" stroke="#ffffff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
        {/* the two top strokes */}
        <path d="M44,14 C44,22 40,26 25,29" />
        <path d="M56,14 C56,22 60,26 75,29" />
        {/* upper box, holding the T */}
        <rect x="25" y="34" width="50" height="25" rx="9" />
        <path d="M38,41 H62 M50,41 V54" />
        {/* stem and lower box, holding the Z */}
        <path d="M50,59 V65" />
        <rect x="31" y="65" width="38" height="23" rx="3" />
        <path d="M42,71 H58 L42,82 H58" />
      </g>
    </svg>
  );
}
