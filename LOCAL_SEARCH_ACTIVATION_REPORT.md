# ECONOVA — Local Search Activation Report

**Date:** 2026-12-15  
**Current Website:** `https://econova-1.vercel.app/`  
**GitHub Repository:** `https://github.com/dattatrayashelakepatil-beep/econova` (`main`)  

This report separates **verified facts** observed directly from live checks, **recommendations** based on official Google guidelines, and **pending owner actions** requiring account access or business approval.

---

## 1. Google Business Profile (GBP) Status

- **Verified Fact:** Public web search (`"Econova Power Solutions" Ahilyanagar OR Kedgaon Google Maps`) found **no verified, review-indexed Google Business Profile** for ECONOVA.
- **Official Guidelines Reviewed (`support.google.com/business`):**
  - If ECONOVA does not serve walk-in customers at its Kedgaon office, it must register as a **Service-Area Business (SAB)**—providing the real physical address for verification, hiding the street address from public view, and listing specific served cities (up to 20; no radius-based areas).
  - Only **one** profile per business entity is allowed; business name must match real-world signage/legal name without keyword stuffing; categories must be minimal and specific.
  - Verification for SABs commonly uses live video showing business documents matching the address plus branded equipment/materials.
- **Pending Owner Action:** Search Google Maps internally to confirm no duplicate exists, then create/verify the profile and supply business hours and authentic photos (see `LOCAL_SEARCH_OWNER_ACTIONS.md`).

---

## 2. Google Search Console (GSC) Status

- **Verified Fact:** No Search Console account access is connected to this environment, so live indexing counts, search impressions, clicks, average position, and crawl exclusions **cannot** be reported.
- **Technical Readiness Verified:** `https://econova-1.vercel.app/robots.txt` (`200 OK`), `https://econova-1.vercel.app/sitemap.xml` (`200 OK`), `<link rel="canonical">`, and `Organization`/`LocalBusiness`/`Service`/`FAQPage` JSON-LD are live. *(Sitemap accessibility does not equal Google indexing.)*
- **Owner Verification Guide:**
  - **URL-prefix property (`https://econova-1.vercel.app/`):** Use when DNS access is unavailable or for `.vercel.app` subdomains; verifies via an HTML meta tag in `index.html`.
  - **Domain property (`econovaps.com`):** Recommended once a custom domain is connected; covers all protocols and subdomains (`http`, `https`, `www`) and verifies exclusively via a **DNS TXT record** at the domain registrar.
  - After verification, submit `sitemap.xml` and request indexing for `/`.

---

## 3. Custom Domain Investigation (`econovaps.com`)

Live DNS and HTTP inspection of `https://econovaps.com` revealed important verified facts:

| Check | Verified Result on `econovaps.com` |
| --- | --- |
| **Registration & DNS** | Registered; uses GoDaddy nameservers (`ns23.domaincontrol.com`, `ns24.domaincontrol.com`) and points `A` record to `216.198.79.1` (Vercel). |
| **Live Hosting** | Active website returning `HTTP/1.1 200 OK` (`Server: Vercel`). |
| **Page Title** | `Econova Power Solution | Solar EPC Company in Maharashtra` |
| **Canonical Tag Bug** | `<link rel="canonical" href="https://www.example.com/" />` *(placeholder canonical still live on `econovaps.com`)*. |

