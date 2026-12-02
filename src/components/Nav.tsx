"use client";

import { useState } from "react";
import { Seal } from "@/components/Seal";

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "toolkit", label: "Toolkit" },
  { id: "contact", label: "Contact" },
];

/**
 * Sticky top navigation. The links scroll to sections of the one page, and
 * the link for the section in view is highlighted. Clicking the name goes
 * back to the top.
 */
export function Nav() {
  const [active, setActive] = useState("");

  // Tracks the section in view from a ref callback (React 19 runs the
  // returned cleanup on unmount), per the project's no-useEffect lint rule.
  // The current section is the last one whose top has passed a line a third
  // of the way down the window. At the very bottom of the page it is the
  // last section, which is too short to reach that line.
  function watch(el: HTMLElement | null) {
    if (!el) return;
    const update = () => {
      const line = window.innerHeight / 3;
      let current = "";
      for (const l of links) {
        const section = document.getElementById(l.id);
        if (section && section.getBoundingClientRect().top <= line) current = l.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = links[links.length - 1].id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }

  return (
    <header ref={watch} className="sticky top-0 z-20 border-b border-ink bg-ink">
      <nav aria-label="Sections" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        {/* "#top" scrolls to the top of the page without needing a target element. */}
        <a href="#top" className="flex shrink-0 items-center gap-3 font-serif text-xl text-jasmine">
          <Seal size={38} />
          <span className="hidden sm:inline">Tina Zeng</span>
        </a>
        <ul className="flex gap-0.5 text-sm font-medium text-jasmine sm:gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`block border px-2.5 py-1.5 transition-colors sm:px-3 ${
                  active === l.id ? "border-pop bg-pop text-ink" : "border-transparent hover:border-jasmine"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
