"use client";

import { useState } from "react";

type Step = { year: string; title: string; text: string };

/**
 * Clickable timeline set as a ruled ledger: one cell per year. The active
 * cell fills with navy and its year turns pale yellow. Defaults to the current role.
 */
export function Journey({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(Math.max(0, steps.length - 2));
  const s = steps[active];
  return (
    <div className="border border-ink bg-jasmine">
      <div className="overflow-x-auto">
        <ol className="grid min-w-[680px]" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((st, i) => (
            <li key={st.year} className={i > 0 ? "border-l border-ink" : ""}>
              <button
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-pressed={i === active}
                className={`flex h-full w-full flex-col items-start px-4 py-4 text-left transition-colors duration-200 ${
                  i === active ? "bg-navy" : i < active ? "bg-celadon-wash hover:bg-moon" : "hover:bg-paper"
                }`}
              >
                <span className={`font-serif text-2xl ${i === active ? "text-pop" : "text-ink"}`}>{st.year}</span>
                <span className={`mt-1 min-h-[2rem] text-xs leading-snug ${i === active ? "text-moon" : "text-ink-faint"}`}>{st.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div key={active} className="border-t border-ink px-6 py-7 [animation:fade-up_.4s_ease_both] md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-celadon-deep">{s.year}</p>
        {s.title && <h4 className="mt-2 font-serif text-2xl text-ink md:text-3xl">{s.title}</h4>}
        {s.text && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{s.text}</p>}
      </div>
    </div>
  );
}
