# CONVERSION OPTIMIZATION & LEAD GENERATION REPORT — ECONOVA

**Date:** 2026-12-15  
**Production URL:** `https://econova-1.vercel.app/`  
**Repository:** `https://github.com/dattatrayashelakepatil-beep/econova` (`main`)

---

## A. Current Conversion Experience (Customer Journey Map)

```mermaid
flowchart LR
  H["Hero: Request Assessment / Explore Solutions"] --> S["Services (6 Offerings) -> Estimate"]
  H --> D["Assessment Drawer (Direct Enquiry)"]
  S --> E["ROI Estimator (Industrial / Commercial / Residential)"]
  E -->|"Book Assessment with This Estimate"| D
  E -->|"Send Estimate on WhatsApp"| W["WhatsApp Handoff (wa.me)"]
  D -->|"Prepare Inquiry"| C["Handoff Card: Call / WhatsApp / Email"]
```

- **First Impression:** Visitors immediately see *Solar EPC · Ahilyanagar, Maharashtra*, *"Powering Maharashtra with Smarter Solar Solutions."*, and two clear paths: **Request Assessment** (direct enquiry) or **Explore Solutions** (browse services).
- **Mid-Funnel Education:** `ManifestoSection` establishes local Ahilyanagar positioning, `SolarVideoSection` demonstrates panel engineering, and `ProcessSection` explains the 6 EPC gates.
- **Decision & Action:** `ServicesSection` routes each segment into `SolarEstimator`, which feeds prefilled specs into `AssessmentDrawer` or directly into a pre-composed WhatsApp message.

---

## B. Identified Friction

1. **Silent roof-area cap in `SolarEstimator`:** When a visitor entered a high monthly bill on a small roof, `recommendedKw = Math.min(billDrivenKw, maxRoofKw)` capped the system size without explaining why.
2. **Unexposed tariff & policy assumptions:** The estimator showed payback and annual savings without stating the assumed tariff (`₹8.5` / `₹10.5` / `₹11.5` per kWh) or clarifying that final savings/subsidies depend on site conditions and DISCOM policy.
3. **Technical CTA wording:** `"Lock Specs & Book Site Assessment"` was jargon-heavy compared to `"Book Assessment with This Estimate"` and `"Send Estimate on WhatsApp"`.
4. **Handoff clarity in `AssessmentDrawer`:** Visitors could benefit from an explicit instruction on the prepared card (*"Choose a channel below to send it directly to our Ahilyanagar EPC desk"*).
5. **No conversion funnel instrumentation:** No lightweight event hooks existed to measure CTA clicks, service-to-estimator transitions, or handoff clicks.

---

## C. Improvements Implemented

- [solarCalculations.ts](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/utils/solarCalculations.ts): Exposed `billDrivenKw`, `isRoofLimited`, and `tariffInrPerKwh` on `SolarEstimateResult`.
- [SolarEstimator.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/ui/SolarEstimator.tsx):
  - Added inline roof-limit notice (`"Sized to fit available roof area (max X kW)"`) when `isRoofLimited` is true.
  - Updated assumption/disclaimer copy with the active segment tariff (`~₹8.5/10.5/11.5/kWh`) and clear non-guarantee policy disclosure.
  - Clarified CTA labels to `"Book Assessment with This Estimate"` and `"Send Estimate on WhatsApp"`.
