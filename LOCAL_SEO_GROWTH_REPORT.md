# ECONOVA — Local SEO & Organic Growth Report

**Date:** 2026-12-15  
**Live Website:** `https://econova-1.vercel.app/`  
**GitHub Repository:** `https://github.com/dattatrayashelakepatil-beep/econova` (`main`)  

---

## 1. Verified Business Information

| Field | Status on Website (`src/data/brand.ts`) | Verification Notes |
| --- | --- | --- |
| **Legal Name** | `ECONOVA POWER SOLUTIONS PVT. LTD.` | Matches public ROC Pune corporate registry (`CIN: U43222PN2025PTC249381`, incorporated `2025-12-15`). |
| **Primary Location** | `Ahilyanagar, Maharashtra, India` | Public corporate directories list registered office at *Bhushan Nagar, Kedgaon, Taluka Nagar, Ahilyanagar, Maharashtra – 414001*; kept as city-level on the website pending owner approval to publish street address. |
| **Verified Service Areas** | `Ahilyanagar`, `Pune`, `Nashik`, `Chhatrapati Sambhajinagar` | Consistently represented in `brand.ts`, `Footer.tsx`, and `index.html` JSON-LD `areaServed`. |
| **Offerings** | Residential Rooftop, Industrial Rooftop, Commercial Solar, Ground-Mounted Solar, Solar O&M, Solar Consultancy | 6 services in `src/data/services.ts`. |
| **Contact Channels** | `+91 87962 57005` (`tel:` / `wa.me`), `contact.econova4@gmail.com` (`mailto:`) | Consistent across `FloatingNav`, `Footer`, `SolarEstimator`, `AssessmentDrawer`, and JSON-LD. |
| **Portfolio & KPIs** | `200 kW` Industrial, `155 kW` Commercial, `280 kW` Residential (Ahilyanagar); `80+` Projects, `600 kW`, `3+ yrs` | Yield/CO₂ figures marked `(est.)`; site photos pending (`public/projects/`); KPIs awaiting formal owner sign-off. |

---

## 2. Keyword Research & Search Intent Analysis

No search volumes, keyword difficulty scores, or ranking positions are fabricated below; clusters are derived from live solar search behavior in Maharashtra (MSEDCL jurisdiction) and real customer questions.

| Cluster | Representative Search Queries | Primary Intent | Target Section / Asset |
| --- | --- | --- | --- |
| **Local EPC (Core)** | `solar EPC company in Ahilyanagar`, `solar company Pune`, `industrial solar Nashik`, `commercial solar Chhatrapati Sambhajinagar` | Commercial / Local | Homepage Hero, Services, JSON-LD `LocalBusiness` |
| **Residential + Subsidy** | `rooftop solar installation for home Maharashtra`, `PM Surya Ghar subsidy Maharashtra MSEDCL`, `3kW solar system price with subsidy` | Commercial / Informational | Service Card `01`, `SolarEstimator` (Residential), FAQ JSON-LD |
| **Commercial & Industrial** | `industrial rooftop solar EPC Maharashtra`, `factory shed solar installation MIDC`, `commercial solar ROI payback` | High-value B2B Commercial | Service Cards `02`–`04`, `SolarEstimator` (Ind/Com), Portfolio |
| **Cost & Sizing** | `rooftop solar cost per kW Maharashtra`, `how much roof area for 1kW solar`, `MSEDCL net metering process` | Informational → Consideration | `SolarEstimator`, `ProcessSection` (`01`–`06`), FAQ JSON-LD |
| **O&M & Advisory** | `solar plant O&M services Maharashtra`, `solar feasibility consultancy` | B2B Service | Service Cards `05`–`06` |

---

## 3. Local SEO Strategy & Opportunities

### Implemented Improvements
- **Upgraded Structured Data (`index.html`):** Updated `@type` to `["Organization", "LocalBusiness"]` with `areaServed` (`Ahilyanagar`, `Pune`, `Nashik`, `Chhatrapati Sambhajinagar`), `telephone`, `email`, and `image` without inventing an unapproved street address or fake ratings.
- **Added `FAQPage` Structured Data (`index.html`):** Covers 5 verified customer questions (EPC services across Maharashtra, PM Surya Ghar ₹30k/₹60k/₹78k subsidy tiers, `~100 sq.ft/kW` roof requirement, C&I subsidy eligibility, and MSEDCL net-metering).
- **Refined Meta Description (`index.html`):** Naturally incorporates residential, commercial, industrial solar EPC, MSEDCL net-metering, and PM Surya Ghar across all four served cities.

