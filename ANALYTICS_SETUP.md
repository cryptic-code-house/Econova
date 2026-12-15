# ECONOVA — Conversion Analytics Setup & Readiness Guide

## 1. Current Implementation (Instrumentation-Ready, No Persistence)

The website includes a lightweight, privacy-safe event helper at `src/utils/analytics.ts` (`trackConversion()`).

When a visitor interacts with key conversion points, the app dispatches a standard browser `CustomEvent` named **`econova:conversion`** on `window`:

```ts
window.dispatchEvent(new CustomEvent('econova:conversion', { detail }));
```

### Tracked Events & Context

| Event Name | Where It Fires | Context (`detail`) |
| --- | --- | --- |
| `cta_click` | Hero CTAs, Footer *Get in touch* | `source` (e.g., `hero_request_assessment`, `footer_get_in_touch`) |
| `service_estimate_click` | Service card *Estimate* buttons | `segment`, `source: 'services_grid'` |
| `estimator_segment_change` | ROI Estimator segment tabs | `segment` (`Industrial` / `Commercial` / `Residential`), `source: 'estimator_tabs'` |
| `estimator_book_click` | Estimator *Book Assessment with This Estimate* | `segment`, `source: 'ROI Estimator'` |
| `drawer_open` | Opening `AssessmentDrawer` | `segment`, `source` |
| `drawer_prepare` | Valid form submission in `AssessmentDrawer` | `segment`, `source` (`ROI Estimator` or `direct_form`) |
| `handoff_click` | Clicking any `tel:`, `wa.me`, or `mailto:` link | `channel` (`phone` / `whatsapp` / `email`), `segment`, `source` |

### Privacy Guarantees Verified
- **Zero PII:** Events never include names, phone numbers, email addresses, company names, or message text.
- **Zero Cookies / Third-Party Scripts:** No tracking cookies, local storage, or external analytics pixels are loaded, so no cookie consent banner is required for the current build.

---

## 2. Important Limitations

1. **No Persistent Storage or Dashboard:** Dispatching a DOM `CustomEvent` in the visitor's browser **does not** save records to a server or generate a reporting dashboard. Once the visitor closes the tab, the event is gone unless an analytics listener is attached.
2. **Intent vs. Confirmed Enquiry:** `handoff_click` measures that a visitor clicked **Call**, **Send via WhatsApp**, or **Send via Email**. It cannot confirm whether the visitor actually pressed *Send* inside their WhatsApp or email app.

---

## 3. Options to Enable Persistent Conversion Analytics

Choose one of the following when ECONOVA is ready to track live visitor numbers and funnel conversion rates:

### Option A: Vercel Web Analytics (Simplest for Current Hosting)
- **What it provides:** Privacy-friendly pageviews, referrers, device breakdown, and custom events without cookies.
- **Requirements:**
  1. Enable **Web Analytics** in the Vercel project dashboard (paid/Pro or Hobby tier limits apply).
  2. Install `@vercel/analytics` and call `track(detail.event, detail)` inside a single listener in `src/main.tsx` (or inside `trackConversion()`).
  3. Update `vercel.json` CSP `script-src` / `connect-src` if Vercel's script endpoint requires it.

### Option B: First-Party Webhook / CRM Endpoint (Best for Confirmed Leads)
- **What it provides:** Actual saved enquiries in a database, Google Sheet, or CRM, eliminating the gap between `handoff_click` and confirmed enquiries.
- **Requirements:**
  1. A backend endpoint (e.g., Vercel Serverless Function `/api/enquiry`) with rate limiting, server-side validation, and spam protection.
  2. Update `AssessmentDrawer.tsx` to `POST` the enquiry to `/api/enquiry` and show a real server-confirmed submission state.
  3. Update the website's privacy notice before collecting server-side lead records.

### Option C: Google Analytics 4 (GA4) or Plausible / PostHog
- **Requirements:** Account creation by ECONOVA, adding the provider script or SDK, updating `vercel.json` Content-Security-Policy (`script-src`, `connect-src`), and reviewing cookie/consent requirements if using GA4 cookies.
