import type { Metadata } from "next";
import Link from "next/link";
import { getProjects, statusLabel } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects · Tina" };

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <div className="space-y-12">
      <section>
        <p className="text-xs uppercase tracking-[0.25em] text-[#8a5a24]">Projects</p>
        <h1 className="mt-3 font-serif text-5xl tracking-tight text-[#1b2a4a]">What I&apos;m building</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Personal projects, each with a case study and a record of how it changed from version to version.
        </p>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          // The card is not one big link: the GitHub link inside it would be a link inside
          // a link (invalid HTML). Instead the title link is stretched over the card with
          // `after:absolute after:inset-0`, and the GitHub link sits above it with `z-10`.
          <article
            key={p.slug}
            className="relative flex h-full flex-col rounded-2xl border border-[#e6e1d6] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-12px_rgba(27,42,74,0.25)]"
          >
            <span className="self-start rounded-full bg-[#f6efe4] px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-[#8a5a24]">
              {statusLabel[p.status]}
            </span>
            <h2 className="mt-4 font-serif text-2xl text-[#1b2a4a]">
              <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">
                {p.title}
              </Link>
            </h2>
            <p className="mt-3 flex-1 leading-relaxed text-slate-600">{p.intro}</p>
            <p className="mt-5 text-[11px] uppercase tracking-[0.15em] text-[#8a5a24]">{p.tags.join(" · ")}</p>
            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-[#1b2a4a]">Read more →</span>
              {p.github && (
                <a href={p.github} className="relative z-10 text-slate-500 hover:text-[#1b2a4a]">
                  GitHub ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
