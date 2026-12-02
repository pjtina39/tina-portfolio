"use client";

import { useState } from "react";

// Temporary review aid: lets Tina try each jasmine cursor on the live preview.
// Remove this component (and the unused cursor images) once one is chosen.
const options = [
  ["a", "A · Classic"],
  ["b", "B · Star"],
  ["c", "C · Sambac"],
  ["d", "D · On its stem"],
  ["none", "Normal arrow"],
] as const;

export function CursorPicker() {
  const [current, setCurrent] = useState("a");
  return (
    <div className="mt-8 flex flex-wrap items-center gap-2 border border-dashed border-ink/40 bg-jasmine px-4 py-3 text-sm text-ink-soft">
      <span className="mr-2 font-medium text-ink">Try a jasmine cursor:</span>
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={current === id}
          onClick={() => {
            document.documentElement.dataset.cursor = id;
            setCurrent(id);
          }}
          className={`border px-3 py-1 ${current === id ? "border-ink bg-ink text-white" : "border-rule hover:border-ink"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
