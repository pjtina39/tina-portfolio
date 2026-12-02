import profileJson from "@/data/profile.json";
import type { Profile } from "@/lib/types";
import { Journey } from "@/components/Journey";
import { Reveal } from "@/components/Reveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { getProjects } from "@/lib/projects";

const profile = profileJson as Profile;

const container = "mx-auto w-full max-w-6xl px-6";

/** Section opener: a numbered jade label, then the heading, on a navy rule. */
function SectionHead({ no, label, children, onDark = false }: { no: string; label: string; children: React.ReactNode; onDark?: boolean }) {
  return (
    <div className="border-t-2 border-ink pt-5">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
        <span className="bg-celadon px-2.5 py-1.5 font-mono text-navy">No. {no}</span>
        <span className={onDark ? "text-ink" : "text-celadon-deep"}>{label}</span>
      </p>
      <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.12] text-ink md:text-5xl">{children}</h2>
    </div>
  );
}

/** A ledger row group inside About me: small label on the left, content on the right. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-5 border-t border-inkgray/60 pt-8 md:grid-cols-[220px_1fr] md:gap-12">
        <h3 className="font-serif text-2xl text-ink">
          <span className="mr-3 inline-block h-2.5 w-2.5 bg-pop align-middle" aria-hidden />
          {title}
        </h3>
        <div>{children}</div>
      </section>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- Hero: navy panel with a hairline frame ---------- */}
      <section className="ruled text-jasmine">
        <div className={`${container} py-6 md:py-8`}>
          <div className="border border-moon/35 p-[5px]">
            <div className="border border-moon/20 px-6 py-14 md:px-14 md:py-20">
              <div className="hero-in">
                <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-moon">
                  <span className="h-px w-10 bg-pop" aria-hidden />
                  {profile.headline.split("·")[0].trim()}
                  {profile.location && ` · ${profile.location.split(",")[0]}`}
                </p>
                <h1 className="mt-8 font-serif text-5xl leading-[1.08] tracking-tight text-jasmine md:text-7xl">
                  From operations
                  <br />
                  to <em className="emph">production AI</em>.
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-moon">{profile.intro ?? profile.summary}</p>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
                  <a href="#projects" className="bg-pop px-6 py-3 font-semibold text-navy shadow-[5px_5px_0_var(--color-celadon)] transition hover:-translate-y-0.5 hover:bg-jasmine">
                    See my projects
                  </a>
                  <a href="#about" className="border-b-2 border-celadon pb-1 font-medium text-jasmine hover:text-pop">
                    About me
                  </a>
                  {profile.links.map((l) => (
                    <a key={l.url} href={l.url} className="text-moon/80 hover:text-pop">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </div>

              {profile.metrics && (
                <dl className="mt-16 grid grid-cols-2 border-t border-moon/30 md:grid-cols-4">
                  {profile.metrics.map((m, i) => (
                    <div key={m.label} className={`pt-7 pr-4 ${i > 0 ? "md:border-l md:border-moon/20 md:pl-7" : ""} ${i > 1 ? "mt-6 md:mt-0" : ""}`}>
                      <dt className="font-serif text-4xl leading-none tracking-tight text-jasmine">
                        {m.value}
                        {m.to && <span className="mt-2 block text-xl italic text-pop">→ {m.to}</span>}
                      </dt>
                      <dd className="mt-4 max-w-[14rem] text-sm leading-snug text-moon/85">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- About me ---------- */}
      <div id="about" className={`${container} scroll-mt-20 space-y-20 py-24`}>
        <Reveal>
          <SectionHead no="01" label="About me">
            {profile.name}
          </SectionHead>
          <p className="mt-8 max-w-3xl border-l-4 border-celadon pl-6 text-xl leading-relaxed text-ink-soft">{profile.summary}</p>
        </Reveal>

        {profile.journey && (
          <Reveal>
            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-celadon-deep">The journey</p>
              <h3 className="mt-3 font-serif text-3xl text-ink md:text-4xl">
                Operator, analyst, <em className="emph">engineer</em>.
              </h3>
              <div className="mt-10">
                <Journey steps={profile.journey} />
              </div>
            </section>
          </Reveal>
        )}

        <Block title="Experience">
          <ul>
            {profile.roles.map((r) => (
              <li key={r.id} className="grid gap-1 border-b border-rule py-4 first:pt-0 md:grid-cols-[170px_1fr] md:items-baseline md:gap-6">
                <p className="font-mono text-xs uppercase tracking-wider text-celadon-deep">
                  {r.start} to {r.end}
                </p>
                <p>
                  <span className="font-serif text-xl text-ink">{r.title}</span>
                  <span className="text-ink-faint"> · {r.org}</span>
                </p>
              </li>
            ))}
          </ul>
          {profile.education && (
            <p className="mt-6 text-sm text-ink-faint">
              {profile.education.map((e) => `${e.degree}, ${e.school}`).join(" · ")}
            </p>
          )}
        </Block>

        {profile.featured && (
          <Block title="Selected work">
            <div className="grid gap-5 lg:grid-cols-3">
              {profile.featured.map((w, i) => (
                <article key={w.title} className="flex h-full flex-col border border-ink bg-jasmine p-6">
                  <p className="font-mono text-xs text-celadon-deep">{String(i + 1).padStart(2, "0")}</p>
                  <h4 className="mt-3 font-serif text-xl leading-snug text-ink">{w.title}</h4>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{w.blurb}</p>
                  <p className="mt-5 border-t border-rule pt-4 text-[11px] uppercase tracking-[0.15em] text-celadon-deep">{w.tags.join(" · ")}</p>
                </article>
              ))}
            </div>
          </Block>
        )}

        {profile.toolkit && (
          <Block title="Toolkit">
            <ul className="flex flex-wrap gap-2">
              {profile.toolkit.map((t) => (
                <li key={t} className="border border-ink bg-jasmine px-4 py-1.5 text-sm font-medium text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </Block>
        )}
      </div>

      {/* ---------- Projects: moon white band ---------- */}
      <section id="projects" className="ruled-light scroll-mt-16 border-y-2 border-ink">
        <div className={`${container} py-24`}>
          <Reveal>
            <SectionHead no="02" label="Projects" onDark>
              What I&apos;m building
            </SectionHead>
            <p className="mt-5 max-w-2xl text-ink-soft">
              Personal projects, each with a case study and a record of how it changed from version to version.
            </p>
            <div className="mt-12">
              <ProjectGallery projects={getProjects()} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
