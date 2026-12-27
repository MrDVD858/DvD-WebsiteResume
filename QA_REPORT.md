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


## v3 — Modern Executive preview validation plan (December 27, 2026)

The preceding results are for earlier v2.1 and hybrid layouts. They are historical baselines, not test results for v3.

- Starting production commit: `f54bece4dcbf64e6f1dbebeb5ccdb87e4f2600da`.
- Development branch: `redesign/astra-v3`. Verify Cloudflare builds it as Preview, without changing production.
- Local dependency installation could not complete in the restricted development environment: npm registry DNS unavailable and the required packages were not present in the offline cache. Use the existing Cloudflare Pages `npm run build` as the compilation check.
- After the build, review the rendered preview at desktop, tablet, mobile and 320px widths, test navigation, native disclosures, focus behavior, PDF response, asset loads and width overflow. Check any remaining visual refinements independently in Phase 5; complete the full accessibility and cross-browser QA in Phase 6.
- Preserve portrait and résumé Git blobs unchanged; verify the production ref stays at the starting commit. No production release during Phase 4.

### Phase 4 results — rendered Cloudflare preview

- Cloudflare Pages completed the existing TypeScript/Vite production build for commit `b2c73538c22bec663478ec10cd4bb0022fb7b056`. Branch preview: https://redesign-astra-v3.dvd-websiteresume.pages.dev/.
- Rendered browser checks on that deployment (the browser includes a 15px scrollbar):

| Viewport (CSS px) | Document client / scroll width | Portrait width | Result |
| --- | --- | --- | --- |
| 1440 × 900 | 1425 / 1425 | 264px | Pass |
| 1024 × 768 | 1009 / 1009 | 240px | Pass |
| 820 × 1180 | 805 / 805 | 226px | Pass |
| 390 × 844 | 375 / 375 | 105px | Pass |
| 320 × 700 | 305 / 305 | 88px | Pass |

At each size, all internal anchors resolved, the 800px source portrait loaded, and four career metrics, six project disclosures, four career disclosures and four résumé links were present. Desktop homepage, leadership, project and contact sections and mobile hero/career layouts were visually inspected. The mobile menu opened and closed, Escape returned focus to the menu control, and selecting Career closed the menu and focused the destination section. The document management and previous-role disclosures expanded and collapsed. Browser warning/error log was empty at the inspected desktop state.

The navigation résumé download completed; its 37,229-byte PDF Git blob hash matched the original (`80c4a13ea3e0bea43afc19e5ad5f931880b14aa8`). Both public photograph and résumé blobs, locally hosted fonts and dependency manifests are identical to main. In the public browser, devando.dev still rendered the v2.1 hero. GitHub main remained at `f54bece4dcbf64e6f1dbebeb5ccdb87e4f2600da`.

A documentation-only follow-up records this validation. Independent design review, full automated accessibility and performance tests, physical-device/Safari/Firefox verification and final refinements remain for Phases 5–6. No production settings or branch changes.


## Phase 6 polish verification (December 27, 2026)

- Cloudflare branch preview rendered the revised six-person introduction, revised styles and project copy after the development commits. This is evidence that its configured TypeScript/Vite build completed. Local `npm run build` was unavailable because this environment could not resolve the npm registry and lacked cached dependencies.
- Browser viewport checks at 1440 × 900, 768 × 1024, 390 × 844 and 320 × 700 showed no horizontal overflow. The 390px first-screen actions ended at approximately 754px. At 320px, the page remains readable and the actions require scrolling.
- The original 800px portrait loaded. All internal anchors resolved. The four résumé links point to `/resume.pdf`, and that URL opened in the browser PDF viewer. The original portrait and résumé blobs were not edited.
- Keyboard check: Tab from the final mobile menu link moved to LinkedIn and closed the menu, leaving focus visible. Escape closed an open menu and returned focus to the menu button. Native project and career disclosures remain in the rendered page.
- Visual inspection covered desktop, tablet, 390px and 320px responsive layouts. Full axe automation, physical device, Safari, Firefox and 200% browser zoom were not run in this environment. No WCAG conformance claim is made.
- GitHub main remains at `f54bece4dcbf64e6f1dbebeb5ccdb87e4f2600da`; the Cloudflare branch preview is https://redesign-astra-v3.dvd-websiteresume.pages.dev/.