### Assessment & Migration Plan
- **Technical Feasibility:** Migration is straightforward because `econovaps.com` already points to Vercel (`216.198.79.1`). However, **ownership is not assumed from public DNS**, and no domain or canonical change was made.
- **9-Step Migration Plan (Upon Owner Approval):**
  1. Confirm ECONOVA's GoDaddy & Vercel account ownership of `econovaps.com`.
  2. Detach `econovaps.com` / `www.econovaps.com` from the older Vercel project (if separate) and attach to this Vercel project.
  3. Verify `A` (`216.198.79.1` or Vercel-assigned) and `CNAME` (`www` → `cname.vercel-dns.com`) records in GoDaddy.
  4. Confirm automatic Vercel SSL/HTTPS provisioning.
  5. Update `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, and JSON-LD URLs in `index.html` to the chosen primary host.
  6. Configure a single primary host redirect (`www` ↔ apex, and optionally redirect `.vercel.app` → custom domain).
  7. Update `public/robots.txt` and `public/sitemap.xml` to the custom domain.
  8. Verify the custom Domain property in Google Search Console via DNS TXT and submit the updated sitemap.
  9. Monitor Search Console indexing and live HTTP headers post-migration.

---

## 4. Business Information Consistency Findings

Cross-checked `src/data/brand.ts`, `index.html`, `Footer.tsx`, `CLIENT_HANDOVER.md`, public ROC Pune records, and `econovaps.com`:

- **Consistent on `econova-1.vercel.app`:**
  - Legal Name: `ECONOVA POWER SOLUTIONS PVT. LTD.`
  - Phone / WhatsApp: `+91 87962 57005`
  - Email: `contact.econova4@gmail.com`
  - Service Areas: `Ahilyanagar`, `Pune`, `Nashik`, `Chhatrapati Sambhajinagar`
- **Inconsistencies & Unapproved Items Flagged:**
  1. **Two live websites:** `econovaps.com` (older site with `Econova Power Solution` singular and `canonical: https://www.example.com/`) vs. `econova-1.vercel.app` (`ECONOVA POWER SOLUTIONS PVT. LTD.`).
  2. **Registered Office Address:** Public ROC Pune records (`CIN: U43222PN2025PTC249381`) list *Bhushan Nagar, Kedgaon, Taluka Nagar, Ahilyanagar – 414001*; kept as city-level `Ahilyanagar, Maharashtra, India` on `econova-1.vercel.app` until owner approves publishing the street address.
  3. **Business Hours:** Not yet specified on the website or GBP.
  4. **KPIs & Portfolio:** `80+`, `600 kW`, `3+ yrs`, and the 3 sample deployments still await formal owner sign-off and site photos.

---

## 5. Portfolio Asset Requirements

- **Folder Ready:** `public/projects/` is created with [public/projects/README.md](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/public/projects/README.md).
- **Pending Client Supply:** 3 original `16:10` / `16:9` (`≥ 1600×1000 px`) site photographs and approved descriptions/metrics for `ahilyanagar-industrial-200kw`, `ahilyanagar-commercial-155kw`, and `ahilyanagar-residential-280kw`. Existing *photography pending* disclosures remain intact.

---

## 6. Local Content Opportunities

- **Already Implemented:** Enriched Residential, Industrial, and Commercial service cards (`src/data/services.ts`) with MSEDCL net-metering, PM Surya Ghar, `100 sq.ft/kW` sizing, metal-shed load/shadow audit, and LT/HT sync details, plus `FAQPage` and `["Organization", "LocalBusiness"]` JSON-LD (`index.html`).
- **Next High-Value Guides (Post-Approval):** PM Surya Ghar MSEDCL application walkthrough, Maharashtra rooftop solar cost & payback guide, MIDC industrial metal-shed solar engineering, and real Ahilyanagar case studies once photos arrive. No repetitive city doorway pages were created.

---

## 7. Search Performance Measurement Plan

| Layer | Source / Tool | What It Measures | Limitation |
| --- | --- | --- | --- |
| **Search Discovery** | Google Search Console *(pending owner setup)* | Impressions, organic clicks, CTR, average position, indexed pages | Requires owner verification |
| **Maps Visibility** | Google Business Profile *(pending owner setup)* | Maps views, direction requests, GBP calls | Requires verified GBP |
| **On-Site Funnel** | `src/utils/analytics.ts` (`econova:conversion` DOM events) | CTA clicks, estimator segment/book clicks, drawer opens/prepares, `tel:`/`wa.me`/`mailto:` handoff clicks | **In-tab DOM events only**; no persistent server storage yet; clicks measure **intent**, not confirmed enquiries |
| **Recommended Upgrade** | Vercel Web Analytics (cookie-free) or `/api/enquiry` | Persistent organic visit & funnel counts, or true confirmed enquiries | Requires owner decision (see `ANALYTICS_SETUP.md`) |

---

## 8. Summary: Completed vs. Pending

- **Completed in Repository & Live Production (`https://econova-1.vercel.app/`):**
  - Security headers (all 6), Lighthouse optimization (`95` Mobile / `100` Desktop), `robots.txt`, `sitemap.xml`, `["Organization", "LocalBusiness"]` + `Service` + `FAQPage` JSON-LD, enriched service copy, privacy disclosure, `public/projects/` structure, and full handover/SEO documentation.
- **Pending Owner Actions:** See [LOCAL_SEARCH_OWNER_ACTIONS.md](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/LOCAL_SEARCH_OWNER_ACTIONS.md) (GBP setup, Search Console verification, `econovaps.com` migration decision, 3 portfolio photos, and business/legal sign-offs).
- **Remaining Technical Limitations:** No Search Console/GBP API access, no persistent analytics sink or backend enquiry database, and dual-domain split until `econovaps.com` is consolidated.
