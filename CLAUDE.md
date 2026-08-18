# Circle Pines Office Cleaning — commercialofficecleaningcirclepines.com

Static HTML microsite (43 pages), no build step, no frontend framework. Deployed on Vercel with a single serverless function for lead capture.

## Structure

- Plain HTML/CSS. Every page is `<dir>/index.html` so routes resolve without extensions.
- `styles.css` — single shared stylesheet, Theme A ("Direct & Operational").
- `quote-form.js` — shared client script: captures UTM params into `sessionStorage`, submits the `/request-a-quote/` form via `fetch`.
- `api/submit-lead.js` — Vercel serverless function. Proxies quote submissions to the CRM-QM API (`thequotemasters.com/crm_api`). Holds the bearer token server-side via the `CRM_API_TOKEN` env var — **never** call the CRM API directly from client-side code.

## Forms

- Homepage hero form: GET, redirects to `/request-a-quote/` with prefill params (`name`, `company`, `phone`, `sqft`). Not wired to the API — it's just a redirect.
- `/request-a-quote/` form: the real lead form. POSTs JSON to `/api/submit-lead`, which forwards to the CRM. Marked with `data-quote-form`.

## Content rules (from QA.md / build spec)

- No street address anywhere (service-area language only).
- No testimonials, star ratings, or Review/AggregateRating schema.
- No fabricated prices, policy numbers, staff details, or credentials.
- Phone `(866) 958-8773` and `ops@thequotemasters.com` must appear identically on every page.
- "22 years" strapline must appear in header, footer, and homepage opening paragraph on every page.
- Zero outbound links to other domains in the portfolio.

## Working in this repo

- No test suite (`no testing crm` — confirmed by client). Don't add one unprompted.
- No CLI-based Vercel checks — the repo is already connected to Vercel for deploys; don't try to invoke `vercel` CLI.
- When editing any page, changes to shared boilerplate (header/nav/footer, script includes) generally need to be replicated across all 43 `index.html` files — there's no templating layer.
- Before committing: grep for secrets/tokens. The CRM bearer token must never appear in any committed file — it's a Vercel env var (`CRM_API_TOKEN`) only.

See [HANDSOFF.md](HANDSOFF.md) for launch status and outstanding items.
