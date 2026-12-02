import profileJson from "@/data/profile.json";
import type { Profile } from "@/lib/types";
import { ProjectCards } from "@/components/projects/ProjectCards";
import { getProjects } from "@/lib/projects";

const profile = profileJson as Profile;

/** Section opener: a small numbered label over a serif heading, under a hairline. */
function SectionHead({ no, label, children }: { no: string; label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-inkgray/50 pt-6">
      <p className="text-xs uppercase tracking-[0.22em] text-celadon-deep">
        <span className="font-mono">{no}</span>
        <span aria-hidden className="mx-2 inline-block h-1.5 w-1.5 bg-cherry align-middle" />
        {label}
      </p>
      <h2 className="mt-5 font-serif text-3xl leading-[1.15] text-ink md:text-4xl">{children}</h2>
    </div>
  );
}

/** A dated row: the years on the left, the title and place on the right. */
function Row({ when, title, where }: { when: string; title: string; where: string }) {
  return (
    <li className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[190px_1fr] sm:items-baseline sm:gap-6">
      <p className="font-mono text-xs uppercase tracking-wider text-ink-faint">{when}</p>
      <p>
        <span className="font-serif text-lg text-ink">{title}</span>
        <span className="text-ink-faint"> · {where}</span>
      </p>
    </li>
  );
}

export default function Home() {
  const linkedin = profile.links.find((l) => l.label === "LinkedIn");
  const github = profile.links.find((l) => l.label === "GitHub");

  return (
    <div className="mx-auto w-full max-w-3xl px-6">
      {/* ---------- Hero ---------- */}
      <section className="pb-24 pt-20 md:pb-32 md:pt-28">
        <p className="text-xs uppercase tracking-[0.22em] text-celadon-deep">
          {profile.headline} · {profile.location.split(",")[0]}
        </p>
        <h1 className="mt-7 font-serif text-[2.6rem] leading-[1.12] tracking-tight text-ink md:text-6xl">
          Building AI that delivers <em className="emph">real-world impact</em>.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">{profile.intro}</p>
        <p className="mt-9 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-medium text-ink">
          <a href="#projects" className="link">
            Explore Projects ↘
          </a>
          {[github, linkedin].map(
            (l) =>
              l && (
                <a key={l.url} href={l.url} className="link">
                  {l.label} ↗
                </a>
              ),
          )}
        </p>
      </section>

      {/* ---------- About me ---------- */}
      <section id="about" className="scroll-mt-20 pb-24">
        <SectionHead no="01" label="About me">
          Technical depth. Commercial perspective.
        </SectionHead>
        <p className="mt-7 font-serif text-xl leading-relaxed text-ink-soft">{profile.summary}</p>

        <h3 className="mt-14 text-xs uppercase tracking-[0.22em] text-celadon-deep">Experience</h3>
        <ul className="mt-2">
          {profile.roles.map((r) => (
            <Row key={r.id} when={`${r.start} to ${r.end}`} title={r.title} where={r.org} />
          ))}
        </ul>

        {profile.education && (
          <>
            <h3 className="mt-12 text-xs uppercase tracking-[0.22em] text-celadon-deep">Education</h3>
            <ul className="mt-2">
              {profile.education.map((e) => (
                <Row key={e.school} when={e.years.replace("–", " to ")} title={e.degree} where={e.school} />
              ))}
            </ul>
          </>
        )}
      </section>

      {/* ---------- Projects and case studies: the main section ---------- */}
      <section id="projects" className="scroll-mt-20 pb-24">
        <SectionHead no="02" label="Projects & case studies">
          Selected work
        </SectionHead>
        <p className="mt-4 text-ink-soft">Open a project to read its case study.</p>
        <div className="mt-8">
          <ProjectCards projects={getProjects()} />
        </div>
      </section>

      {/* ---------- Technical toolkit ---------- */}
      {profile.toolkit && (
        <section id="toolkit" className="scroll-mt-20 pb-24">
          <SectionHead no="03" label="Technical toolkit">
            Toolkit
          </SectionHead>
          <dl className="mt-6">
            {profile.toolkit.map((g) => (
              <div key={g.group} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[210px_1fr] sm:items-baseline sm:gap-6">
                <dt className="font-serif text-lg text-ink">{g.group}</dt>
                <dd className="leading-relaxed text-ink-soft">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* ---------- Contact ---------- */}
      <section id="contact" className="scroll-mt-20 pb-24">
        <SectionHead no="04" label="Contact">
          Get in touch
        </SectionHead>
        <p className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium text-ink">
          {[linkedin, github].map(
            (l) =>
              l && (
                <a key={l.url} href={l.url} className="link">
                  {l.label} ↗
                </a>
              ),
          )}
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="link">
              Email ↗
            </a>
          )}
        </p>
      </section>
    </div>
  );
}
