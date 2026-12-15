# WEBSITE QA REPORT — ECONOVA

**Date:** 2026-12-15  
**Target:** Local production build (`http://127.0.0.1:4173/`, `vite preview`)  
**Repository:** `C:\Users\Shivraj\OpenBot\Agents\agent-83a78902-f073-4d4c-a169-00c473756cab\Econova`

---

## Project Overview

ECONOVA is a single-page React 19 + TypeScript + Vite 8 application (`src/App.tsx`, `src/main.tsx`) with no client-side router; all navigation targets in-page section anchors:

- `#hero` (`HeroSection`) — Autoplaying solar overview video (`econova-hero-bg.mp4` on desktop, `econova-hero-mobile.mp4` on mobile), headline, and primary CTAs.
- `ManifestoSection` — Who We Are, Approach, Mission, and Vision statements.
- `#solar-film` (`SolarVideoSection`) — 6-stage GSAP `ScrollTrigger`-pinned, scroll-scrubbed solar panel reveal (`econova-solar-reveal.mp4` / `econova-solar-reveal-mobile.mp4`) with clickable stage pills.
- `#epc-process` (`ProcessSection`) — Sticky 6-phase EPC lifecycle tracker (`01`–`06`) synced via `IntersectionObserver`.
- `#services` (`ServicesSection`) — 6 solar service cards with segment-linked `Estimate` triggers.
- `AuthorityStrip` & `FluxBannerSection` — 6 *Why Choose Econova* commitments and performance banner.
- `#reach-metrics` (`BentoMetricsSection`) — Animated KPI counters (`80+`, `600 kW`, `3+ yrs`) and interactive Maharashtra operational reach map.
- `#projects` & `#estimator` (`PortfolioEstimatorSection` + `SolarEstimator`) — 3-item expandable project accordion and interactive ROI/capacity estimator with WhatsApp and Assessment Drawer handoff.
- `Footer` & `AssessmentDrawer` — Site-wide footer links, phone/email contact, and slide-over inquiry drawer (`mailto:` / `wa.me` / `tel:` handoff; no backend API).

---

## Testing Coverage

- **Route & Baseline Check:** Inspected `/` directly on `http://127.0.0.1:4173/`, verified `tsc -b && vite build`, `oxlint`, and asset loading (`logo-mark.png`, `logo-full.png`, hero & reveal videos).
- **Interactive Controls Tested:**
  - `FloatingNav`: Desktop nav links, mobile menu open/close, `Escape` key dismissal, `Request Site Assessment` CTA.
  - `SolarVideoSection`: Forward and reverse scroll scrubbing (`#solar-film`), stage button `04 · Exploded` click-to-scroll sync, and `prefers-reduced-motion: reduce` pause behavior.
  - `ProcessSection`: Phase jump buttons (`01`–`06`) and `aria-current="step"` state.
  - `ServicesSection`: `Estimate` button click scrolling to `#estimator` and syncing the selected customer segment (`Residential`).
  - `PortfolioEstimatorSection`: Accordion expand/collapse (`155 kW Commercial Rooftop Solar System`) and `SolarEstimator` segment tabs (`Industrial` -> `Residential`) with PM Surya Ghar subsidy calculation (`₹78,000`) and dynamic WhatsApp URL generation.
  - `AssessmentDrawer`: Controlled empty submission (blocked by native required validation), valid submission (renders confirmation card with `tel:`, `wa.me`, and sanitized `mailto:` links), `Escape` close, and reopening via `GET IN TOUCH`.

---

## Issues Found

