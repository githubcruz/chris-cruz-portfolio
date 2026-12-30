# Portfolio quality audit — December 19, 2026

## Observed production baseline
- In the live desktop browser (1363 × 936), the homepage and Meta Blueprint case study rendered without document-level horizontal overflow. Both had one H1, and the canonical URLs used www.chriscruz.tech. Meta Blueprint had no images missing the alt attribute.
- The homepage's gallery exposed its visually hidden Close control to assistive technology; the case study's animated counters temporarily displayed numbers lower than the actual values.
- Source review: the sitemap includes the homepage, product and creative indices, the three product case studies, About, Contact, résumé and individual creative projects. Robots allows public portfolio routes. The creative routes lacked individual social-share metadata.
- Source review: the dock already reserves safe-area space and the case study layouts use responsive breakpoints. The About page could become overly cramped at the 1024 px sidebar breakpoint; the desktop section rail also suppressed the native scrollbar.

## Changes in this pass
- Keyboard skip links on primary navigation destinations, résumé, product case studies and creative detail pages; focusable content targets. Keep the visible native scrollbar and reserve mobile focus-scroll space for the dock.
- About layout stacks through the compact desktop range; improve the contrast of experience labels. Keep actual figures visible immediately (no misleading intermediate counts).
- The gallery Close control is unavailable when closed; closing with keyboard focus restores focus to the image. Preserve existing reduced-motion support.
- Video source is attached only when selected for playback; posters, autoplay-on-visibility, pause controls and reduced-motion behavior remain. No source artwork, image resolution, or video files changed.
- Consistent senior product and visual designer positioning, project-specific creative sharing metadata, and résumé wording aligned with the documented BART research contribution without claiming ownership of the deployed gates. No new outcomes or metrics added.
- Creative artwork review intentionally deferred.

## Repeatable follow-up verification
Run the optional smoke test against the built site or deployed preview:
```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node scripts/audit-portfolio.mjs https://www.chriscruz.tech
```
This checks 320, 390, 768, 1024 and 1440 px across 10 main routes, including overflow, canonical URLs, heading counts, skip links, alt attributes and runtime errors. Resource-transfer data is diagnostic only (cache/cross-origin limits apply). A Chromium emulation run is not equivalent to physical iOS/Android or Safari testing.

Manual follow-up: keyboard Tab/Shift+Tab/Enter/Escape in gallery and menu; scroll rail; verify posters and video playback; verify résumé downloads and test the contact form without sending an unsolicited message. Use Lighthouse/axe on production for performance and accessibility scores; the desktop observation/source review did not measure those scores or certify WCAG compliance. Check all physical-device layouts, zoom at 200%, and compare mobile Lighthouse runs before/after. Creative artwork content and original resolution are unchanged.

## Phase 18 — production verification (December 29, 2026)

The earlier Actions run [52603115921](https://github.com/githubcruz/chris-cruz-portfolio/actions/runs/52603115921) failed before testing: Playwright 1.51.1 could not install Chromium on the runner's Ubuntu 26.04 image. The audit workflow pins Ubuntu 24.04 and runs three independent suites against **live production**, not the PR preview:

- Accessibility/performance: indexed sitemap routes at 390 and 1440 px, axe WCAG 2/2.1 A/AA rules, metadata, image loading, actual keyboard skip-link focus, metric rendering, runtime errors, and diagnostic transfer/LCP/CLS snapshots. It saves the JSON report and first-viewport screenshots of selected pages (reduced motion).
- Design system: computed title/section/action styles against the homepage across five widths and indexed routes.
- Responsive layout: representative route gutters, hero columns, navigation targets, mobile dock behavior and overflow across six widths.

Run **Actions → Portfolio quality audit (live production) → Run workflow** after a deployment is Ready. Each suite uploads its own log and available report/screenshots even on failure. An audit triggered by a PR to the workflow still observes the currently deployed main site. These are Chromium lab checks, not field Core Web Vitals, a screen-reader test, or a WCAG conformance certification. Performance flags are diagnostic; prioritize repeatable failures and actual user impact. Do not infer scores from the runner installation alone.
