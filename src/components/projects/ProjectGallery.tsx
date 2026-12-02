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
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          // The card is one button; the GitHub link sits above it with z-10 so
          // it stays a separate link instead of a link inside a button.
          <article key={p.slug} className="group relative flex h-full flex-col border border-rule bg-jasmine p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-16px_rgba(31,36,38,0.35)]">
            <span aria-hidden className="absolute left-0 top-0 h-full w-[3px] bg-celadon transition-colors group-hover:bg-pop" />
            <span className="self-start bg-celadon-wash px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-celadon-deep">{statusLabel[p.status]}</span>
            <h3 className="mt-4 font-serif text-2xl text-ink">
              <button type="button" onClick={() => setOpenSlug(p.slug)} className="text-left after:absolute after:inset-0">
                {p.title}
              </button>
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{p.intro}</p>
            <p className="mt-5 text-[11px] uppercase tracking-[0.15em] text-celadon-deep">{p.tags.join(" · ")}</p>
            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-ink group-hover:text-celadon-deep">Read the case study →</span>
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
          className="m-auto max-h-[92vh] w-[min(64rem,calc(100vw-2rem))] overflow-y-auto border border-rule bg-paper p-0 text-ink shadow-[0_30px_80px_-30px_rgba(31,36,38,0.6)] backdrop:bg-black/55 backdrop:backdrop-blur-[2px]"
        >
          <div className="h-[3px] bg-pop" />
          <div className="relative px-6 py-10 md:px-12">
            <form method="dialog" className="absolute right-4 top-4">
              <button className="border border-rule bg-jasmine px-3 py-1.5 text-sm text-ink-soft hover:border-celadon-deep hover:text-celadon-deep">Close ✕</button>
            </form>
            <CaseStudy project={open} />
          </div>
        </dialog>
      )}
    </>
  );
}
