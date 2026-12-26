# Redesign v2 validation — 2026-12-26

## Checks completed
- `npm run build` (TypeScript and Vite): passed.
- Chromium headless tests against local production build, with reduced motion enabled:

| Viewport | Result |
| --- | --- |
| 1440 × 900 desktop | Pass |
| 1024 × 768 desktop | Pass |
| 820 × 1180 tablet | Pass |
| 390 × 844 mobile | Pass |
| 320 × 700 small mobile | Pass |

Each viewport was checked for horizontal overflow, runtime page errors, portrait loading, local font loading, project and career disclosures, and the resume and image HTTP response. Mobile navigation was verified for open/close, Escape focus return, and navigation to the Projects section. Screenshots were inspected during iteration, and the compact mobile portrait was improved.

Automated axe-core scans (WCAG 2 A/AA and 2.1 AA rules): 0 violations at 1440px (22 passing rules) and 390px (23 passing rules). These scans supplement, rather than replace, manual accessibility testing.

## Pending before production
- Confirm deployment settings for the hosting provider, and review a deployed preview if available.
- Verify real-browser behavior in additional engines (Safari/Firefox) and manually review screen-reader use.
- Review the existing downloadable resume independently for personal contact information and granular employer infrastructure disclosures. It has not been modified, and historical files in the repository remain unchanged.
- Validate credential status, content and individual credential verification links before publishing.
- Build output carries a Browserslist data-age warning; the build itself passes. Dependency upgrades are outside this design iteration.
