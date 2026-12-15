# ECONOVA — Local Search Owner Action Checklist

This checklist lists every approval, account step, and asset needed from the **ECONOVA POWER SOLUTIONS PVT. LTD.** business owner to activate real-world visibility on **Google Search** and **Google Maps**. No technical background is needed—each item explains what is needed, why it matters, who provides it, and what happens next.

---

## 1. Account Access (Google Business Profile & Search Console)

### 1A. Google Business Profile (GBP) Setup & Verification
- **What is required:**
  - Check Google Maps first to confirm no listing already exists for *Econova Power Solutions* in Ahilyanagar.
  - Create/claim one official profile using the business Google account.
  - **Primary Category:** *Solar Energy Equipment Supplier* (or *Solar Energy Contractor*, whichever exact category GBP offers; keep categories minimal and accurate).
  - **Address vs. Service Area:** If customers do not visit the Kedgaon office as a walk-in showroom, follow Google's Service-Area Business rule: enter the real physical address for verification, then **hide the street address** from the public and list only the confirmed service areas (**Ahilyanagar, Pune, Nashik, Chhatrapati Sambhajinagar**).
  - **Verification:** Complete Google's video/postcard verification (video typically shows business registration/utility bill matching the address plus branded equipment/paperwork).
- **Why it matters:** Without a verified Google Business Profile, ECONOVA cannot appear in the Google Maps local pack or collect verified customer reviews.
- **Who needs to provide it:** Business owner / authorized director.
- **What happens after approval:** Once verified, we align the GBP website link, phone (`+91 87962 57005`), business hours, and authentic project photos with the website.

### 1B. Google Search Console (GSC) Verification & Sitemap Submission
- **What is required:**
  - Sign in to [Google Search Console](https://search.google.com/search-console) with the business Google account.
  - **For `https://econova-1.vercel.app/` (current site):** Add a **URL-prefix property** and verify using the HTML meta tag method (send us the `<meta name="google-site-verification" ...>` tag to add to `index.html`, or grant delegated Search Console access).
  - **If migrating to `econovaps.com`:** Add a **Domain property** (`econovaps.com`) and verify via a **DNS TXT record** in GoDaddy (`domaincontrol.com`).
  - Submit `sitemap.xml` and click **Request Indexing** on the homepage.
- **Why it matters:** Search Console shows whether Google has indexed the site, which search queries bring impressions/clicks, and whether any mobile or crawl issues exist.
- **Who needs to provide it:** Business owner (for Google account) + domain registrar access if verifying a Domain property.
- **What happens after approval:** We monitor indexing status, fix any reported crawl/canonical issues, and track real organic impressions and clicks.

---

## 2. Business Details (NAP, Address, Hours & Service Areas)

### 2A. Confirm Official Contact Details & Hours
- **What is required:**
  - Confirm **Phone & WhatsApp:** `+91 87962 57005`
  - Confirm **Email:** `contact.econova4@gmail.com` (or specify a custom `@econovaps.com` email if preferred later)
  - Provide **Business Hours:** e.g., Monday–Saturday, 9:30 AM – 6:30 PM (needed for Google Business Profile).
- **Why it matters:** Google compares your phone, name, and hours across your website and Google Business Profile. Inconsistent details weaken local trust.
- **Who needs to provide it:** Business owner.
- **What happens after approval:** Hours and approved contact details are published consistently on Google Business Profile and, if desired, on the website.

### 2B. Confirm Public Address & Service Areas
- **What is required:**
  - Confirm whether to display the registered office address (*Bhushan Nagar, Kedgaon, Taluka Nagar, Ahilyanagar, Maharashtra – 414001*, found in public ROC records) on the website, or keep the website city-level (*Ahilyanagar, Maharashtra, India*).
  - Confirm that ECONOVA actively serves all four listed regions: **Ahilyanagar, Pune, Nashik, and Chhatrapati Sambhajinagar**.
- **Why it matters:** Google guidelines prohibit showing a residential or non-customer-facing address as a public storefront, and prohibit claiming service areas you do not actually serve.
- **Who needs to provide it:** Business owner.
- **What happens after approval:** We update `index.html` (`LocalBusiness` structured data) and `brand.ts` to match your exact decision.

---

## 3. Domain (`econovaps.com` vs. `econova-1.vercel.app`)

### 3A. Confirm Ownership & Migration Decision for `econovaps.com`
- **What is required:**
  - Confirm that ECONOVA owns `econovaps.com` (currently hosted on an older Vercel deployment using GoDaddy DNS `ns23/ns24.domaincontrol.com`, with a placeholder `canonical: https://www.example.com/` tag).
  - Confirm whether you want to **replace the older `econovaps.com` site** with this new website (currently at `https://econova-1.vercel.app/`).
- **Why it matters:** Right now, two different ECONOVA websites exist online (`econovaps.com` and `econova-1.vercel.app`), which splits brand trust and Google search signals. A custom domain (`econovaps.com`) also looks far more credible to B2B/industrial clients than `.vercel.app`.
- **Who needs to provide it:** Business owner (access to GoDaddy DNS + Vercel account).
- **What happens after approval:**
  1. Connect `econovaps.com` and `www.econovaps.com` to this Vercel project and verify HTTPS.
  2. Update `canonical`, Open Graph URLs, `robots.txt`, `sitemap.xml`, and JSON-LD from `econova-1.vercel.app` to `https://econovaps.com/` (or `www.econovaps.com`).
  3. Redirect the secondary host/old URLs cleanly and verify the Domain property in Google Search Console.

---

## 4. Portfolio (Authentic Photos & Metric Approval)

### 4A. Provide 3 Site Photographs & Confirm Project Details
- **What is required:** Original, high-resolution landscape photos (`16:10` or `16:9`, `≥ 1600×1000 px`, no stock or AI images) plus written confirmation of capacity, location, and summary for:
  1. `200 kW` Industrial Rooftop Solar Plant — Ahilyanagar (`public/projects/ahilyanagar-industrial-200kw.webp`)
  2. `155 kW` Commercial Rooftop Solar System — Ahilyanagar (`public/projects/ahilyanagar-commercial-155kw.webp`)
  3. `280 kW` Residential Rooftop Solar Deployment — Ahilyanagar (`public/projects/ahilyanagar-residential-280kw.webp`)
- **Why it matters:** Real site photos are the #1 trust signal for solar buyers and are also essential for your Google Business Profile photo gallery.
- **Who needs to provide it:** Business owner / site engineering team.
- **What happens after approval:** We add the photos under `public/projects/`, wire them in `src/data/portfolio.ts`, remove the *photography pending* frame, and deploy.

---

## 5. Legal & Brand Approvals

### 5A. Approve Business Stats, Description, Registration Details & Privacy Notice
- **What is required:**
  - Confirm the exact KPI numbers on the website: **`80+` Projects Completed**, **`600 kW` Installed Capacity**, **`3+ yrs` Years of Experience**.
  - Confirm whether the company's legal name is **`ECONOVA POWER SOLUTIONS PVT. LTD.`** (noting `econovaps.com` currently says *Econova Power Solution* singular).
  - Confirm whether to display CIN (`U43222PN2025PTC249381`) or keep registration details off the marketing page.
  - Approve the draft privacy/enquiry-handling notice in `CLIENT_HANDOVER.md` (Section 10) with your legal advisor.
- **Why it matters:** Ensures 100% accuracy across MCA records, website copy, and Google profiles with zero misleading claims.
- **Who needs to provide it:** Business owner / company directors.
- **What happens after approval:** Any updated figures or legal text are published immediately to `main`.
