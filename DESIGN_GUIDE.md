# devando.dev — v3 Modern Executive

## Chosen concept

Concept 3A, Midnight Navy & Champagne. A personal executive portfolio for an experienced infrastructure practitioner and IT support manager. Retain the official title, original photograph, downloadable public-facing résumé and verified career information.

## Design system

- Midnight navy (#10243a): identity panel, featured outcome and contact.
- Soft pearl (#f3f4f2): principal reading surface.
- Champagne (#c4a46b): rules and accents on navy. Use accessible dark gold (#765925) for accent text on light surfaces; champagne on pearl has insufficient text contrast.
- Charcoal (#242d38), muted slate (#4b5c6d), cool gray (#e5e9ec).
- Self-hosted Newsreader and Inter. The leadership statement uses limited italic emphasis with the existing regular Newsreader asset. Retain the font licenses.
- Desktop identity panel occupies approximately 35% of the homepage. It contains the name, official title, original portrait (maximum 264px), location and LinkedIn link. The right panel contains the leadership statement, concise professional description, four career facts and actions.
- Tablet: compact split layout; metrics move to two columns. At 767px and below, the portrait and identity form a compact band above the leadership statement and metrics. Check widths down to 320px.
- Editorial rules, squared surfaces, purposeful contrast and minimal motion. No cards with decorative icons, gradients, artificial headshots, animated metrics or unnecessary dependencies.

## Content hierarchy

Selected work leads with the existing document management transformation case study and business continuity outcome. Then present the service delivery, endpoint, automation, multi-office and AI initiatives. Maintain delivered/in-progress distinctions and native accessible disclosures. Do not describe the four phases as four separate migrations.

Leadership and expertise present the two operations/people pillars first and the four technical pillars together. Career progression emphasizes the present role, followed by the remaining three roles. About, education, credentials and direct contact follow. The original philosophy moves from About to the homepage.

Retain the existing home, project, about, leadership, expertise, experience, certification and contact anchors. Résumé and LinkedIn remain available. Keep public infrastructure and security details general.

## Development and release

React, TypeScript, Vite, Tailwind and the locked dependencies remain unchanged. The active application uses `src/App.tsx`, `src/index.css`, `src/data/portfolio.ts` and `src/data/firmStats.ts`. The historic components remain unused and untouched.

Development branch: `redesign/astra-v3`, based on approved v2.1 release `f54bece`. Production branch: `main`. Cloudflare Pages uses the existing repository integration with `npm run build`, output `dist`, and automatic non-production previews. Do not merge or change hosting settings until production is explicitly approved. Use the retained production deployment and commit as the rollback baseline. See QA_REPORT.md.
