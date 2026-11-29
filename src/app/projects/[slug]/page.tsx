import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects, statusLabel } from "@/lib/projects";

// Build one static page per published project at build time.
export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project ? `${project.title} · Tina` : "Project not found · Tina" };
}

const caseStudyHeadings = [
  ["problem", "Problem"],
  ["approach", "Approach"],
  ["results", "Results"],
  ["learned", "What I learned"],
] as const;

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="border-t border-[#e6e1d6] pt-10 font-serif text-3xl text-[#1b2a4a]">{children}</h2>;
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h4 className="mt-6 text-xs uppercase tracking-[0.2em] text-[#8a5a24]">{children}</h4>;
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  // Unknown or unpublished slug. (`dynamicParams = false` isn't available with Cache Components.)
  if (!project) notFound();

  return (
    <div className="space-y-14">
      {/* Overview */}
      <section>
        <Link href="/projects" className="text-sm text-slate-500 hover:text-[#1b2a4a]">
          ← All projects
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#f6efe4] px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-[#8a5a24]">
            {statusLabel[project.status]}
          </span>
          {project.github && (
            <a href={project.github} className="text-sm text-slate-500 hover:text-[#1b2a4a]">
              GitHub ↗
            </a>
          )}
        </div>
        <h1 className="mt-4 font-serif text-5xl tracking-tight text-[#1b2a4a]">{project.title}</h1>
        <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-slate-600">{project.intro}</p>
        <p className="mt-5 text-[11px] uppercase tracking-[0.15em] text-[#8a5a24]">{project.tags.join(" · ")}</p>
      </section>

      {/* Case study: placeholder text until `caseStudy` is filled in */}
      <section>
        <SectionHeading>Case study</SectionHeading>
        <dl className="mt-6 grid gap-6 md:grid-cols-2">
          {caseStudyHeadings.map(([key, label]) => (
            <div key={key} className="rounded-2xl border border-[#e6e1d6] bg-white p-6">
              <dt className="font-serif text-xl text-[#1b2a4a]">{label}</dt>
              <dd className={`mt-2 leading-relaxed ${project.caseStudy ? "text-slate-700" : "italic text-slate-400"}`}>
                {project.caseStudy?.[key] ?? "Coming soon."}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Evolution: one block per version, oldest first */}
      {project.versions.length > 0 && (
        <section>
          <SectionHeading>Evolution</SectionHeading>
          <ol className="mt-8 space-y-12 border-l border-[#d6cfc0] pl-8">
            {project.versions.map((v) => (
              <li key={v.version} className="relative">
                <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-[#8a5a24]" />
                <p className="text-sm text-slate-500">
                  <span className="font-medium text-[#8a5a24]">{v.version}</span> · {v.date}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#1b2a4a]">{v.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-slate-600">{v.summary}</p>

                {v.changes.length > 0 && (
                  <>
                    <SubHeading>What changed</SubHeading>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-700">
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
                        <div key={e.question} className="rounded-2xl border border-[#e6e1d6] bg-white p-6 text-sm leading-relaxed">
                          <p className="font-serif text-lg text-[#1b2a4a]">{e.question}</p>
                          <p className="mt-3 text-slate-700">
                            <span className="font-medium text-[#1b2a4a]">Result: </span>
                            {e.result}
                          </p>
                          <p className="mt-2 text-slate-700">
                            <span className="font-medium text-[#1b2a4a]">Conclusion: </span>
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
                    <ul className="mt-2 space-y-3 text-slate-700">
                      {v.decisions.map((d) => (
                        <li key={d.decision}>
                          <span className="font-medium text-[#1b2a4a]">{d.decision}.</span> {d.why}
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
