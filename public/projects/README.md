# ECONOVA Portfolio Site Photography (`public/projects/`)

This folder is reserved for **authentic, client-approved project photographs** of completed ECONOVA solar installations.  
Until verified photos are added here and wired in `src/data/portfolio.ts` (`photoPath`), the website displays an honest `INSTALLATION DOCUMENTATION — Verified site photography pending client upload` frame.

## Expected Filenames

| Project ID (`src/data/portfolio.ts`) | Project | Expected File Path |
| --- | --- | --- |
| `ahilyanagar-industrial-200kw` | 200 kW Industrial Rooftop Solar Plant — Ahilyanagar | `public/projects/ahilyanagar-industrial-200kw.webp` (or `.jpg`) |
| `ahilyanagar-commercial-155kw` | 155 kW Commercial Rooftop Solar System — Ahilyanagar | `public/projects/ahilyanagar-commercial-155kw.webp` (or `.jpg`) |
| `ahilyanagar-residential-280kw` | 280 kW Residential Rooftop Solar Deployment — Ahilyanagar | `public/projects/ahilyanagar-residential-280kw.webp` (or `.jpg`) |

## Image Requirements

- **Authenticity:** Original site photographs only (no stock photos, competitor photos, or AI-generated images).
- **Orientation & Aspect Ratio:** Landscape `16:10` or `16:9` (matches the `aspectRatio: '16 / 10'` card container in `PortfolioEstimatorSection.tsx`).
- **Resolution:** At least `1600 × 1000 px` (or `1920 × 1080 px`), exported as optimized `.webp` or `.jpg` under `350 KB` per image.
- **Suggested Shots:** Clear wide-angle rooftop/array overview plus visible mounting structure, string inverters, or earthing/ACDB equipment where available.
- **Privacy & Approval:** Ensure no visible vehicle plates, private faces, or client branding appear without written permission.
- **Integration:** After placing the files here, set `photoPath: '/projects/<filename>'` on the matching entry in `src/data/portfolio.ts`, run `npm run build`, and push to `main`.
