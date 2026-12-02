"use client";

import { useState } from "react";

// Temporary review aid: lets Tina try each colour style and each jasmine
// cursor on the live preview. Remove this component, the unused themes in
// globals.css and the unused cursor images once she has chosen.
const themes = [
  ["", "Navy and red"],
  ["green", "Rolex green and white"],
  ["navy-green", "Navy and green"],
  ["yellow", "Navy and jasmine yellow"],
] as const;

const cursors = [
  ["", "1 · Tea jasmine"],
  ["tea-leaf", "2 · With leaves"],
  ["stem", "3 · On its stem"],
  ["sprig", "4 · Sprig with a bud"],
  ["ink", "5 · Chinese ink"],
  ["ink-colour", "6 · Ink with colour"],
  ["none", "Normal arrow"],
] as const;

function Row({ label, options, attr }: { label: string; options: readonly (readonly [string, string])[]; attr: "theme" | "cursor" }) {
  const [current, setCurrent] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-2 w-28 font-medium text-ink">{label}</span>
      {options.map(([id, name]) => (
        <button
          key={id}
          type="button"
          aria-pressed={current === id}
          onClick={() => {
            if (id) document.documentElement.dataset[attr] = id;
            else delete document.documentElement.dataset[attr];
            setCurrent(id);
          }}
          className={`border px-3 py-1 ${current === id ? "border-ink bg-ink text-white" : "border-rule hover:border-ink"}`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export function ReviewPicker() {
  return (
    <div className="mt-8 space-y-3 border border-dashed border-ink/40 bg-jasmine px-4 py-4 text-sm text-ink-soft">
      <Row label="Colour style:" options={themes} attr="theme" />
      <Row label="Cursor:" options={cursors} attr="cursor" />
    </div>
  );
}
