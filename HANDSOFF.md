# Handoff — commercialofficecleaningcirclepines.com

## Status: READY TO LAUNCH

## What was done this session

- Removed a leftover directory created by a failed brace-expansion `mkdir` command (literally named `{about,contact,...}`) — junk, not real content.
- Built the contact-form API integration:
  - `api/submit-lead.js` — Vercel serverless function that proxies `/request-a-quote/` submissions to the CRM-QM API (`push_lead`), keeping the bearer token server-side via the `CRM_API_TOKEN` environment variable.
  - `quote-form.js` — client-side handler: intercepts the quote form submit, POSTs JSON to `/api/submit-lead`, shows inline success/error state, resets the form on success.
  - Server-side validation on the function: requires name/company/valid 10-digit phone, validates ZIP format if present, caps field lengths.
- Configured UTM tracking: `quote-form.js` captures `utm_source` (+ `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`) from the landing URL into `sessionStorage` on every page (script included site-wide across all 43 pages), and attaches `utm_source` to the CRM payload on submit.
- Ran a full placeholder/production-readiness sweep: no `{{` tokens, no lorem ipsum, no TODO/FIXME, no example.com/localhost references anywhere in the 43 pages.
- Verified no hardcoded secrets, API keys, or tokens anywhere in the codebase.
- Added `.gitignore` and `.env.example` (documents the required `CRM_API_TOKEN` var without setting a value).

## Action required before/at launch (you, not Claude)

1. **Set `CRM_API_TOKEN` in Vercel.** Project Settings → Environment Variables → add `CRM_API_TOKEN` with the bearer token from the CRM-QM API doc, for Production (and Preview if you want form testing on preview deploys). Without this, `/api/submit-lead` returns a 500.
2. **Test the live form once after deploy** — submit a real test lead on the deployed `/request-a-quote/` page and confirm it lands in the CRM. (No automated test suite exists for this per your instruction — this needs a manual check.)
3. Per `QA.md`'s outstanding items (still valid, not addressed by this session — business decisions, not code):
   - Confirm whether a unique per-domain tracking number is required, or the shared `(866) 958-8773` is accepted for this domain.
   - Log the launch date for the 3–6 month cook-window tracking; stagger at least 2 weeks from the previous domain launch.
   - Set up a separate GA4/GSC property scoped to only this domain (not a shared multi-domain property).

## Architecture notes

- Static HTML, no framework, no build step, no test suite by design.
- Single serverless API route (`api/submit-lead.js`) — everything else is static and served as-is on Vercel.
- The homepage hero form is a GET redirect into `/request-a-quote/` (prefills fields) — it does not call the API directly, so no action needed there.

## Repo

- Remote: `github.com/damienvernon013-design/commercialofficecleaningcirclepines`
- No commits existed at session start; this session's changes are the first commit.
