# Engineering Portfolio Dashboard

A single, bilingual engineering portfolio covering technical documentation, systems analysis, architecture and AI quality engineering.

The portfolio has one unified project catalogue. Language is switched with the History API without a full page reload. Project facts are maintained in `src/data/projects.js`; project cards link to repositories, published documentation and concrete artifacts.

## Features

- Unified professional profile and project catalogue.
- RU/EN language switcher.
- Artifact filters for APIs, architecture, data and quality checks.
- Project detail dialog with evidence links.
- Static project registry; no runtime GitHub API dependency.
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

GitHub Pages is built from the repository root with Vite:

- https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/
