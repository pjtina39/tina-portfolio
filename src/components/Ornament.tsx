// Section divider: a small English rose on a navy rule.

import { Rose } from "@/components/Rose";

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-4 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ink/50" />
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0">
        <Rose x={16} y={16} size={11.5} rotate={8} />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-ink/50" />
    </div>
  );
}
