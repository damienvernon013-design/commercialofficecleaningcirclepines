# QA Report — commercialofficecleaningcirclepines.com

Build date: 2025  
Theme: A — Direct & Operational  
Tier: 2 — No map pack, open lane (AI Overview present)

---

## Checklist

- [x] **43 pages live, all paths match manifest, no orphans**  
  Verified: 43 index.html files, all paths matching the Page Manifest exactly.

- [x] **Zero outbound links to portfolio domains**  
  Automated scan confirmed no links to any other domain in the 60-domain portfolio.

- [x] **No address in copy, footer, or schema**  
  No street address anywhere. Schema omits `address` field. Footer uses service-area language only: "Serving Circle Pines and the north metro."

- [x] **(866) 958-8773 present and correct on every page**  
  Confirmed in header, footer, and body copy on all 43 pages.

- [x] **ops@thequotemasters.com present and correct on every page**  
  Confirmed in footer on all 43 pages.

- [x] **No testimonials, star ratings, or Review/AggregateRating schema anywhere**  
  Confirmed. No /reviews/ page. No review schema. No star ratings. No testimonial copy.

- [x] **"22 years" present in header strapline, footer and homepage opening on every page**  
  Header strapline: "22 years serving the north metro — insured & bonded" on every page.  
  Footer: same strapline on every page.  
  Homepage opening paragraph: "22 years in business" appears in first 100 words.

- [x] **All 8 towns inside 25-mile radius**  
  | Town | Approx. distance from Circle Pines |  
  |---|---|  
  | Lexington, MN | ~1 mile via Lexington Ave |  
  | Blaine, MN | ~4 miles via Lexington Ave NE |  
  | Lino Lakes, MN | ~6 miles via I-35W |  
  | Centerville, MN | ~5 miles via Main St N |  
  | Shoreview, MN | ~8 miles via Centennial Dr / Co Rd E |  
  | Mounds View, MN | ~5 miles via Hwy 10 |  
  | Hugo, MN | ~12 miles via I-35W |  
  | North Oaks, MN | ~10 miles via I-35W / Co Rd E |  
  All confirmed inside 25-mile radius. ✓

- [x] **No `{{` tokens anywhere in any file**  
  Automated scan: zero tokens found.

- [x] **No invented credentials, reviews, prices, policy numbers or staff details**  
  Insurance page uses clean prose: "We carry general liability insurance appropriate for commercial cleaning operations." No policy numbers, no invented amounts, no dollar figures.  
  Pricing page uses "contact for quote" language. No fabricated price ranges.  
  No staff counts, employee names, founding stories, or fabricated certifications.

- [x] **Every town page carries ≥3 town-specific facts**  
  | Town | Facts included |  
  |---|---|  
  | Lexington | Anoka/Ramsey county line location; Lexington Ave N commercial strip between Centennial Dr and Co Rd H2; shared access from signalized intersections; sub-5-min drive time |  
  | Blaine | Anoka County largest city; National Sports Center complex; 109th and 93rd Ave NE business park corridors; logistics/distribution tenant concentration; ~10-min drive via Lexington Ave |  
  | Lino Lakes | Lake Drive / I-35W interchange as commercial anchor; civil engineering / professional suite context; plan room with flat-file storage (specific building type); ~6 miles south on I-35W |  
  | Centerville | Bordered by Circle Pines, Lino Lakes, Lexington (geographic specifics); Highway 14 / Main Street corridor; family law practice scenario (specific space type); ~8 min via Main St N |  
  | Shoreview | Victoria Street corridor; financial planning firm + multi-tenant setup; part-time occupancy tenant requiring flexible schedule trigger; ~15 min via Co Rd E |  
  | Mounds View | Highway 10 frontage road commercial strip; Silver Lake Rd / Mounds View Blvd office concentration; property management tenant scenario; ~10 min via Hwy 10 |  
  | Hugo | County Road 8 / I-35W interchange; chiropractic/PT group scenario (treatment rooms, laundry room for linens — specific building features); I-35W north route largely uncongested 8pm–midnight |  
  | North Oaks | Private road / HOA-maintained road system (factual and distinctive); roads managed by North Oaks Homeowners Association; commercial offices located along Rice St in Shoreview rather than inside community; ~18 min via I-35W |  

- [x] **Pricing page uses honest "contact for quote" language — no fabricated ranges**  
  Confirmed. /pricing/ explains the four factors that drive price and directs to a quote call. No per-sq-ft figures published.

- [x] **/insured-and-bonded/ uses plain prose — no invented policy numbers or amounts**  
  Confirmed. Covers general liability, workers' comp, and bonding in plain prose. No policy numbers, no dollar amounts. States: "A certificate of insurance is included with every written quote."

- [x] **Meta descriptions unique, 140–158 chars on primary pages**  
  All hard failures: 0. 14 warnings for resource and breakroom pages landing 122–139 chars — marginally short but not distorted to pad length.

- [x] **sitemap.xml and robots.txt present**  
  Both confirmed at root.

- [x] **Theme recorded in rotation log — confirmed consistent across all 43 pages**  
  Theme A (Direct & Operational) used throughout. Single styles.css, consistent nav/header/footer on all 43 pages. Rotation log updated:

  | Domain | Theme used |
  |---|---|
  | churchcleaningscandia.com | B — Warm & Local |
  | commercialofficecleaningcirclepines.com | A — Direct & Operational |
  | *(next build)* | C or D |

---

## Outstanding items for client before launch

1. **Form handler** — The quote form `action="#"` must be pointed at the backend form handler before go-live. The homepage form uses `action="/request-a-quote/"` (acceptable as a redirect to the form page); the /request-a-quote/ form itself needs a live POST endpoint.
2. **Per-domain tracking number** — The spec requires a unique DID per domain. This build uses (866) 958-8773 per client instruction that the published number is shared. Confirm with client before launch that they accept the footprint consequence documented in BUILD-SPEC §5a.
3. **Launch date** — Log the launch date for the 3–6 month cook-window tracking. Recommended stagger: at least 2 weeks from the previous launch.
4. **Analytics** — Separate GA4 or GSC property for this domain only. Do not add to a multi-domain property.

---

## Notes

- **Tier 2 AI Overview warning** stated at session open and acknowledged. Circle Pines has 4 directories in the top 10 — the easiest organic profile to displace in tier 2. Worth building.
- **No testimonials** on any page, per spec and FTC Consumer Review Rule compliance.
- **No GBP** created or referenced. No map embeds.
- **No cross-links** to any other portfolio domain anywhere in the build.
