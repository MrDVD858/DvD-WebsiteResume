# De Van Do — Personal website

React + TypeScript + Vite portfolio for devando.dev.

## Local development
Install Node.js (20+ recommended), then in the repository folder:
```sh
npm ci
npm run dev
```
Open the localhost URL printed by Vite.

## Production build
```sh
npm run build
npm run preview
```

The generated output is in `dist/`. Keep production deployment restricted to the approved production branch. The Modern Executive v3 redesign is on `redesign/astra-v3`, based on the v2.1 production release. Cloudflare Pages builds the non-production branch as a preview. Do not merge to `main` until production deployment is explicitly approved.

## Project structure
- `src/App.tsx`: navigation, homepage, leadership, projects, career, credentials and contact.
- `src/index.css`: design tokens, layouts, responsive styles and accessibility.
- `src/data/firmStats.ts`: shared public career metrics.
- `public/avatar.jpg`: existing portrait.
- `public/resume.pdf`: downloadable resume.
- `index.html`: page title, social metadata and fonts.
- `DESIGN_GUIDE.md`: content and design guidelines.

The old components are retained for reference and are not rendered by the active v3 application.

## Maintaining the portfolio
Edit `src/data/portfolio.ts` for capability areas, project case studies, career roles and credential dates. Project case studies separate delivered work and ongoing initiatives. Fonts are self-hosted in `public/fonts` under their included OFL licenses.

See `CHANGELOG.md` and `DESIGN_GUIDE.md` for design and release notes. The downloadable resume is the public-facing leadership version; maintain any more detailed application version separately. Review historical repository content separately from the current site.
