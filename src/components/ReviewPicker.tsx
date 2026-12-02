"use client";

import { useState } from "react";

// Temporary review aid: lets Tina compare the background options on the live
// preview. Remove this component and the unused themes in globals.css once
// she has chosen.
const themes = [
  ["", "A · Warm stone"],
  ["blue", "B · Stone and Oxford blue"],
  ["jade", "C · Stone and jade"],
  ["night", "D · Night"],
] as const;

export function ReviewPicker() {
  const [current, setCurrent] = useState("");
  return (
    <div className="mt-8 flex flex-wrap items-center gap-2 border border-dashed border-ink/40 bg-jasmine px-4 py-3 text-sm text-ink-soft">
      <span className="mr-2 font-medium text-ink">Background:</span>
      {themes.map(([id, name]) => (
        <button
          key={id}
          type="button"
          aria-pressed={current === id}
          onClick={() => {
            if (id) document.documentElement.dataset.theme = id;
            else delete document.documentElement.dataset.theme;
            setCurrent(id);
          }}
          className={`border px-3 py-1 ${current === id ? "border-btn bg-btn text-btn-text" : "border-rule hover:border-ink"}`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
