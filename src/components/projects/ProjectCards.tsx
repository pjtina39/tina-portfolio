import type { PortfolioProject } from "@/lib/types";
import { statusLabel } from "@/lib/projects";

const sections = [
  ["problem", "Problem and context"],
  ["approach", "Technical approach"],
  ["contribution", "My contribution"],
  ["evaluation", "Evaluation and validation"],
  ["outcomes", "Outcomes and impact"],
] as const;

function Label({ children }: { children: React.ReactNode }) {
  return <h5 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-celadon-deep">{children}</h5>;
}

/** How one project changed from version to version: changes, experiments and decisions. */
function VersionHistory({ project }: { project: PortfolioProject }) {
  return (
    <ol className="mt-6 space-y-10 border-l border-celadon pl-6 md:pl-8">
      {project.versions.map((v) => (
        <li key={v.version} className="relative">
          <span aria-hidden className="absolute -left-[30px] top-2 h-3 w-3 border border-ink bg-pop md:-left-[38px]" />
          <p className="text-sm text-ink-faint">
            <span className="font-medium text-celadon-deep">{v.version}</span> · {v.date}
          </p>
          <h4 className="mt-1 font-serif text-xl text-ink">{v.title}</h4>
          <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">{v.summary}</p>

          {v.changes.length > 0 && (
            <>
              <Label>What changed</Label>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink-soft">
                {v.changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}

          {v.experiments.length > 0 && (
            <>
              <Label>Experiments</Label>
              <div className="mt-2 space-y-4">
                {v.experiments.map((e) => (
                  <div key={e.question} className="border border-rule bg-paper p-5 text-sm leading-relaxed">
                    <p className="font-serif text-lg text-ink">{e.question}</p>
                    <p className="mt-3 text-ink-soft">
                      <span className="font-medium text-ink">Result: </span>
                      {e.result}
                    </p>
                    <p className="mt-2 text-ink-soft">
                      <span className="font-medium text-ink">Conclusion: </span>
                      {e.conclusion}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {v.decisions.length > 0 && (
            <>
              <Label>Decisions</Label>
              <ul className="mt-2 space-y-3 text-ink-soft">
                {v.decisions.map((d) => (
                  <li key={d.decision}>
                    <span className="font-medium text-ink">{d.decision}.</span> {d.why}
                  </li>
                ))}
              </ul>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

/**
 * One card per project. Each card is a native <details>: the summary row is
 * always visible, and clicking it opens the case study in place, so there are
 * no separate project pages and no script.
 */
export function ProjectCards({ projects }: { projects: PortfolioProject[] }) {
  return (
    <div className="space-y-8">
      {/* Roughens the edge of each card's paper sheet. Referenced from .xuan in globals.css. */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="xuan-deckle" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="6" result="rough" />
          <feDisplacementMap in="SourceGraphic" in2="rough" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {projects.map((p, i) => {
        const done = p.status === "complete";
        return (
          <details key={p.slug} className="xuan group">
            <summary className="block cursor-pointer list-none p-6 md:p-8 [&::-webkit-details-marker]:hidden">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-mono text-xs text-celadon-deep">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`border border-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink ${done ? "bg-bluewhite" : "bg-pop"}`}
                >
                  {statusLabel[p.status]}
                </span>
                <span className="text-xs uppercase tracking-[0.15em] text-ink-faint">{p.context}</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl leading-snug text-ink md:text-3xl">{p.title}</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{p.intro}</p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.15em] text-celadon-deep">{p.tags.join(" · ")}</p>
              <p className="mt-5 text-sm font-medium text-ink">
                <span className="border-b-2 border-pop pb-0.5 group-open:hidden">Read the case study</span>
                <span className="hidden border-b-2 border-pop pb-0.5 group-open:inline">Close the case study</span>
                <span aria-hidden className="ml-2 inline-block transition-transform group-open:rotate-45">+</span>
              </p>
            </summary>

            <div className="border-t border-rule px-6 pb-8 pt-2 md:px-8">
              <dl className="divide-y divide-rule">
                {sections.map(([key, label]) => {
                  const text = p.caseStudy[key];
                  if (!text) return null;
                  return (
                    <div key={key} className="grid gap-2 py-5 md:grid-cols-[220px_1fr] md:gap-8">
                      <dt className="font-serif text-lg text-ink">{label}</dt>
                      <dd className="max-w-2xl leading-relaxed text-ink-soft">{text}</dd>
                    </div>
                  );
                })}
              </dl>

              {(p.github || p.demo) && (
                <p className="mt-4 flex flex-wrap gap-6 text-sm font-medium">
                  {p.github && (
                    <a href={p.github} className="border-b-2 border-celadon pb-0.5 text-ink hover:text-celadon-deep">
                      GitHub ↗
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} className="border-b-2 border-celadon pb-0.5 text-ink hover:text-celadon-deep">
                      Demo ↗
                    </a>
                  )}
                </p>
              )}

              {p.versions.length > 0 && (
                <details className="group/v mt-8 border-t border-rule pt-5">
                  <summary className="cursor-pointer list-none font-serif text-lg text-ink [&::-webkit-details-marker]:hidden">
                    Version history
                    <span aria-hidden className="ml-2 inline-block text-base transition-transform group-open/v:rotate-45">+</span>
                  </summary>
                  <VersionHistory project={p} />
                </details>
              )}
            </div>
          </details>
        );
      })}
    </div>
  );
}