| ID | Severity | Affected Area | Description & Reproduction |
| --- | --- | --- | --- |
| **QA-01** | **High** | `AssessmentDrawer` (`src/components/layout/AssessmentDrawer.tsx`) | Phone `<input pattern="[+0-9\s\-()]{7,20}">` threw a browser console `SyntaxError` (`Invalid regular expression: /[+0-9\s\-()]{7,20}/v`) because unescaped `(` and `)` are invalid inside a `/v` character class, disabling native pattern validation. |
| **QA-02** | **High** | `AssessmentDrawer` (`src/components/layout/AssessmentDrawer.tsx`) | After submitting the form, closing the drawer, and reopening it via `GET IN TOUCH` (`prefill = null`), `submitted` remained `true` because it only reset when `prefill` changed—leaving the user stuck on the confirmation card. |
| **QA-03** | **Medium** | `ServicesSection` → `SolarEstimator` (`src/App.tsx`, `src/components/ui/SolarEstimator.tsx`) | Clicking `Estimate` on a service card (e.g., *Residential Rooftop Solar*) scrolled to `#estimator` and set `drawerPrefill`, but `SolarEstimator` ignored the segment and stayed on `Industrial`. |
| **QA-04** | **Medium** | `FloatingNav` Mobile Overlay (`src/components/layout/FloatingNav.tsx`) | At `667×375` landscape, the mobile menu overlay (`overlayScrollH: 460px`, `vh: 375px`) had `overflowY: visible`, clipping the `Request Site Assessment` CTA (`bottom: 430px`) off-screen; also lacked `Escape` key dismissal. |
| **QA-05** | **Medium** | `AssessmentDrawer` Mobile Form (`src/components/layout/AssessmentDrawer.tsx`) | Two-column `gridTemplateColumns: '1fr 1fr'` squeezed paired inputs into ~125px columns on `320px`–`375px` viewports. |
| **QA-06** | **Low** | `ProcessSection` & `ServicesSection` | Phase buttons lacked `aria-current="step"` and had compact hit height (`20px`); `.eco-svc-arrow` was `26px` tall on mobile. |

---

## Fixes Implemented

- [AssessmentDrawer.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/layout/AssessmentDrawer.tsx):
  - Escaped parentheses in phone regex (`pattern="[+0-9\s\-\(\)]{7,20}"`), eliminating the browser console `SyntaxError`.
  - Reset `submitted` and `formError` whenever `open` becomes `true`, and added an `"Edit or submit another request"` button on the confirmation card.
  - Changed paired form grids to `repeat(auto-fit, minmax(min(100%, 200px), 1fr))` so inputs stack cleanly on narrow phones (`241px` wide at `320px` viewport).
- [FloatingNav.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/layout/FloatingNav.tsx):
  - Added `overflowY: 'auto'`, `overscrollBehavior: 'contain'`, `data-lenis-prevent`, and `gap: '1.5rem'` to the mobile navigation overlay.
  - Added `Escape` key handler to close the mobile menu.
- [App.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/App.tsx), [PortfolioEstimatorSection.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/sections/PortfolioEstimatorSection.tsx), and [SolarEstimator.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/ui/SolarEstimator.tsx):
  - Passed `estimatorPreset` (`segment` + `version`) so clicking `Estimate` on any service card switches `SolarEstimator` to that segment and its defaults.
- [ProcessSection.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/sections/ProcessSection.tsx) & [ServicesSection.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/sections/ServicesSection.tsx):
  - Added `aria-current="step"` on active EPC phase buttons and increased touch target padding (`minHeight: 32px` on phase list buttons, `min-height: 36px` on `.eco-svc-arrow`).

---

## Responsive Testing

Tested in headless Chromium device emulation against `http://127.0.0.1:4173/`:

| Viewport | Horizontal Overflow | Navigation & Layout Result |
| --- | --- | --- |
| `320×568` (Mobile XS) | None (`sw: 305 <= vw: 320`) | Mobile trigger (`38px` nav height); `econova-hero-mobile.mp4` active; drawer inputs stack cleanly (`241px` wide) after fix. |
| `360×640` (Mobile S) | None (`sw: 345 <= vw: 360`) | Mobile trigger (`38px` nav height); `econova-hero-mobile.mp4` active (`640px` hero); menu CTA reachable; drawer inputs `281px` wide; footer clean. |
| `375×667` (Mobile S/M) | None (`sw: 360 <= vw: 375`) | Clean single-column layout; no clipped text. |
| `390×844` (Mobile M) | None (`sw: 375 <= vw: 390`) | `econova-hero-mobile.mp4` (`760px` capped hero); menu CTA reachable; drawer inputs `311px` wide; footer clean. |
| `414×896` (Mobile L) | None (`sw: 399 <= vw: 414`) | `econova-hero-mobile.mp4` (`760px` capped hero); menu CTA reachable; drawer inputs `335px` wide; footer clean. |
| `430×932` (Mobile XL) | None (`sw: 415 <= vw: 430`) | `econova-hero-mobile.mp4` (`760px` capped hero); menu CTA reachable; drawer inputs `351px` wide; footer clean. |
| `667×375` (Mobile Landscape) | None | Mobile overlay scrolls (`overflowY: auto`, `scrollHeight: 516`, `clientHeight: 375`) and closes on `Escape`. |
| `768×1024` (Tablet Portrait) | None (`sw: 753 <= vw: 768`) | Mobile nav trigger active (`< 900px` breakpoint); grid sections wrap cleanly. |
| `1024×768` (Tablet Landscape) | None (`sw: 1009 <= vw: 1024`) | Desktop pill nav active; zero overflow. |
| `1366×768` (Desktop) | None | All sections, scroll-scrubbing, accordion, estimator, and drawer verified with 0 console errors. |
| `1440×900` (Desktop + Reduced Motion) | None (`sw: 1425 <= vw: 1440`) | `prefers-reduced-motion: reduce` verified: both hero and reveal videos remain paused. |

