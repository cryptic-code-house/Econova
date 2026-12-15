# ECONOVA — Deployment & Maintenance Guide

## 1. How the Website Is Deployed

- **Hosting Platform:** Vercel
- **Production URL:** `https://econova-1.vercel.app/`
- **GitHub Source:** `https://github.com/dattatrayashelakepatil-beep/econova`
- **Production Branch:** `main`
- **Build Command:** `npm run build` (`tsc -b && vite build`)
- **Output Directory:** `dist/`

Every push to the `main` branch on `dattatrayashelakepatil-beep/econova` automatically triggers a Vercel production build and deployment.

---

## 2. Where Important Configuration Lives

| File | Purpose |
| --- | --- |
| `vercel.json` | Production HTTP security headers (6 headers) and `Cache-Control` rules for `/assets/*`, `/video/*`, and `/images/*` |
| `public/_headers` | Mirror security headers for Netlify / Cloudflare Pages compatibility |
| `index.html` | Page `<title>`, meta description, canonical URL, Open Graph / Twitter tags, Google Fonts, and JSON-LD structured data |
| `public/robots.txt` & `public/sitemap.xml` | Search engine crawler rules and canonical sitemap |
| `src/data/brand.ts` | Company name, descriptions, phone, WhatsApp digits, email, regions, and KPI stats |
| `src/data/services.ts` | 6 Solar EPC service cards |
| `src/data/portfolio.ts` | 3 featured Ahilyanagar portfolio deployments and `photoPath` references |
| `src/data/epcProcess.ts` | 01–06 EPC lifecycle stages |
| `src/utils/solarCalculations.ts` | ROI estimator formulas, tariffs, capex baselines, PM Surya Ghar subsidy logic, and WhatsApp message builder |
| `src/utils/analytics.ts` | Privacy-safe `econova:conversion` DOM event dispatcher |

---

## 3. How to Check Deployment Status & Identify Failures

1. **In GitHub:** Open `https://github.com/dattatrayashelakepatil-beep/econova/commits/main`. A green checkmark next to the latest commit means the Vercel deployment succeeded; a red `×` means the build failed.
2. **In Vercel Dashboard:** Open the `econova` project → **Deployments**. Click any failed deployment to view the build log (most common causes are TypeScript errors from `tsc -b` or invalid JSON in `vercel.json`).
3. **Verify Live Production:**
   - Open `https://econova-1.vercel.app/` and check browser DevTools Console (`0` errors expected).
   - Verify `https://econova-1.vercel.app/robots.txt` and `https://econova-1.vercel.app/sitemap.xml` return HTTP `200`.

### How to Verify Security Headers
Run from any terminal (PowerShell or bash):
```powershell
curl.exe -sI https://econova-1.vercel.app/
```
Confirm all 6 headers are present in the response:
- `Content-Security-Policy`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`
- `Strict-Transport-Security`

---

## 4. Local Development & Pre-Push Verification

Before pushing any code change to `main`, run:
```powershell
npm run lint
npm run build
npm run preview
```
- `npm run lint` must exit with `0` errors.
- `npm run build` runs strict TypeScript checking (`tsc -b`) and builds `dist/`.
- Push to the production remote: `git push target main`.

---

## 5. Which Changes Require Developer Involvement

- **Content / Contact / Pricing Updates:** Small edits to `src/data/*.ts`, `src/utils/solarCalculations.ts`, or adding approved photos to `public/projects/` require a developer (or someone comfortable with Git) to edit, run `npm run build`, and push to `main`.
- **Custom Domain Setup:** Connecting a custom domain in Vercel and updating `canonical`, `og:url`, `robots.txt`, `sitemap.xml`, and JSON-LD in `index.html`.
- **Analytics or Backend Forms:** Adding Vercel Web Analytics, GA4, or a server-side `/api/enquiry` form endpoint requires code changes and updating `Content-Security-Policy` in `vercel.json`.
- **No-Code Owner Actions:** Managing Google Search Console, viewing Vercel deployment status, and replying to WhatsApp/Email/Phone enquiries do not require a developer.
