# Redesign v2.1 validation — December 26, 2026

## Checks completed

- `npm run build` (TypeScript and Vite): passed.
- Headless Chromium, local production build, reduced motion enabled:

| Viewport | Result |
| --- | --- |
| 1440 × 900 desktop | Pass |
| 1024 × 768 desktop | Pass |
| 820 × 1180 tablet | Pass |
| 390 × 844 mobile | Pass |
| 320 × 700 small mobile | Pass |

Every viewport was checked for width overflow, page/runtime and HTTP errors, portrait and font loading, six project and four career disclosures present, three credentials present, both résumé links and PDF HTTP response. Project disclosure was expanded and collapsed. Mobile/tablet navigation was checked for Escape dismissal, focus return and link navigation to the Experience section with focus transfer.

Automated axe-core WCAG 2 A/AA and WCAG 2.1 AA checks returned zero violations at 1440px and 390px. Desktop and mobile hero and full-page screenshots were generated; desktop and mobile hero and desktop page overview visually inspected.

## Scope and remaining checks

- The public-facing résumé and existing portrait are unchanged.
- No dependency upgrades; existing Browserslist age warning is non-fatal.
- Automated accessibility and Chromium checks do not replace manual assistive-technology, Safari, Firefox or real-device testing.
- Review first-person wording and confirm public claims and credentials before publishing.
- No production deployment in this iteration. Keep main unchanged until approved.

## Midnight navy palette revision

- Production build passed after replacing green/sage with navy and slate.
- Calculated color contrast: main ink on ivory 13.09:1, navy accent on ivory 14.02:1, slate text on ivory 5.36:1, slate on pale blue-gray 4.88:1, light contact text on navy 12.50:1.
- Layout, interactions and public assets were unchanged. The earlier full-browser and axe-core results apply to the initial editorial revision; fresh Safari/device review is still recommended.

## December 27 portrait and palette comparison
- Both Midnight Navy and Slate Blue production builds passed.
- Chromium checks at 1440, 1024, 820, 390 and 320px widths passed with no horizontal overflow or runtime errors. Portrait widths were 330, 330, 294, 280 and 280px respectively; résumé remained accessible.
- Automated axe-core WCAG 2 A/AA and 2.1 AA: zero violations on both palettes at desktop and mobile widths.
- Visually inspected both desktop hero presentations and Slate Blue mobile. Physical-device and Safari review remains recommended.

## Hybrid palette comparison
- TypeScript/Vite production build passed.
- Chromium checks at 1440, 1024, 820, 390 and 320px passed: no overflow or runtime errors, portrait widths unchanged, PDF response successful.
- Automated axe-core WCAG 2 A/AA and 2.1 AA: zero violations at 1440px and 390px.
- Desktop hero screenshot inspected. Safari and physical-device review remain recommended.

## Hybrid background refinement
- TypeScript/Vite production build passed.
- Chromium checks at 1440, 1024, 820, 390 and 320px passed: no horizontal overflow or runtime errors; portrait sizes retained; résumé response successful.
- Automated axe-core WCAG 2 A/AA and 2.1 AA: zero violations at 1440 and 390px.
- Desktop and mobile hero screenshots visually inspected. Safari and physical-device review remain recommended.
