import profileJson from "@/data/profile.json";
import type { Profile } from "@/lib/types";
import { InkBackdrop } from "@/components/InkBackdrop";
import { Journey } from "@/components/Journey";
import { Ornament } from "@/components/Ornament";
import { Reveal } from "@/components/Reveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { getProjects } from "@/lib/projects";

const profile = profileJson as Profile;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="double-rule grid gap-6 pt-12 md:grid-cols-[200px_1fr] md:gap-12">
        <h2 className="font-serif text-3xl text-ink">
          <span className="border-b-4 border-pop pb-1">{title}</span>
        </h2>
        <div>{children}</div>
      </section>
    </Reveal>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs uppercase tracking-[0.25em] text-celadon-deep">{children}</p>;
}

/** Solid colour label for the main sections: About me, The journey, Projects. */
function Tag({ children }: { children: React.ReactNode }) {
  return <p className="inline-block bg-tag px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-tag-text">{children}</p>;
}

export default function Home() {
  return (
    <div className="space-y-28">
      <InkBackdrop />
      <section className="flex min-h-[460px] flex-col justify-center">
        <div className="hero-in max-w-2xl">
          <Eyebrow>
            {profile.headline.split("·")[0].trim()}
            {profile.location && ` · ${profile.location.split(",")[0]}`}
          </Eyebrow>
          <h1 className="mt-6 font-serif text-6xl leading-[1.02] tracking-tight text-ink md:text-7xl">
            From operations
            <br />
            to <em className="emph">production AI</em>.
          </h1>
          <p className="mt-8 max-w-lg font-serif text-xl leading-relaxed text-ink-soft">{profile.intro ?? profile.summary}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a href="#projects" className="border border-btn bg-btn px-6 py-3 font-medium text-btn-text shadow-[4px_4px_0_var(--color-celadon)] transition hover:-translate-y-0.5 hover:bg-btn-hover">
              See my projects
            </a>
            <a href="#about" className="border-b-2 border-pop pb-1 text-ink hover:text-celadon-deep">
              About me
            </a>
          </div>
          <div className="mt-6 flex gap-5 text-sm">
            {profile.links.map((l) => (
              <a key={l.url} href={l.url} className="text-ink-faint hover:text-celadon-deep">
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      {profile.metrics && (
        <section className="waves relative left-1/2 w-screen -translate-x-1/2 text-white">
          <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-pop" />
          <div aria-hidden className="absolute inset-x-0 top-[5px] h-px bg-celadon/60" />
          <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-y-12 px-6 py-16 md:grid-cols-4">
            {profile.metrics.map((m, i) => (
              <Reveal key={m.label} className={i > 0 ? "md:border-l md:border-celadon/25 md:pl-8" : ""}>
                <dt className="font-serif text-5xl leading-none tracking-tight text-white">
                  {m.value}
                  {m.to && <span className="block text-2xl italic text-band-accent">→ {m.to}</span>}
                </dt>
                <dd className="mt-4 max-w-[14rem] text-sm leading-snug text-band-text">{m.label}</dd>
              </Reveal>
            ))}
          </dl>
          <div aria-hidden className="absolute inset-x-0 bottom-[5px] h-px bg-celadon/60" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-pop" />
        </section>
      )}

      {/* ---------- About me ---------- */}
      <div id="about" className="scroll-mt-24 space-y-24">
        <Reveal>
          <section className="grid gap-8 md:grid-cols-[200px_1fr] md:gap-12">
            <div>
              <Tag>About me</Tag>
              <h2 className="mt-3 font-serif text-4xl text-ink">{profile.name}</h2>
            </div>
            <p className="illuminated max-w-2xl font-serif text-xl leading-relaxed text-ink-soft">{profile.summary}</p>
          </section>
        </Reveal>

        {profile.journey && (
          <Reveal>
            <section>
              <Tag>The journey</Tag>
              <h2 className="mt-3 font-serif text-4xl text-ink">
                Operator, analyst, <em className="emph">engineer</em>.
              </h2>
              <div className="mt-12">
                <Journey steps={profile.journey} />
              </div>
            </section>
          </Reveal>
        )}

        <Section title="Experience">
          <ul className="divide-y divide-rule">
            {profile.roles.map((r) => (
              <li key={r.id} className="grid gap-1 py-4 first:pt-0 md:grid-cols-[1fr_auto] md:items-baseline">
                <p>
                  <span className="font-serif text-xl text-ink">{r.title}</span>
                  <span className="text-ink-faint"> · {r.org}</span>
                </p>
                <p className="text-sm text-ink-faint">
                  {r.start} — {r.end}
                </p>
              </li>
            ))}
          </ul>
          {profile.education && (
            <p className="mt-6 text-sm text-ink-faint">
              {profile.education.map((e) => `${e.degree}, ${e.school}`).join(" · ")}
            </p>
          )}
        </Section>

        {profile.featured && (
          <Section title="Selected work">
            <div className="grid gap-5 md:grid-cols-2">
              {profile.featured.map((w) => (
                <article key={w.title} className="relative h-full border border-rule bg-jasmine p-7">
                  <span aria-hidden className="absolute left-0 top-0 h-full w-[3px] bg-celadon" />
                  <h3 className="font-serif text-2xl text-ink">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{w.blurb}</p>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.15em] text-celadon-deep">{w.tags.join(" · ")}</p>
                </article>
              ))}
            </div>
          </Section>
        )}

        {profile.toolkit && (
          <Section title="Toolkit">
            <ul className="flex flex-wrap gap-2">
              {profile.toolkit.map((t) => (
                <li key={t} className="border border-rule bg-jasmine/70 px-4 py-1.5 text-sm text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>

      <Ornament />

      {/* ---------- Projects ---------- */}
      <Reveal>
        <section id="projects" className="scroll-mt-24">
          <Tag>Projects</Tag>
          <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">What I&apos;m building</h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Personal projects, each with a case study and a record of how it changed from version to version.
          </p>
          <div className="mt-10">
            <ProjectGallery projects={getProjects()} />
          </div>
        </section>
      </Reveal>
    </div>
  );
}
