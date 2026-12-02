# Applied AI and data science portfolio

A one-page portfolio. Projects and case studies are the main section.

Everything is on one page (`/`), with a sticky navigation that scrolls to each section and highlights the one in view:

- **Hero**: label, the name in large type, headline, short description and buttons to Projects and About me.
- **About me** (`/#about`): a short summary, experience and education, from `src/data/profile.json`.
- **Projects and case studies** (`/#projects`): one card per project from `src/data/projects/`. Clicking a card opens its case study in place.
- **Technical toolkit** (`/#toolkit`): skills in five groups, from `toolkit` in `profile.json`.
- **Contact** (`/#contact`): LinkedIn and GitHub, plus email when `email` is set in `profile.json`.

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

Each card and its case study are built from one file per project in `src/data/projects/`.
No page code changes per project.

1. Copy a file in `src/data/projects/` to `src/data/projects/<new-slug>.ts` and fill it in.
   `caseStudy` has five parts: problem, approach, contribution, evaluation (optional) and outcomes.
   Set `status` to `complete` or `in-progress`, and `published: false` to hide the project.
2. Import it in `src/lib/projects.ts` and add it to the `all` list, in display order.
3. Open a pull request. CI type-checks the file against `PortfolioProject` (`src/lib/types.ts`),
   Vercel gives a preview link, and merging publishes it.

Only public, approved content goes in these files: no client names, internal tool names or private data.

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md).
