# devando.dev — v2.1 editorial direction

## Design

A personal portfolio for an experienced IT practitioner and manager, rather than a technology product homepage. Keep the actual name prominent, with the official title immediately below and the portrait secondary in scale (330px desktop maximum and 280px mobile maximum).

- Palette: cool light gray (#eef2f5) for the canvas, full-width mist-blue hero (#dce7ef), deeper blue-gray biography band (#d2dfe9), charcoal ink (#252b33), midnight navy (#14263d) for primary actions and contact, slate blue (#364d63) for project outcomes and secondary links, and deeper muted slate (#435a70) for supporting copy.
- Typography: self-hosted Newsreader (editorial headlines and results) and Inter (body, navigation, project details), with system fallbacks. Newsreader is distributed under its included OFL license; the Latin weight-variable font uses 200–800.
- Layout: portrait-led introduction, four plain-text career facts, featured work with an oversized metric, compact additional initiatives, a contrasting personal biography, expertise index, career history, credentials and contact. No generic icon sets, gradients, decorative badges, synthetic imagery or repeated card grid.
- Use plain first-person writing in the introduction and project descriptions. Preserve factual titles, dates and outcomes; distinguish delivered work from ongoing initiatives.
- Maintain anchors, links and accessible native disclosures. Use stable spacing, responsive type, meaningful headings and visible keyboard focus.

## Development

React, TypeScript and Vite are unchanged. Edit `src/data/portfolio.ts` for projects, expertise, roles and credentials. Shared firm metrics remain in `src/data/firmStats.ts`. The existing portrait and public-facing résumé remain unchanged. Historical components remain in the repository but are not rendered.

The editorial direction was implemented directly in code. Figma was not required for the implementation. The design is original, using general editorial principles rather than reproducing a reference site.

## Before production

Review first-person copy, credential status and publicly visible project claims with De. Keep employer and security details general. Do not add individual credential verification links unless valid links are supplied and checked. Verify the deployment configuration and preserve production until approved. Run `npm ci` and `npm run build`; check navigation, screen sizes, focus behavior and public links. See QA_REPORT.md.
