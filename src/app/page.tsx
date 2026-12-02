import Link from "next/link";
import profileJson from "@/data/profile.json";
import type { Profile } from "@/lib/types";
import { HeroVisual } from "@/components/HeroVisual";
import { Journey } from "@/components/Journey";
import { Ornament } from "@/components/Ornament";
import { Reveal } from "@/components/Reveal";

const profile = profileJson as Profile;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="double-rule grid gap-6 pt-12 md:grid-cols-[200px_1fr] md:gap-12">
        <h2 className="font-serif text-3xl text-ink">{title}</h2>
        <div>{children}</div>
      </section>
    </Reveal>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs uppercase tracking-[0.25em] text-celadon-deep">{children}</p>;
}

export default function Home() {
  return (
    <div className="space-y-28">
      <section className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="hero-in">
          <Eyebrow>
            {profile.headline.split("·")[0].trim()}
            {profile.location && ` · ${profile.location.split(",")[0]}`}
          </Eyebrow>
          <h1 className="mt-6 font-serif text-6xl leading-[1.02] tracking-tight text-ink md:text-7xl">
            From operations
            <br />
            to <em className="text-celadon-deep">production AI</em>.
          </h1>
          <p className="mt-8 max-w-lg font-serif text-xl leading-relaxed text-ink-soft">{profile.intro ?? profile.summary}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <Link href="/projects" className="border border-ink bg-ink px-6 py-3 font-medium text-paper shadow-[3px_3px_0_var(--color-celadon)] transition hover:-translate-y-0.5 hover:bg-[#33393c]">
              See my projects
            </Link>
          </div>
          <div className="mt-6 flex gap-5 text-sm">
            {profile.links.map((l) => (
              <a key={l.url} href={l.url} className="text-ink-faint hover:text-celadon-deep">
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="hero-in">
          <HeroVisual />
        </div>
      </section>

      {profile.metrics && (
        <section className="waves relative left-1/2 w-screen -translate-x-1/2 text-paper">
          <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gold" />
          <div aria-hidden className="absolute inset-x-0 top-[5px] h-px bg-celadon/60" />
          <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-y-12 px-6 py-16 md:grid-cols-4">
            {profile.metrics.map((m, i) => (
              <Reveal key={m.label} className={i > 0 ? "md:border-l md:border-celadon/25 md:pl-8" : ""}>
                <dt className="font-serif text-5xl leading-none tracking-tight">
                  {m.value}
                  {m.to && <span className="block text-2xl italic text-gold-light">→ {m.to}</span>}
                </dt>
                <dd className="mt-4 max-w-[14rem] text-sm leading-snug text-[#c9d3cd]">{m.label}</dd>
              </Reveal>
            ))}
          </dl>
          <div aria-hidden className="absolute inset-x-0 bottom-[5px] h-px bg-celadon/60" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gold" />
        </section>
      )}

      {profile.story && (
        <Reveal>
          <section className="grid gap-10 md:grid-cols-[200px_1fr] md:gap-12">
            <div>
              <Eyebrow>Where I&apos;m from</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl text-ink">{profile.story.title}</h2>
            </div>
            <div className="max-w-2xl space-y-5 font-serif text-xl leading-relaxed text-ink-soft">
              {profile.story.paragraphs.map((p, i) => (
                <p key={p} className={i === 0 ? "illuminated" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {profile.journey && (
        <Reveal>
          <section>
            <Eyebrow>The route</Eyebrow>
            <h2 className="mt-3 font-serif text-4xl text-ink">
              Fujian to London. Operator, analyst, <em className="text-celadon-deep">engineer</em>.
            </h2>
            <div className="mt-12">
              <Journey steps={profile.journey} />
            </div>
          </section>
        </Reveal>
      )}

      <Ornament />

      {profile.featured && (
        <Section title="Selected work">
          <div className="grid gap-5 md:grid-cols-2">
            {profile.featured.map((w) => {
              const card = (
                <article className="group relative h-full border border-rule bg-jasmine p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-16px_rgba(31,36,38,0.35)]">
                  <span aria-hidden className="absolute left-0 top-0 h-full w-[3px] bg-celadon transition-colors group-hover:bg-seal" />
                  <h3 className="font-serif text-2xl text-ink">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{w.blurb}</p>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.15em] text-celadon-deep">{w.tags.join(" · ")}</p>
                </article>
              );
              return w.url ? (
                <Link key={w.title} href={w.url}>
                  {card}
                </Link>
              ) : (
                <div key={w.title}>{card}</div>
              );
            })}
          </div>
          <Link href="/projects" className="mt-8 inline-block border-b-2 border-seal pb-1 text-sm text-ink hover:text-seal">
            All projects →
          </Link>
        </Section>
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
        {profile.languages && <p className="mt-2 text-sm text-ink-faint">Languages: {profile.languages.join(" · ")}</p>}
      </Section>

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
  );
}
