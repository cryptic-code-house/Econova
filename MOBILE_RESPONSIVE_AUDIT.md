# ECONOVA Mobile Video & Scroll Experience Audit

**Date:** 2026-12-15  
**Repository:** `Econova`  
**Scope:** Mobile hero video redesign, mobile scroll-controlled visualization (`#solar-film`), touch scroll synchronization, responsive breakpoints (`320px`–`1440px`), and performance optimization without regressing desktop.

---

## 1. Original Problems Identified

1. **Mobile Hero Framing & Height (`HeroSection.tsx`):**
   - `econova-hero-bg.mp4` (`848×478`, 16:9 landscape, `1.07 MB`) was rendered full-bleed with `object-position: center center` inside `min-height: 100svh`. Because the solar panel subject sits on the right ~65% of the frame, portrait phone viewports (`375×844` / `390×844`) cropped off the panel edges and centered on the out-of-focus background wall.
   - No separate mobile video or poster source existed.
2. **Mobile Scroll-Controlled Visualization Disabled (`SolarVideoSection.tsx`):**
   - `useScrollScrub` was hardcoded to `!isMobile && !reducedMotion`, completely disabling GSAP `ScrollTrigger` pinning and touch-scroll scrubbing on all phones (`< 768px`).
   - Mobile rendered a static `16:9` thumbnail (`211px` tall at `375px` width) with a ~250px empty `#d9dfe4` gap below it and 6 small `29px`-tall buttons that only mutated `video.currentTime` without scroll sync.
   - Mobile downloaded the full `13.63 MB` `1920×1080` `econova-solar-reveal.mp4` file.
3. **Responsive Grid Overflow Risk & Touch Targets:**
   - `Footer.tsx`, `SolarEstimator.tsx`, and `PortfolioEstimatorSection.tsx` used `minmax(280px, 1fr)` / `minmax(290px, 1fr)` / `paddingLeft: min(136px, 12vw)`, risking tight or clipped layouts on `320px` viewports.
   - `ProcessSection.tsx` phase tracker buttons were `3px` tall, and `FloatingNav.tsx` brand subtitle wrapped onto two lines at `320px`.

---

## 2. Root Causes

- **Landscape-only video assets:** Both hero and reveal videos were authored at 16:9 landscape; the hero lacked a portrait crop around the subject, and the reveal video lacked a lightweight mobile encode.
- **Branching away from ScrollTrigger on mobile:** `SolarVideoSection.tsx` disabled `ScrollTrigger` on `< 768px` instead of adapting the pinned composition (`100dvh`, `+=200%` scroll distance, `object-fit: contain` on `#d9dfe4`) for touch viewports.
- **Decoupled stage-button handler:** `jumpToStage` set `video.currentTime` directly instead of scrolling to the corresponding `ScrollTrigger` progress offset.
- **Inherited white text on light surface:** The mobile top stage header in `SolarVideoSection.tsx` inherited `var(--color-primary-text)` (`#eeeeee`) over `#d9dfe4` until explicitly set to `#000000` (caught during live screenshot inspection).

---

## 3. Files Inspected & Changed

### Inspected
- `src/App.tsx`, `src/hooks/useMediaQuery.ts`, `src/hooks/useSmoothScroll.ts`
- `src/styles/global.css`, `src/styles/tokens.css`
- `src/components/sections/HeroSection.tsx`, `src/components/sections/SolarVideoSection.tsx`, `src/components/sections/ProcessSection.tsx`, `src/components/sections/ServicesSection.tsx`, `src/components/sections/FluxBannerSection.tsx`, `src/components/sections/BentoMetricsSection.tsx`, `src/components/sections/PortfolioEstimatorSection.tsx`
- `src/components/layout/FloatingNav.tsx`, `src/components/layout/Footer.tsx`, `src/components/ui/SolarEstimator.tsx`, `src/components/three/SolarFluxShader.tsx`
- `public/video/econova-hero-bg.mp4`, `public/video/econova-solar-reveal.mp4`

