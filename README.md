# Tina's portfolio

A personal portfolio: experience, plus a gallery of projects with case studies and
version histories.

- **Portfolio** (`/`): experience, projects and skills, rendered from `src/data/profile.json`.
- **Projects** (`/projects`): gallery of personal projects, each with a case study and version history, from `src/data/projects/`.

## Architecture in one paragraph

`profile.json` and the files in `src/data/projects/` are bundled at build time. Every page
is prerendered as static HTML and served from Vercel's CDN; there is no server code.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # unit tests (none yet; passes when there are no test files)
npm run lint && npm run typecheck && npm run build   # same checks as CI
```

## Edit your profile

Everything personal is in `src/data/profile.json`. Remove `"placeholder": true` once the content
is real, and the draft banner disappears.

**Only public content goes in this file.** Private CVs, salary notes and application
history belong in `/private/` (git-ignored) or, later, a private database.

## Add a project

The gallery (`/projects`) and every project page (`/projects/<slug>`) are built from
one file per project in `src/data/projects/`. No page code changes per project.

1. Copy `src/data/projects/find-my-next-job.ts` to `src/data/projects/<new-slug>.ts` and fill it in.
   Leave out `caseStudy` to show the "coming soon" placeholder; set `published: false` for a draft.
2. Import it in `src/lib/projects.ts` and add it to the `all` list.
3. Open a pull request. CI type-checks the file against `PortfolioProject` (`src/lib/types.ts`),
   Vercel gives a preview link, and merging publishes it.

Only public, approved content goes in these files: no employer names or private data.

At least one project must be published: with Cache Components on, `next build` fails if
`generateStaticParams` in `src/app/projects/[slug]/page.tsx` returns an empty list.

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md).
