# Handoff — commercialofficecleaningcirclepines.com

## Status: READY TO LAUNCH (pending manual wizard test — see below)

## What was done, most recent session first

### Session 3: Blog + CRM quote wizard + footer credit

- Built the 25-post blog (`blog/<slug>/index.html` + `blog/index.html` hub), rewritten for this domain from the portfolio's generic source content pack:
  - All `thequotemasters.com` CTA links rewritten to internal `/request-a-quote/` links (zero cross-portfolio links, per site policy).
  - Off-scope vertical posts (restaurant/gym/school) reframed as general facility-hygiene guidance, since this site doesn't quote those industries.
  - Unverifiable named citations (specific studies, named percentages, specific regulation section numbers) softened to general, unattributed claims.
  - `LocalBusiness`-only JSON-LD on every post — no `Article`/`BlogPosting` schema, no byline, no publish date, matching the rest of the site's content pages.
  - Added `Blog` to the sitewide nav (all 43 core pages) and added all 26 blog URLs to `sitemap.xml`.
- Replaced the single-step lead form with the full CRM-integrated multi-step quote wizard:
  - `api/submit-lead.js` rewritten to accept the wizard's full payload shape (customer + industry + questions[] + appointments[]), with this domain's own constants: `ZIP_DEFAULT` `55014`, `ADDRESS_DEFAULT` `Circle Pines, MN`, CORS origin `https://www.commercialofficecleaningcirclepines.com`, and a new `SITE_SOURCE_TAG` (`"Site: commercialofficecleaningcirclepines.com"`) prepended to every lead's notes — required because `CRM_API_TOKEN` is shared across the whole portfolio and this is the only way to attribute a lead to this domain.
  - Added `assets/js/quote-wizard.js` — the full multi-step wizard (frequency/situation questions, industry select, appointment scheduling with weekday + 2-day-lead-time rules, contact details, review step).
  - `request-a-quote/index.html` rewired to the wizard scaffold (`data-quote-wizard` + the six `data-wizard-*` hooks the script expects).
  - `quote-form.js` trimmed to UTM-capture-only (still loaded sitewide) — the old single-step submit handler it used to contain is superseded by the wizard.
  - Home hero form and `/contact/` untouched — they were already GET-redirect teasers into `/request-a-quote/`, which is exactly the pattern the wizard expects (`prefillFromQuery()` reads `name`/`company`/`phone`/`sqft` from the URL).
- Added a footer credit line — `Built and Maintained by Infin8Content`, linking to `https://infin8content.com/` — to the very bottom of `.footer-bottom` on all 69 pages (43 core + 26 blog). Added matching `.footer-bottom a` link styling to `styles.css` since none existed before.
- Verified: `node --check` passes on all three JS files; no leftover reference-site constants (checked against other portfolio domains' ZIPs/CORS origins) anywhere in the repo; all internal blog links resolve to real files; `sitemap.xml` is well-formed XML; zero `data-quote-form` references remain.

### Session 2 (prior): Initial build

- Removed a leftover directory created by a failed brace-expansion `mkdir` command — junk, not real content.
- Built the original single-step contact-form API integration (since superseded by the wizard above).
- Configured UTM tracking sitewide.
- Ran a full placeholder/production-readiness sweep: no `{{` tokens, no lorem ipsum, no TODO/FIXME, no example.com/localhost references.
- Verified no hardcoded secrets anywhere in the codebase.
- Added `.gitignore` and `.env.example`.

## Action required before/at launch (you, not Claude)

1. **Set `CRM_API_TOKEN` in Vercel.** Project Settings → Environment Variables → add `CRM_API_TOKEN` with the bearer token from the CRM-QM API doc, for Production (and Preview if you want wizard testing on preview deploys). Without this, `/api/submit-lead` returns a 500.
2. **Click through the full quote wizard in a real browser on a preview deploy, including one real test submission that reaches the CRM.** This was not possible from this session (no browser tool available) — the wizard has been verified structurally (syntax, DOM hooks, no broken constants) but not end-to-end with a live human click-through. Don't launch without this step.
3. Per `QA.md`'s outstanding items (still valid, not addressed by this session — business decisions, not code):
   - Confirm whether a unique per-domain tracking number is required, or the shared `(866) 958-8773` is accepted for this domain.
   - Log the launch date for the 3–6 month cook-window tracking; stagger at least 2 weeks from the previous domain launch.
   - Set up a separate GA4/GSC property scoped to only this domain (not a shared multi-domain property).

## Architecture notes

- Static HTML, no framework, no build step, no test suite by design.
- Single serverless API route (`api/submit-lead.js`) — everything else is static and served as-is on Vercel.
- The homepage hero form is a GET redirect into `/request-a-quote/` (prefills fields) — it does not call the API directly, so no action needed there.
- Blog pages were generated by a one-off Python script kept in the build session's scratchpad, not committed to the repo. Any future edits to blog posts should be made directly in `blog/**/index.html`.

## Repo

- Remote: `github.com/damienvernon013-design/commercialofficecleaningcirclepines`