### Changed
- `public/video/econova-hero-mobile.mp4` *(new, 497,756 bytes, `432×540` 4:5 portrait crop from licensed `econova-hero-bg.mp4`)*
- `public/video/hero-poster-mobile.jpg` *(new, 14,928 bytes)*
- `public/video/econova-solar-reveal-mobile.mp4` *(new, 3,156,381 bytes, `854×480` all-intra from `econova-solar-reveal.mp4`)*
- `src/components/sections/HeroSection.tsx` — responsive mobile/desktop video & poster selection, `minHeight: min(100svh, 760px)` on mobile, mobile vertical contrast scrim; desktop unchanged.
- `src/components/sections/SolarVideoSection.tsx` — unified `ScrollTrigger` + single rAF seek loop for both desktop (`+=320%`) and mobile (`+=200%`), `100dvh` pinned mobile composition with safe-area padding, `object-fit: contain` `16:9` stage framing (`maxHeight: 40dvh`), `#000000` mobile eyebrow/text contrast, `38px`-tall 2×3 stage selector buttons synced via `scrollTo`, and reduced-motion fallback.
- `src/App.tsx` — passed `isMobile` to `HeroSection` and `onScrollToY` to `SolarVideoSection`.
- `src/components/layout/FloatingNav.tsx` — prevented brand lockup wrapping at `320px`.
- `src/components/layout/Footer.tsx`, `src/components/ui/SolarEstimator.tsx`, `src/components/sections/PortfolioEstimatorSection.tsx` — `minmax(min(100%, ...), 1fr)` and responsive mobile padding for `320px` safety.
- `src/components/sections/ProcessSection.tsx` — expanded phase tracker button hit target to `28px` height while preserving the `4px` visual hairline.

---

## 4. Verification & Viewport Test Matrix

All browser tests were executed against the live Vite dev server (`http://127.0.0.1:3001/`) in `openbot_browser` with zero console errors.

| Viewport | Device / Class | Horizontal Overflow | Video Sources Verified | Result |
| --- | --- | --- | --- | --- |
| `320×568` (inner `304px`) | Short / Small Phone | None (`scrollWidth: 305`) | `econova-hero-mobile.mp4`, `econova-solar-reveal-mobile.mp4` | Pass |
| `360×640` (inner `344px`) | Android Phone | None (`scrollWidth: 345`) | Mobile sources | Pass |
| `390×844` (inner `375px`) | Primary Mobile | None (`scrollWidth: 375`) | Mobile sources; forward (`4.13s`), reverse (`2.05s`), stage tap (`4.45s`), release (`5.92s`) | Pass |
| `430×932` (inner `415px`) | Large Phone | None (`scrollWidth: 415`) | Mobile sources | Pass |
| `768×1024` (inner `752px`) | Tablet Portrait | None (`scrollWidth: 753`) | Desktop sources (`>= 768px`) | Pass |
| `1024×768` (inner `1008px`) | Tablet Landscape | None (`scrollWidth: 1009`) | Desktop nav + layout | Pass |
| `1366×768` (inner `1351px`) | Laptop Desktop | None (`scrollWidth: 1351`) | Desktop layout | Pass |
| `1440×900` (inner `1424px`) | Reference Desktop | None (`scrollWidth: 1425`) | Desktop sources; forward (`4.19s`), reverse (`1.79s`) | Pass |

### Build & Lint Results
- `npm run lint` (`oxlint`): **0 errors** (4 pre-existing `react(set-state-in-effect)` warnings in `useMediaQuery.ts`, `BentoMetricsSection.tsx`, `AssessmentDrawer.tsx`, `FloatingNav.tsx`).
- `npm run build` (`tsc -b && vite build`): **Passed** cleanly in `585ms`.

---

## 5. Distinction: Fixed vs. Tested vs. Remaining

- **Issues actually fixed:** Mobile hero 4:5 portrait crop & payload reduction; mobile `#solar-film` scroll scrubbing, pinning, stage-tap scroll sync, `77%` lighter all-intra mobile video (`13.63 MB` → `3.16 MB`), and `#000000` eyebrow contrast; `320px` grid/nav responsiveness; `ProcessSection` phase tracker touch targets.
- **Tests successfully completed:** TypeScript check + Vite production build; `oxlint`; live browser DOM, video-source, scroll-sync, stage-button, and screenshot verification across `320×568`, `360×640`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1366×768`, and `1440×900`.
- **Tests not performed:** Physical iOS Safari / Android Chrome hardware touch-inertia testing (verified via desktop Chromium device emulation only); `reducedMotion: true` browser toggle was verified by code path only; no automated unit/E2E test suite exists in `package.json`.
- **Remaining limitations:** Changes are saved locally in `Econova` and have not yet been committed or pushed to GitHub.
