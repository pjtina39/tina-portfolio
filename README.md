# Tina's portfolio

A personal portfolio: experience, plus a gallery of projects with case studies and
version histories.

Everything is on one page (`/`):

- **About me** (`/#about`): intro, career timeline, experience, selected work and toolkit, from `src/data/profile.json`.
- **Projects** (`/#projects`): gallery of personal projects from `src/data/projects/`. Clicking a card opens its case study and version history in a reader on the same page.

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

The gallery and each project's case study reader are built from one file per project in
`src/data/projects/`. No page code changes per project.

1. Copy `src/data/projects/find-my-next-job.ts` to `src/data/projects/<new-slug>.ts` and fill it in.
   Leave out `caseStudy` to show the "coming soon" placeholder; set `published: false` to hide it.
2. Import it in `src/lib/projects.ts` and add it to the `all` list.
3. Open a pull request. CI type-checks the file against `PortfolioProject` (`src/lib/types.ts`),
   Vercel gives a preview link, and merging publishes it.

Only public, approved content goes in these files: no employer names or private data.

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md).