---

## Functional Testing

- **Post-fix Desktop Regression (`1366×768`):**
  - `Estimate Residential Rooftop Solar` scrolled to `#estimator` and switched `SolarEstimator` to `Residential` (`monthlyBill: 6500`, subsidy `₹78,000`).
  - `AssessmentDrawer` accepted controlled valid submission (`Assessment Request Prepared`), closed on `Escape`, and reopened fresh with the submit form visible.
  - `ProcessSection` reported `aria-current="step"` on the active phase button.
  - Zero browser console errors (`diagnostics: []`) after reloading the rebuilt bundle.

---

## Technical Verification

- **`npm run lint` (`oxlint`):** Passed with **0 errors** (5 pre-existing `react(set-state-in-effect)` warnings across `useMediaQuery.ts`, `BentoMetricsSection.tsx`, `AssessmentDrawer.tsx`, and `FloatingNav.tsx`).
- **`npm run build` (`tsc -b && vite build`):** Passed cleanly in `501ms` (`dist/` generated with TypeScript strict check).
- **Automated Tests:** No unit/E2E test runner is configured in `package.json`.

---

## Final Release Pass (2026-12-15)

### Six-Fix Regression Results (Verified on `http://127.0.0.1:4173/`)
- **Assessment form:** Whitespace-only required inputs rejected with inline alert; phone regex (`[+0-9\s\-\(\)]{7,20}`) throws 0 console errors; valid controlled submission renders `tel:`, `wa.me`, and `mailto:` handoffs; `"Edit or submit another request"` returns to editable form; closing with `Escape` and reopening resets state.
- **Service-to-estimator sync:** Verified all 3 segments (`Estimate Residential Rooftop Solar` → `₹6,500` bill / `₹78,000` subsidy; `Estimate Commercial Solar` → `₹65,000` bill + Commercial WhatsApp URL; `Estimate Industrial Rooftop Solar` → `₹1,25,000` bill + Industrial WhatsApp URL).
- **Mobile navigation & accessibility:** Verified all 4 additional mobile viewports (`360×640`, `390×844`, `414×896`, `430×932`), `Escape` dismissal, landscape scrolling, `aria-current="step"`, and `prefers-reduced-motion: reduce`.

### Portfolio Photo Placeholders Resolution
- **Inspected:** Checked `public/` and `src/data/portfolio.ts`. No authentic site photographs exist in the repository (`public/images/` contains only brand logos; `public/video/` contains 3D renders).
- **Updated:** Replaced developer-facing `SITE PHOTO SLOT` and `` (`photoPath`) `` text in `PortfolioEstimatorSection.tsx` with brand-consistent `INSTALLATION DOCUMENTATION` / `Verified site photography pending client upload` without fabricating stock or AI project imagery.
- **Photography still required from client (3 `16:10` or `16:9` assets under `public/projects/`):**
  1. `200 kW` Industrial Rooftop Solar Plant (Ahilyanagar)
  2. `155 kW` Commercial Rooftop Solar System (Ahilyanagar)
  3. `280 kW` Residential Rooftop Solar Deployment (Ahilyanagar)

### Remaining Issues
- **Placeholder Data & Photo Slots:** The 3 portfolio cards await real client `photoPath` assets, and placeholder metrics/contact details remain subject to client sign-off.
- **No Backend Form Endpoint:** `AssessmentDrawer` prepares a client-side summary with `tel:`, `wa.me`, and `mailto:` handoffs; actual email/WhatsApp delivery depends on the visitor's local mail/WhatsApp client.

---

## Final Assessment

**Ready for production deployment:** All functional, responsive (across `320px`–`1440px`), and console-error bugs identified during QA are fixed, verified in browser regression, and pass `tsc -b`, `oxlint`, and `vite build`. Real project photographs should be added once supplied by ECONOVA.
