# Circle Pines Office Cleaning — commercialofficecleaningcirclepines.com

Static HTML microsite (43 core pages + 25-post blog), no build step, no frontend framework. Deployed on Vercel with a single serverless function for lead capture.

## Structure

- Plain HTML/CSS. Every page is `<dir>/index.html` so routes resolve without extensions.
- `styles.css` — single shared stylesheet, Theme A ("Direct & Operational").
- `quote-form.js` — shared client script, loaded sitewide: captures UTM params into `sessionStorage` only. It no longer handles form submission.
- `assets/js/quote-wizard.js` — the multi-step CRM quote wizard, loaded only on `/request-a-quote/`. Drives the full questionnaire → appointment booking → review flow and POSTs the CRM-shaped payload to `/api/submit-lead`.
- `api/submit-lead.js` — Vercel serverless function. Proxies wizard submissions to the CRM-QM API (`thequotemasters.com/crm_api`, `push_lead`). Holds the bearer token server-side via the `CRM_API_TOKEN` env var — **never** call the CRM API directly from client-side code. Prepends a `SITE_SOURCE_TAG` (`"Site: commercialofficecleaningcirclepines.com"`) into every lead's notes, since `CRM_API_TOKEN` is shared across the whole portfolio and this is the only way leads are attributable to this domain.
- `blog/` — 25 posts + `blog/index.html` hub, same static per-directory pattern as the rest of the site. `LocalBusiness`-only JSON-LD (no `Article`/`BlogPosting` schema, no bylines, no dates), matching the rest of the site's content pages.

## Forms

- Homepage hero form: GET, redirects to `/request-a-quote/` with prefill params (`name`, `company`, `phone`, `sqft`). Not wired to the API — it's just a redirect.
- `/request-a-quote/`: the full CRM quote wizard (`data-quote-wizard` scaffold + `assets/js/quote-wizard.js`). Multi-step: cleaning-frequency/situation questions → industry → appointment scheduling (weekday, 2+ days out) → contact details → review → submit. POSTs to `/api/submit-lead`.
- `/contact/`: no form of its own — links to `/request-a-quote/`.

## Content rules (from QA.md / build spec)

- No street address anywhere (service-area language only).
- No testimonials, star ratings, or Review/AggregateRating schema.
- No fabricated prices, policy numbers, staff details, or credentials.
- Phone `(866) 958-8773` and `ops@thequotemasters.com` must appear identically on every page.
- "22 years" strapline must appear in header, footer, and homepage opening paragraph on every page.
- Zero outbound links to other domains in the portfolio (the footer's `Built and Maintained by Infin8Content` credit link is the one intentional exception — it's the site builder/vendor, not a portfolio domain).

## Working in this repo

- No test suite (`no testing crm` — confirmed by client). Don't add one unprompted.
- No CLI-based Vercel checks — the repo is already connected to Vercel for deploys; don't try to invoke `vercel` CLI.
- When editing shared boilerplate (header/nav/footer, script includes), it needs to be replicated across all `index.html` files — 43 core pages plus 26 blog pages (25 posts + hub), no templating layer. A blog regeneration script exists only as scratchpad tooling from the build session (not committed) — hand-edit the generated `blog/**/index.html` files directly for any future changes.
- Before committing: grep for secrets/tokens. The CRM bearer token must never appear in any committed file — it's a Vercel env var (`CRM_API_TOKEN`) only.

See [HANDSOFF.md](HANDSOFF.md) for launch status and outstanding items.
