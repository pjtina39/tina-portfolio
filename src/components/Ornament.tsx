// Section divider: a small heraldic shield with a cross, on an ink rule.

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-4 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ink/50" />
      <svg viewBox="0 0 24 28" className="h-7 w-6 shrink-0">
        <path d="M2,2 H22 V13 C22,20 17,24.5 12,26.5 C7,24.5 2,20 2,13 Z" fill="var(--color-jasmine)" stroke="var(--color-ink)" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M12,2.7 V25.6 M2.7,11 H21.3" stroke="var(--color-pop)" strokeWidth="3.2" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-ink/50" />
    </div>
  );
}
