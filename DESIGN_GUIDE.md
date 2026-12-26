# devando.dev: redesign v2

## Design direction
Professional IT leadership portfolio. Preserve De Van Do's official title, existing portrait, contact destinations, and resume. Use a restrained midnight navy / blue hero and alternating white/light-slate content sections. Typography: Manrope headings and Inter body text with system fallbacks.

## Content principles
- Lead with career scope, team development and business outcomes.
- Use approved career facts; omit granular infrastructure capacities, internal configurations and security inventories from the new rendered site.
- Clearly separate delivered work from ongoing initiatives and current credentials from previously held certifications.
- Do not publish additional employer, client, or project information without review.

## Development and review
The redesign uses the existing React/TypeScript/Vite stack and assets. The previous components remain in the repository for reference, but are no longer rendered by App.tsx.
Run `npm ci`, `npm run dev`, and `npm run build` before deployment. Review small and large screens, keyboard navigation, download and contact links, and credential wording. Do not merge to main until the design and hosting/deployment rules are approved. The repository's public history and PDF resume have not been changed; review both separately for disclosures.

## Responsive and accessibility details
The desktop hero uses a large existing portrait; phone-size screens use a compact portrait and identity block before the headline. Case studies and career responsibilities use native expandable details so information is available without filling the initial page. Navigation supports Escape, outside-click dismissal, and section focus on mobile. Font files are self-hosted with licenses, with local system fallbacks. Do not use generic credential badge links as personal verification. Add individual verification URLs only when supplied and checked.

## Before production
Review the current PDF resume: it contains a personal phone number and detailed firm technology information. The website redesign intentionally leaves that document unchanged until approved. Confirm the production branch and preview-deployment settings at the hosting provider. Review content and certification status, and verify live links after publishing.