### Location Landing Pages Evaluation
- **Recommendation:** Do **not** create repetitive city doorway pages (e.g., `/solar-pune`, `/solar-nashik`) with swapped city names.
- **When to add dedicated pages later:** Only create a city page (e.g., `/pune-industrial-solar`) when ECONOVA can include city-specific completed case studies, authentic photos, MIDC/industrial belt specifics (e.g., Waluj/Shendra MIDC in Chhatrapati Sambhajinagar, Chakan/Pimpri-Chinchwad in Pune, Ambad/Satpur in Nashik), and MSEDCL circle details.

---

## 4. Google Business Profile (GBP) Readiness

- **Current Status:** Public web search for `"Econova Power Solutions" Ahilyanagar OR Kedgaon Google Maps` did not surface a verified, review-indexed Google Business Profile listing.
- **Owner Setup Checklist (Requires Owner Account):**
  1. Search Google Maps first to confirm no auto-generated or duplicate listing exists before creating one.
  2. Claim/create **ECONOVA POWER SOLUTIONS PVT. LTD.** with primary category **Solar Energy Equipment Supplier** / **Solar Energy Contractor** (as available in GBP).
  3. Confirm whether to display the registered Kedgaon, Ahilyanagar office address or operate as a **Service-Area Business** covering Ahilyanagar, Pune, Nashik, and Chhatrapati Sambhajinagar.
  4. Use exact NAP consistency: `+91 87962 57005`, `https://econova-1.vercel.app/` (or custom domain once live), and verified business hours.
  5. Upload authentic site/team/equipment photos (no stock images) and request genuine post-commissioning reviews from real clients.

---

## 5. Service Offering & Portfolio SEO Improvements

- **Implemented (`src/data/services.ts`):** Enriched Residential, Industrial, and Commercial cards with concrete search-relevant specifics—MSEDCL net-metering, PM Surya Ghar guidance, `100 sq.ft/kW` sizing, metal-shed structural/shadow audits, LT/HT sync, and daytime tariff offsetting—while preserving the 3×2 card design and zero keyword stuffing.
- **Future Multi-Page Path (Optional):** Because the site is currently a single-page application (`/`), dedicated URLs (`/residential-solar`, `/commercial-solar`, `/industrial-solar`) and project detail URLs (`/projects/ahilyanagar-industrial-200kw`, etc.) should be added only when the client supplies authentic site photography (`public/projects/`) and deeper technical/case-study copy for each page.

---

## 6. Recommended Content Strategy (High-Intent Articles)

Publish only when ECONOVA is ready to add a `/guides` or `/insights` section with owner-reviewed technical details:

| # | Main Topic | Target Audience | Search Intent | Supporting Questions | Reliable Sources & Required Info | Internal Link Target |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **PM Surya Ghar Subsidy Guide for MSEDCL Homes** | Homeowners in Ahilyanagar, Pune, Nashik | Informational → Lead | Eligibility, ₹30k/₹60k/₹78k tiers, DCR module rules, `pmsuryaghar.gov.in` + MSEDCL i-SMART steps | Verified `2026-12-15` via `pmsuryaghar.gov.in` & `mahadiscom.in` | `#estimator` (Residential) |
| 2 | **Rooftop Solar Cost & Payback in Maharashtra** | Residential & C&I buyers | Commercial Investigation | Cost per kW, tariff impact, 3–5 yr payback drivers | Verified `solarCalculations.ts` assumptions + client-approved range | `#estimator` |
| 3 | **Industrial Metal-Shed Solar Engineering (MIDC Guide)** | Factory & plant owners | B2B Commercial | Non-penetrating clamps, wind load, LT/HT sync | Client engineering specs & real MIDC project photos | `#services` (Industrial) |
| 4 | **MSEDCL Net-Metering Process Explained** | All grid-tied prospects | Informational | Feasibility approval, bi-directional meter, timeline | `mahadiscom.in` / MSEDCL i-SMART official docs | `#epc-process` |
| 5 | **How Much Roof Area & Load Do You Need?** | Homeowners & commercial managers | Informational | `100 sq.ft/kW` rule, shading, RCC vs tin shed | Internal EPC engineering standards | `#estimator` |
| 6 | **Residential vs. Commercial/Industrial Solar** | Business owners & housing societies | Comparison | Subsidy vs tariff offset, 3-phase sizing, O&M | MNRE & MSEDCL tariff rules | `#services` |
| 7 | **Solar O&M Checklist for Maharashtra Summers & Monsoons** | Existing plant owners | Service / Retention | Cleaning frequency, inverter checks, generation tracking | Internal O&M SOPs | `#services` (Solar O&M) |
| 8 | **200 kW / 155 kW / 280 kW Ahilyanagar Case Studies** | Local B2B & residential buyers | Trust / Proof | Actual kWh generation, roof challenge, commissioning | **Requires client photos & verified post-install data** | `#projects` |

