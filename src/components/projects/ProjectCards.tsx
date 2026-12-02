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
                  <div key={e.question} className="border border-rule bg-jasmine p-5 text-sm leading-relaxed">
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
 * One row per project. Each row is a native <details>: the summary is always
 * visible, and clicking it opens the case study in place, so there are no
 * separate project pages and no script.
 */
export function ProjectCards({ projects }: { projects: PortfolioProject[] }) {
  return (
    <div className="border-t border-ink">
      {projects.map((p) => {
        const done = p.status === "complete";
        return (
          <details key={p.slug} className="group border-b border-ink">
            <summary className="block cursor-pointer list-none py-7 [&::-webkit-details-marker]:hidden">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.15em] text-ink-faint">
                <span className="flex items-center gap-2 font-semibold text-ink">
                  <span aria-hidden className={`h-2.5 w-2.5 rounded-full border border-ink ${done ? "bg-celadon" : "bg-pop"}`} />
                  {statusLabel[p.status]}
                </span>
                <span aria-hidden>·</span>
                <span>{p.context}</span>
              </p>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-ink group-hover:text-celadon-deep">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.intro}</p>
              <p className="mt-4 text-sm font-medium text-ink">
                <span className="link group-open:hidden">Read the case study ↘</span>
                <span className="link hidden group-open:inline">Close the case study ↖</span>
              </p>
            </summary>

            <div className="pb-9">
              <dl className="border-l-2 border-celadon pl-5 md:pl-7">
                {sections.map(([key, label]) => {
                  const text = p.caseStudy[key];
                  if (!text) return null;
                  return (
                    <div key={key} className="py-3.5">
                      <dt className="text-xs uppercase tracking-[0.2em] text-celadon-deep">{label}</dt>
                      <dd className="mt-1.5 leading-relaxed text-ink-soft">{text}</dd>
                    </div>
                  );
                })}
                <div className="py-3.5">
                  <dt className="text-xs uppercase tracking-[0.2em] text-celadon-deep">Built with</dt>
                  <dd className="mt-1.5 leading-relaxed text-ink-soft">{p.tags.join(", ")}</dd>
                </div>
              </dl>

              {(p.github || p.demo) && (
                <p className="mt-6 flex flex-wrap gap-8 text-sm font-medium text-ink">
                  {p.github && (
                    <a href={p.github} className="link">
                      GitHub ↗
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} className="link">
                      Demo ↗
                    </a>
                  )}
                </p>
              )}

              {p.versions.length > 0 && (
                <details className="group/v mt-8">
                  <summary className="cursor-pointer list-none text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
                    <span className="link group-open/v:hidden">Version history ↘</span>
                    <span className="link hidden group-open/v:inline">Close version history ↖</span>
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
