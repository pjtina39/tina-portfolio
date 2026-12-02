// A small vermilion name seal, the way a Chinese painter signs a scroll.
// The letters are an uncial "TZ", the script of early English manuscripts.

export function Seal({ size = 30, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} aria-hidden>
      <rect x="1" y="1" width="38" height="38" rx="3" fill="#a8382b" />
      <rect x="4.5" y="4.5" width="31" height="31" rx="1.5" fill="none" stroke="#f3ede1" strokeWidth="1.1" />
      <text x="20" y="26.5" textAnchor="middle" fontSize="17" fill="#f3ede1" fontFamily="var(--font-uncial-antiqua), serif">
        TZ
      </text>
    </svg>
  );
}