---

## 7. Competitor Research (Verified Service Areas)

Public search across ECONOVA's four served districts shows active regional EPC competitors:
- **Ahilyanagar / Pune / Nashik:** *Suravi Solar Systems*, *SP Enterprises*, *Aviraj Renewable Powertech*, *NJ Engineering* — typically highlight turnkey EPC, MSEDCL net-metering, PM Surya Ghar assistance, and multi-district execution.
- **Chhatrapati Sambhajinagar (Waluj / Shendra / Chikalthana MIDC):** *OE Solar*, *Resonant Solar*, *Bades Solar*, *Poonam Energy* — position around MIDC industrial sheds, Tier-1 brands (Tata, Waaree, Adani), and CapEx vs. OPEX/RESCO models.
- **Opportunity for ECONOVA:** Most regional competitors rely on generic template websites. ECONOVA's interactive 3D/scroll-scrubbed engineering walkthrough, instant transparent ROI estimator, and sub-second desktop / 95+ mobile Lighthouse performance provide a clear differentiation advantage once paired with **real Ahilyanagar project photos** and **verified Google Business Profile reviews**.

---

## 8. Google Search Console & Indexing

- **Implemented:** `public/robots.txt`, `public/sitemap.xml`, `<link rel="canonical" href="https://econova-1.vercel.app/" />`, and JSON-LD are live and return HTTP `200`. *(Accessibility of `sitemap.xml` does not mean Google has indexed the site yet.)*
- **Owner Checklist (Manual Access Required):**
  1. Sign in to [Google Search Console](https://search.google.com/search-console) and add property `https://econova-1.vercel.app/` (URL-prefix verification via HTML tag or Google Analytics, or DNS TXT if using a custom domain).
  2. Submit `https://econova-1.vercel.app/sitemap.xml`.
  3. Run **URL Inspection → Request Indexing** for `/`.
  4. Monitor **Pages / Indexing**, **Mobile Usability**, and **Search Performance** queries over the next 2–4 weeks.

---

## 9. Custom Domain Readiness

- **Current Production URL:** `https://econova-1.vercel.app/`
- **Observation from Search:** Public corporate/web results reference `econovaps.com` alongside *Econova Power Solutions Pvt. Ltd.* No domain purchase or DNS change was made without owner instruction.
- **Migration Checklist (When Owner Approves Custom Domain):**
  1. Add the custom domain (e.g., `www.econovaps.com` / `econovaps.com`) in **Vercel → Project Settings → Domains** and configure `A` / `CNAME` DNS records.
  2. Confirm automatic Vercel SSL/HTTPS certificate issuance and set a single primary host (redirect `www` → apex or vice versa, and optionally redirect `.vercel.app` → custom domain).
  3. Update `canonical`, `og:url`, `og:image`, `twitter:image`, and JSON-LD URLs in `index.html`, plus `public/robots.txt` and `public/sitemap.xml`.
  4. Verify the new domain in Google Search Console and submit the updated sitemap.

---

## 10. Organic Conversion Measurement

- **Current Capabilities (`src/utils/analytics.ts`):** Tracks non-PII browser `econova:conversion` events for `cta_click`, `service_estimate_click`, `estimator_segment_change`, `estimator_book_click`, `drawer_open`, `drawer_prepare`, and `handoff_click` (`phone` | `whatsapp` | `email`).
- **Clear Distinction:**
  - *Measured today (in-tab only):* Estimator interactions, CTA clicks, drawer opens/prepares, and WhatsApp/Phone/Email handoff clicks.
  - *Not measured today:* Organic search visits (requires Google Search Console + privacy-safe analytics), service section scroll depth, and **actual confirmed enquiries** (clicking `wa.me` or `mailto:` records intent, not confirmed delivery).
- **Recommended Next Step:** Enable **Vercel Web Analytics** (cookie-free) and forward `econova:conversion` events to it, or add a first-party `/api/enquiry` endpoint when ready for confirmed lead tracking (see `ANALYTICS_SETUP.md`).

---

## 11. Outstanding Business-Owner Requirements

1. **Supply 3 authentic `16:10` / `16:9` project photos** (`public/projects/`) and approve project summaries.
2. **Confirm company metrics** (`80+`, `600 kW`, `3+ yrs`) and whether to publish the Kedgaon, Ahilyanagar street address.
3. **Claim & verify Google Business Profile** and **Google Search Console**.
4. **Decide on custom domain** (e.g., `econovaps.com`) before scaling content or backlinks.
