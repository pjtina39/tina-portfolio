// A vermilion name seal, the way a Chinese painter signs a scroll.
// The form is 曾 (Zeng) in small seal script, drawn here as strokes. The
// inner strokes of its two boxes are replaced by a T and a Z, so the seal
// reads as the family name and the initials at once.
//
// Two filters make it look pressed from a carved stone, not printed:
// "seal-block" roughens the edge of the red and leaves specks where the ink
// missed the paper; "seal-cut" roughens the carved lines and lets red break
// into them. Both seals on the page share the same filter ids on purpose.

export function Seal({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <defs>
        <filter id="seal-block" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="7" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.2" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="11" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 16 -11.5" result="specks" />
          <feComposite in="rough" in2="specks" operator="out" />
        </filter>
        <filter id="seal-cut" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="1.6" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="3" seed="23" result="wear" />
          <feColorMatrix in="wear" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 14 -9.5" result="gaps" />
          <feComposite in="rough" in2="gaps" operator="out" />
        </filter>
      </defs>
      <rect x="3" y="3" width="94" height="94" rx="6" fill="#c22a2e" filter="url(#seal-block)" />
      <g fill="none" stroke="#fdfcf8" strokeLinecap="round" strokeLinejoin="round" filter="url(#seal-cut)">
        <rect x="9" y="9" width="82" height="82" rx="3" strokeWidth="2" />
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
