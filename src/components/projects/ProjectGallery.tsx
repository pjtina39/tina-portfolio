"use client";

import { useState } from "react";
import type { PortfolioProject } from "@/lib/types";
import { statusLabel } from "@/lib/projects";
import { CaseStudy } from "@/components/projects/CaseStudy";

/** Opens the native <dialog> as a modal when it mounts (ref callback, no effect). */
function openModal(el: HTMLDialogElement | null) {
  if (el && !el.open) el.showModal();
}

/**
 * Project cards. Clicking one opens its case study and version history in a
 * reader on the same page; Esc, the close button or a click outside closes it.
 */
export function ProjectGallery({ projects }: { projects: PortfolioProject[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const open = projects.find((p) => p.slug === openSlug);

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          // The card is one button; the GitHub link sits above it with z-10 so
          // it stays a separate link instead of a link inside a button.
          <article key={p.slug} className="group relative flex h-full flex-col border border-ink bg-jasmine p-7 shadow-[6px_6px_0_var(--color-navy)] transition duration-200 hover:-translate-y-1 hover:shadow-[10px_10px_0_var(--color-celadon)]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-celadon-deep">{String(i + 1).padStart(2, "0")}</span>
              <span className="border border-ink bg-bluewhite px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-navy">{statusLabel[p.status]}</span>
            </div>
            <h3 className="mt-5 font-serif text-2xl leading-snug text-ink">
              <button type="button" onClick={() => setOpenSlug(p.slug)} className="text-left after:absolute after:inset-0">
                {p.title}
              </button>
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{p.intro}</p>
            <p className="mt-5 text-[11px] uppercase tracking-[0.15em] text-celadon-deep">{p.tags.join(" · ")}</p>
            <div className="mt-5 flex items-center justify-between border-t border-rule pt-4 text-sm">
              <span className="font-medium text-ink"><span className="border-b-2 border-pop pb-0.5">Read the case study</span> →</span>
              {p.github && (
                <a href={p.github} className="relative z-10 text-ink-faint hover:text-celadon-deep">
                  GitHub ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {open && (
        <dialog
          ref={openModal}
          onClose={() => setOpenSlug(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
          aria-label={`${open.title} case study`}
          className="m-auto max-h-[92vh] w-[min(64rem,calc(100vw-2rem))] overflow-y-auto border-2 border-ink bg-paper p-0 text-ink shadow-[10px_10px_0_var(--color-celadon)] backdrop:bg-navy/70 backdrop:backdrop-blur-[2px]"
        >
          <div className="h-[6px] bg-navy" />
          <div className="relative px-6 py-10 md:px-12">
            <form method="dialog" className="absolute right-4 top-4">
              <button className="border border-ink bg-jasmine px-3 py-1.5 text-sm font-medium text-ink hover:bg-pop">Close ✕</button>
            </form>
            <CaseStudy project={open} />
          </div>
        </dialog>
      )}
    </>
  );
}