- [AssessmentDrawer.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/layout/AssessmentDrawer.tsx): Clarified the prepared-inquiry handoff prompt (`"Choose a channel below to send it directly to our Ahilyanagar EPC desk:"`) and aligned WhatsApp button copy (`"Send via WhatsApp"`).
- [analytics.ts](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/utils/analytics.ts), [App.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/App.tsx), & [Footer.tsx](file:///C:/Users/Shivraj/OpenBot/Agents/agent-83a78902-f073-4d4c-a169-00c473756cab/Econova/src/components/layout/Footer.tsx): Added privacy-safe, non-PII `econova:conversion` DOM event tracking across CTAs, service estimates, estimator actions, drawer open/prepare, and `tel:`/`wa.me`/`mailto:` handoff clicks.

---

## D. Estimator Audit

- **Formulas Verified:**
  - `billDrivenKw = Math.max(1, Math.round((monthlyBillInr / tariff) / 125))` (using `1,500 kWh/kW/yr` = `125 kWh/kW/month`).
  - `maxRoofKw = Math.max(1, Math.floor(roofAreaSqFt / 100))` (`100 sq.ft/kW`).
  - `recommendedKw = Math.min(billDrivenKw, maxRoofKw)`.
  - **PM Surya Ghar Subsidy (Residential only):** Verified against current official scheme rules — `₹30,000` (1 kW), `₹60,000` (2 kW), `₹78,000` cap (3 kW and above); `N/A (C&I)` for Commercial/Industrial.
- **Transparency:** Tariff assumptions (`₹8.5`, `₹10.5`, `₹11.5/kWh`), roof-area capping, and non-guarantee disclosures are now visible directly in the estimator.

---

## E. Contact Journey

- **Controlled Form Testing:** Verified empty-submit blocking, whitespace-only rejection, phone regex validation (`[+0-9\s\-\(\)]{7,20}`), `maxLength` bounds, and `"Edit or submit another request"` + `Escape` reset.
- **Handoff Links Verified:**
  - `tel:+918796257005`
  - `https://wa.me/918796257005?text=...` (accurately encodes segment, kW, roof area, bill, generation, savings, and subsidy when applicable)
  - `mailto:contact.econova4@gmail.com?subject=...&body=...` (sanitized single-line subject + bounded body)

---

## F. Trust and Content

- **Preserved Factual Integrity:** No fabricated testimonials, customer names, ratings, certifications, awards, or warranty terms were added.
- **Portfolio Disclosures:** Existing `INSTALLATION DOCUMENTATION` / `Verified site photography pending client upload` disclosures and `(est.)` labels on sample deployments remain intact until client-approved assets arrive.

---

## G. Analytics

- **Implementation:** Lightweight `trackConversion()` helper (`src/utils/analytics.ts`) emits `CustomEvent('econova:conversion')` on `window` without third-party scripts, cookies, or CSP relaxation.
- **Events Covered:** `cta_click`, `service_estimate_click`, `estimator_segment_change`, `estimator_book_click`, `drawer_open`, `drawer_prepare`, `handoff_click` (`whatsapp` | `phone` | `email`).
- **Privacy & Measurement Note:** Zero form inputs or personal data are included in events. Clicking a WhatsApp, `tel:`, or `mailto:` handoff link records intent only—not confirmed message delivery.

---

## H. Browser Testing

- **Desktop (`1366×768`):** Verified all 4 journeys (Residential, Commercial, Industrial, Direct) end-to-end, confirming roof-limit notice, tariff notes, prefilled drawer, controlled submit, and all 8 `econova:conversion` funnel events.
- **Mobile (`390×844`):** Verified above-the-fold Hero `Request Assessment` CTA visibility, mobile drawer opening, and `0` horizontal overflow.
- **Prior Responsive Coverage Preserved:** `320×568`, `360×640`, `375×667`, `414×896`, `430×932`, `667×375` landscape, `768×1024`, `1024×768`, `1440×900`.

---

## I. Remaining Improvements (Requiring Business-Owner Input)

1. **Client-supplied photography:** Upload 3 verified `16:10` / `16:9` site photos under `public/projects/` for the `200 kW`, `155 kW`, and `280 kW` deployments.
2. **Client approval of placeholder metrics:** Confirm `80+` projects, `600 kW`, `3+ yrs`, and contact details.
3. **Optional backend / CRM webhook & analytics sink:** Connect a server-side form endpoint if direct lead storage is desired, and subscribe a privacy-compliant analytics sink (e.g., Vercel Web Analytics) to `econova:conversion` events.
