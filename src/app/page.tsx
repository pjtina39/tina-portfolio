import profileJson from "@/data/profile.json";
import type { Profile } from "@/lib/types";
import { ProjectCards } from "@/components/projects/ProjectCards";
import { getProjects } from "@/lib/projects";

const profile = profileJson as Profile;

/** One palette colour for the bar on each toolkit card: ink gray, vermilion, mysterious black, moon white, vermilion. */
const toolkitColours = ["#758a99", "#ff4c00", "#622a1d", "#d6ecf0", "#c8371d"];

const container = "mx-auto w-full max-w-6xl px-6";

/** Section opener: a numbered jade label, then the heading, on a dark rule. */
function SectionHead({ no, label, children }: { no: string; label: string; children: React.ReactNode }) {
  return (
    <div className="border-t-2 border-ink pt-5">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
        <span className="bg-celadon px-2.5 py-1.5 font-mono text-ink">No. {no}</span>
        <span className="text-celadon-deep">{label}</span>
      </p>
      <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.12] text-ink md:text-5xl">{children}</h2>
    </div>
  );
}

/** A labelled row inside About me: small heading on the left, content on the right. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-inkgray/60 pt-8 md:grid-cols-[220px_1fr] md:gap-12">
      <h3 className="font-serif text-2xl text-ink">
        <span className="mr-3 inline-block h-2.5 w-2.5 bg-cherry align-middle" aria-hidden />
        {title}
      </h3>
      <div>{children}</div>
    </section>
  );
}

export default function Home() {
  const linkedin = profile.links.find((l) => l.label === "LinkedIn");
  const github = profile.links.find((l) => l.label === "GitHub");

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="bg-hero text-hero-ink">
        <div className={`${container} py-20 md:py-28`}>
          <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-hero-ink">
            <span className="h-2.5 w-2.5 bg-cherry" aria-hidden />
            {profile.headline} · {profile.location.split(",")[0]}
          </p>
          <h1 className="mt-6 whitespace-nowrap font-serif text-6xl leading-none tracking-tight text-hero-name sm:text-8xl md:text-9xl">{profile.name}</h1>
          {profile.tagline && (
            <p className="mt-8 max-w-3xl text-balance font-serif text-3xl leading-[1.15] text-hero-ink md:text-5xl">{profile.tagline}</p>
          )}
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-hero-ink">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
            <a href="#about" className="border border-ink bg-jasmine px-7 py-3.5 font-semibold text-ink shadow-[5px_5px_0_var(--color-navy)] transition hover:-translate-y-0.5 hover:bg-pop">
              About Me ↘
            </a>
            <a href="#projects" className="border border-ink bg-jasmine px-7 py-3.5 font-semibold text-ink shadow-[5px_5px_0_var(--color-navy)] transition hover:-translate-y-0.5 hover:bg-pop">
              Explore Projects ↘
            </a>
          </div>
        </div>
      </section>

      {/* ---------- About me ---------- */}
      <section id="about" className={`${container} scroll-mt-16 space-y-16 py-24`}>
        <div>
          <SectionHead no="01" label="About me">
            Technical depth. Commercial perspective.
          </SectionHead>
          {profile.webSummary && (
            <p className="mt-8 max-w-3xl whitespace-pre-line border-l-4 border-celadon pl-6 text-xl leading-relaxed text-ink-soft">{profile.webSummary}</p>
          )}
        </div>

        <Block title="Experience">
          <ul>
            {profile.roles.map((r) => (
              <li key={r.id} className="grid gap-1 border-b border-rule py-4 first:pt-0 md:grid-cols-[170px_1fr] md:items-baseline md:gap-6">
                <p className="font-mono text-xs uppercase tracking-wider text-celadon-deep">
                  {r.start} to {r.end}
                </p>
                <div>
                  <p>
                    <span className="font-serif text-xl text-ink">{r.title}</span>
                    <span className="text-ink-faint"> · {r.org}</span>
                  </p>
                  {r.webSummary && <p className="mt-1 max-w-3xl leading-relaxed text-ink-soft">{r.webSummary}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Block>

        {profile.education && (
          <Block title="Education">
            <ul>
              {profile.education.map((e) => (
                <li key={e.school} className="grid gap-1 border-b border-rule py-4 first:pt-0 md:grid-cols-[170px_1fr] md:items-baseline md:gap-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-celadon-deep">{e.years.replace("–", " to ")}</p>
                  <p>
                    <span className="font-serif text-xl text-ink">{e.degree}</span>
                    <span className="text-ink-faint"> · {e.school}</span>
                  </p>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </section>

      {/* ---------- Projects and case studies: the main section ---------- */}
      <section id="projects" className="scroll-mt-16 bg-band">
        <div className={`${container} py-24`}>
          <SectionHead no="02" label="Projects & case studies">
            Selected work
          </SectionHead>
          <p className="mt-5 max-w-2xl text-ink-soft">Open a card to read its case study.</p>
          <div className="mt-12">
            <ProjectCards projects={getProjects()} />
          </div>
        </div>
      </section>

      {/* ---------- Technical toolkit ---------- */}
      {profile.toolkit && (
        <section id="toolkit" className={`${container} scroll-mt-16 py-24`}>
          <SectionHead no="03" label="Technical toolkit">
            Toolkit
          </SectionHead>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {profile.toolkit.map((g, i) => (
              <div key={g.group} className="border border-ink bg-jasmine">
                <div aria-hidden className="h-2 border-b border-ink" style={{ background: toolkitColours[i % toolkitColours.length] }} />
                <div className="p-5">
                <h3 className="font-serif text-lg leading-snug text-ink">{g.group}</h3>
                <ul className="mt-4 space-y-2 text-[15px] leading-snug text-ink-soft">
                  {g.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Contact ---------- */}
      <section id="contact" className="scroll-mt-16 bg-contact text-jasmine">
        <div className={`${container} py-20`}>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
            <span className="bg-celadon px-2.5 py-1.5 font-mono text-ink">No. 04</span>
            <span className="text-moon">Contact</span>
          </p>
          <h2 className="mt-6 font-serif text-4xl leading-[1.12] text-jasmine md:text-5xl">Get in touch</h2>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-lg font-medium">
            {[linkedin, github].map(
              (l) =>
                l && (
                  <li key={l.url}>
                    <a href={l.url} className="border-b-2 border-pop pb-1 text-jasmine hover:text-pop">
                      {l.label} ↗
                    </a>
                  </li>
                ),
            )}
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="border-b-2 border-pop pb-1 text-jasmine hover:text-pop">
                  Email ↗
                </a>
              </li>
            )}
          </ul>
        </div>
      </section>
    </>
  );
}
