# Engineering Portfolio Dashboard

Interactive, bilingual engineering portfolio for two professional tracks:

- `/?role=ai-qa` — AI QA / AI Quality Engineering.
- `/?role=tw-sa` — Technical Writer / Systems Analyst.

The selected track and language are updated with the History API without a full page reload. Project facts are maintained in `src/data/projects.js`; project cards link to repositories, published documentation and concrete artifacts.

## Features

- Role and RU/EN language switchers.
- Artifact filters for APIs, architecture, data and quality checks.
- Project detail dialog with evidence links.
- Static project registry fallback; no runtime GitHub API dependency.
- Relative Vite base path for GitHub Pages subpath hosting.

## Development

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Evidence and privacy

Project descriptions use public repository artifacts only. Client names, private infrastructure details, internal addresses and restricted data are excluded. Architecture descriptions distinguish requirements, observed implementation and verification evidence. Systems are described as operating in environments with different trust levels where that distinction is needed.

## Deployment

GitHub Pages is built from the repository root with Vite. The production URLs are:

- https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/?role=ai-qa
- https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/?role=tw-sa
