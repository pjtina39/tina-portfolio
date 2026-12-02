import profileJson from "@/data/profile.json";
import type { Profile } from "@/lib/types";
import { Journey } from "@/components/Journey";
import { Reveal } from "@/components/Reveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { getProjects } from "@/lib/projects";

const profile = profileJson as Profile;

/** The palette, with each colour's traditional Chinese name. */
const swatches = [
  { zh: "天水碧", en: "Heaven-water jade", hex: "#5AA4AE" },
  { zh: "月白", en: "Moon white", hex: "#D6ECF0" },
  { zh: "红青", en: "Red-blue", hex: "#1D405C" },
  { zh: "缃色", en: "Pale yellow", hex: "#F0C239" },
  { zh: "青白", en: "Blue white", hex: "#C0EBD7" },
  { zh: "朱櫻", en: "Cherry red", hex: "#8F1D22" },
];

const container = "mx-auto w-full max-w-6xl px-6";

/** Section opener: a numbered jade label, then the heading, on a navy rule. */
function SectionHead({ no, label, children, onDark = false }: { no: string; label: string; children: React.ReactNode; onDark?: boolean }) {
  return (
    <div className="border-t-2 border-ink pt-5">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
        <span className="bg-celadon px-2.5 py-1.5 font-mono text-ink">No. {no}</span>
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
          <span className="mr-3 inline-block h-2.5 w-2.5 bg-cherry align-middle" aria-hidden />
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
      {/* ---------- Hero: heaven-water jade ---------- */}
      <section className="bg-celadon text-ink">
        <div className={`${container} py-20 md:py-28`}>
          <div className="hero-in">
            <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-ink">
              <span className="h-2.5 w-2.5 bg-cherry" aria-hidden />
              {profile.headline.split("·")[0].trim()}
              {profile.location && ` · ${profile.location.split(",")[0]}`}
            </p>
            <h1 className="mt-8 font-serif text-5xl leading-[1.08] tracking-tight text-ink md:text-7xl lg:text-8xl">
              From operations
              <br />
              to <em className="emph">production AI</em>.
            </h1>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-ink">{profile.intro ?? profile.summary}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
              <a href="#projects" className="bg-pop px-7 py-3.5 font-semibold text-ink shadow-[5px_5px_0_var(--color-navy)] transition hover:-translate-y-0.5 hover:bg-jasmine">
                See my projects
              </a>
              <a href="#about" className="border-b-2 border-ink pb-1 font-semibold text-ink hover:border-jasmine hover:text-jasmine">
                About me
              </a>
              {profile.links.map((l) => (
                <a key={l.url} href={l.url} className="font-medium text-ink/80 hover:text-jasmine">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Numbers: deep blue band ---------- */}
      {profile.metrics && (
        <section className="ruled text-jasmine">
          <dl className={`${container} grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4`}>
            {profile.metrics.map((m, i) => (
              <div key={m.label} className={`pr-4 ${i > 0 ? "md:border-l md:border-moon/25 md:pl-8" : ""}`}>
                <dt className="font-serif text-4xl leading-none tracking-tight text-jasmine md:text-5xl">
                  {m.value}
                  {m.to && <span className="mt-2 block text-xl italic text-pop md:text-2xl">→ {m.to}</span>}
                </dt>
                <dd className="mt-4 max-w-[14rem] text-sm leading-snug text-moon">{m.label}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* ---------- About me ---------- */}
      <div id="about" className={`${container} scroll-mt-20 space-y-24 py-28`}>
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
      <section id="projects" className="scroll-mt-16 bg-moon">
        <div className={`${container} py-28`}>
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

      {/* ---------- Colophon: the colours of this page, by their traditional names ---------- */}
      <section aria-label="Colours on this page" className={`${container} py-16`}>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-celadon-deep">Colours on this page</p>
        <ul className="mt-6 grid grid-cols-2 gap-px border border-ink bg-ink sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((c) => (
            <li key={c.hex} className="bg-jasmine">
              <div className="h-16" style={{ background: c.hex }} />
              <div className="px-3 py-3">
                <p className="font-serif text-lg leading-none text-ink" lang="zh">{c.zh}</p>
                <p className="mt-1.5 text-xs text-ink-soft">{c.en}</p>
                <p className="mt-1 font-mono text-[11px] uppercase text-ink-faint">{c.hex}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
