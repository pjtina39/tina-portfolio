"use client";

import { useState } from "react";

type Step = { year: string; title: string; text: string };

/**
 * Clickable timeline drawn as a sea route: a dashed celadon line with diamond
 * waypoints. The active waypoint takes the accent colour. Defaults to the current role.
 */
export function Journey({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(Math.max(0, steps.length - 2));
  const s = steps[active];
  return (
    <div>
      <div className="-mx-6 overflow-x-auto px-6 pb-2">
        <ol className="relative grid min-w-[640px] gap-1 pt-3" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          <div aria-hidden className="absolute left-0 right-0 top-[18px] border-t border-dashed border-celadon" />
          <div
            aria-hidden
            className="absolute left-0 top-[18px] h-px bg-celadon-deep transition-all duration-700"
            style={{ width: `${((active + 0.5) / steps.length) * 100}%` }}
          />
          {steps.map((st, i) => (
            <li key={st.year} className="relative">
              <button onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} className="group flex w-full flex-col items-center text-center" aria-pressed={i === active}>
                <span
                  className={`h-3 w-3 rotate-45 border transition-all duration-300 ${
                    i === active
                      ? "scale-150 border-pop bg-pop"
                      : i < active
                        ? "border-celadon-deep bg-celadon-wash"
                        : "border-rule bg-paper group-hover:border-celadon-deep"
                  } ${st.year === "Next" ? "border-dashed" : ""}`}
                />
                <span className={`mt-4 font-serif text-lg transition-colors ${i === active ? "text-celadon-deep" : "text-ink-soft group-hover:text-ink"}`}>{st.year}</span>
                {st.title && <span className="mt-1 text-xs leading-snug text-ink-faint">{st.title}</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div key={active} className="relative mt-10 border border-rule bg-jasmine px-8 py-7 [animation:fade-up_.5s_ease_both]">
        <span aria-hidden className="pointer-events-none absolute inset-[5px] border border-pop/40" />
        <p className="text-xs uppercase tracking-[0.2em] text-celadon-deep">
          {s.year}
        </p>
        {s.title && <h3 className="mt-2 font-serif text-3xl text-ink">{s.title}</h3>}
        {s.text && <p className="mt-3 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft">{s.text}</p>}
      </div>
    </div>
  );
}
