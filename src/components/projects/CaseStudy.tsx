import type { PortfolioProject } from "@/lib/types";
import { statusLabel } from "@/lib/projects";

const caseStudyHeadings = [
  ["problem", "Problem"],
  ["approach", "Approach"],
  ["results", "Results"],
  ["learned", "What I learned"],
] as const;

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="border-t-2 border-ink pt-6 font-serif text-3xl text-ink">{children}</h3>;
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h5 className="mt-6 text-xs uppercase tracking-[0.2em] text-celadon-deep">{children}</h5>;
}

/** Full case study and version history for one project, shown in the gallery's reader. */
export function CaseStudy({ project }: { project: PortfolioProject }) {
  return (
    <div className="space-y-12">
      <section>
        <div className="flex flex-wrap items-center gap-3">
          <span className="border border-ink bg-bluewhite px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-navy">{statusLabel[project.status]}</span>
          {project.github && (
            <a href={project.github} className="text-sm text-ink-faint hover:text-celadon-deep">
              GitHub ↗
            </a>
          )}
        </div>
        <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink md:text-4xl">{project.title}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{project.intro}</p>
        <p className="mt-5 text-[11px] uppercase tracking-[0.15em] text-celadon-deep">{project.tags.join(" · ")}</p>
      </section>

      <section>
        <SectionHeading>Case study</SectionHeading>
        <dl className="mt-6 grid gap-6 md:grid-cols-2">
          {caseStudyHeadings.map(([key, label]) => (
            <div key={key} className="border border-ink bg-jasmine p-6">
              <dt className="font-serif text-xl text-ink">{label}</dt>
              <dd className={`mt-2 leading-relaxed ${project.caseStudy ? "text-ink-soft" : "italic text-ink-faint"}`}>
                {project.caseStudy?.[key] ?? "Coming soon."}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {project.versions.length > 0 && (
        <section>
          <SectionHeading>Evolution</SectionHeading>
          <ol className="mt-8 space-y-12 border-l border-celadon pl-8">
            {project.versions.map((v) => (
              <li key={v.version} className="relative">
                <span className="absolute -left-[38px] top-2 h-3 w-3 border border-ink bg-pop" />
                <p className="text-sm text-ink-faint">
                  <span className="font-medium text-celadon-deep">{v.version}</span> · {v.date}
                </p>
                <h4 className="mt-1 font-serif text-2xl text-ink">{v.title}</h4>
                <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">{v.summary}</p>

                {v.changes.length > 0 && (
                  <>
                    <SubHeading>What changed</SubHeading>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink-soft">
                      {v.changes.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </>
                )}

                {v.experiments.length > 0 && (
                  <>
                    <SubHeading>Experiments</SubHeading>
                    <div className="mt-2 space-y-4">
                      {v.experiments.map((e) => (
                        <div key={e.question} className="border border-rule bg-jasmine p-6 text-sm leading-relaxed">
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
                    <SubHeading>Decisions</SubHeading>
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
        </section>
      )}
    </div>
  );
}
