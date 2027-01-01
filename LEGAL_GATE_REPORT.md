# Legal gate report — mapthemidterms.com (2027-01-01)

Branch: `legal-gate-2027-01` (draft PR only; do not merge or deploy).  
Operator: Joshua Israel Ventures LLC. This report is not a legal opinion and does not claim zero risk or compliance.

## Overlapping open PRs (do not merge this gate into them)

| PR | Branch | Overlap note |
|----|--------|--------------|
| [#159](https://github.com/joshuaofisrael/midterm-map/pull/159) | `cursor/seo-evergreen-revamp-4e67` | Restores AdSense; conflicts with current main (ads withdrawn) and this gate’s no-ads / consent posture |
| [#158](https://github.com/joshuaofisrael/midterm-map/pull/158) | `cursor/ga4-consent-mode-2adf` | Consent / GA4; main already has Consent Mode; this branch tightens GPC + `page_location` stripping |
| [#160](https://github.com/joshuaofisrael/midterm-map/pull/160) | `cursor/upcoming-primaries-4818` | Content calendar; low rights overlap |
| [#157](https://github.com/joshuaofisrael/midterm-map/pull/157) | `cursor/gsc-case-html-redirects-011c` | Redirects only |
| [#156](https://github.com/joshuaofisrael/midterm-map/pull/156) | `cursor/archive-2026-guidance-city-gate-7d80` | Indexing / archive |
| [#49](https://github.com/joshuaofisrael/midterm-map/pull/49) | `cursor/virginia-local-races-cc53` | Local contests copy |

Merged related work already on main: legal-hold publish gate (#96), own consent banner (#112), AdSense withdrawal (#154).

## Live vs repo

Live `https://mapthemidterms.com/` (fetched 2027-01-01) still presents AP-called results language and race-rating surfaces consistent with pre-hold main. This branch withholds those copied outputs; after owner approval, the live Cloudflare Pages build must be updated from this branch (or the hold ported). No deploy performed in this sprint.

Note: `/cities/` returns a Cloudflare challenge without a referrer by design; home-page referrer used for any city checks.

## Issue table

| domain | exact URL | observed issue | priority | current evidence | fix made | test results | unresolved / owner |
|--------|-----------|----------------|----------|------------------|----------|--------------|--------------------|
| mapthemidterms.com | `/results/2026/`, `/results/2026/[slug]/`, `/races/#cycle-2026`, representatives elect lines | AP race calls and unofficial vote tables imported from Guardian AP JSON with no written republication license in repo | P0 | `scripts/build-winners-2026.py` pulls `interactive.guim.co.uk/.../results_{S,G,H}.json`; pages credit “Associated Press, via the Guardian”; COMPLIANCE item 9 still open; AP/Guardian terms fetched 2027-01-01 — no in-repo license | `LEGAL_HOLD_AP_RESULTS=true`; `_legal_hold/README.md`; pages keep URLs alive with official state links + OK/FL certifications only; JSON retained | Unit: `legalHold.test.ts`; build/tests (see below); local hold copy visible on `/results/2026/` | Counsel / Joshua: obtain AP (or Guardian) written rights or permanently rebuild from official canvass only |
| mapthemidterms.com | `/polls/`, `/races/[slug]/`, essay previews | Copied Cook / Sabato / Inside Elections / Decision Desk HQ rating tiers (chips, board, overview/essay prose) without written license | P0 | Ratings helpers in `src/data/races/helpers.ts`; stored in senate/governors modules; RatingBoard + chips; Cook terms URL Cloudflare-challenged; no license file | `LEGAL_HOLD_FORECASTER_RATINGS=true`; ratings arrays emptied for display; `stripCopiedRatingsProse`; RatingBoard hold notice with outbound outlet links only | Unit + essay word-count check (no Cook/Sabato strings in previews); `/polls/` hold notice | Counsel / Joshua: license or keep hold; attribution is not permission |
| mapthemidterms.com | Results certification deadline lines | Ballotpedia-only certification deadline dates republished | P0 | `CERT_DEADLINES_2026` rows for CA/CO/FL/GA/ID/IL cite ballotpedia.org | `LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES=true`; Ballotpedia-only rows filtered; OK/WA official rows kept | `legalHold.test.ts` | Counsel optional; prefer official SOS dates before re-enable |
| mapthemidterms.com | Sitewide analytics | Consent Mode present; GPC previously described as “separate” from analytics choice; `page_location` query strip not explicit | P1 | `public/consent.js`, `/privacy` GPC paragraph | GPC treated as Reject on load; Accept/Reject equally styled; Cookie choices withdraw; `page_location` = origin+pathname; privacy text updated | Consent Playwright (US + EEA-like + GPC) — see Test results | Certified CMP N/A while ads off; if ads return, Joshua needs Google-certified CMP for EEA/UK/CH personalized ads |
| mapthemidterms.com | `/privacy`, `/advertising` | Ads withdrawn on main; policies say no ads | monitor | AdSense check in build; COMPLIANCE Nov 20, 2026 | Left intact; no AdSense restore | `check-adsense.ts` in build | Overlap PR #159 would reintroduce ads — do not merge with this gate unreviewed |
| mapthemidterms.com | `/voting-deadlines`, `/calendar` | Accuracy of election dates and source timestamps | P0 (accuracy) | `electionDates.ts` / `electionCalendar.ts` carry `checkedOn` and official hrefs; Election Day `2026-11-03` | No content rewrite; verified structure adequate for gate | Legal-pages + spot check | Dates can stale; Joshua/editor periodic re-read of official pages |
| mapthemidterms.com | Legal pages inventory | Operator naming, corrections, contact | P1 | `/about` `/terms` `/privacy` `/disclaimer` `/copyright` `/editorial-policy` `/image-policy` `/advertising` `/contact` | Disclaimer + privacy updated for holds/GPC; LLC naming unchanged | Legal-pages check script | Florida LLC sufficiency — counsel (COMPLIANCE) |
| mapthemidterms.com | Accessibility | WCAG 2.2 AA target | P1 | Consent buttons min-height 44px; focus-visible styles | No layout redesign | axe-core on home + `/results/2026/` + `/polls/` (local) | Automation ≠ conformance; qualified a11y review unresolved |
| mapthemidterms.com | Candidate photos | Third-party images | monitor | `public/ATTRIBUTION.md` PD/CC only; no AP/Getty | no finding — left alone | Manifest rows | Keep Commons-only policy |
| mapthemidterms.com | Live official returns | State file copies | monitor | `scripts/live/*`, `live-sources.json` | no finding for P0 AP scope; official sources remain | Existing live parse tests | Keep poll-close guards |
| mapthemidterms.com | Local contest copies from SOS | Official list copies | monitor | `src/data/local/*.json` + COMPLIANCE | no finding for P0 ratings/AP scope | — | Continue accessed-date discipline |
| mapthemidterms.com | Unpublished Ballotpedia cache | Scrape cache | monitor | `src/data/ballotpedia/cache.json` unpublished per legal-hold gate | no finding (not published) | `check-legal-hold` | Do not publish cache without rights |

## Fixes summary (code)

- `src/data/legalHold.ts` — reversible flags + prose stripper  
- Display gates on results, cycle hubs, representatives, RatingBoard, races ratings  
- `_legal_hold/README.md` evidence map  
- Consent: GPC + stripped `page_location`  
- `license-manifest.csv`, this report  

## Test results

| Check | Scope | Result |
|-------|--------|--------|
| `npm test` | Unit suite including `legalHold.test.ts` | Pass (75/75 earlier; legalHold + essays + consentHead rechecked pass) |
| `npm run build` | Full static export + legal-hold + adsense checks | Pass; legal-hold 0 blocking; 0 AdSense refs |
| Consent Playwright (local branch build) | US en-US/America/New_York; EEA-like de-DE/Europe/Berlin; GPC | Before interaction: 0 tracking requests. After Reject: 0, `mtm-analytics-consent=denied`. After Accept: 2 gtag requests (expected). GPC: treated as reject, 0 tracking, no banner required. Equal Accept/Reject buttons present. |
| Consent Playwright (live mapthemidterms.com) | Same matrix | **Blocked:** Cloudflare bot challenge (“Just a moment…”) from this agent environment; no reliable live consent matrix. Earlier same-session light fetch had shown live still publishing AP/ratings pre-hold. |
| axe-core | Local `/`, `/races/`, `/polls/` redirect stub, `/states/AZ/`, `/privacy/`, `/disclaimer/` | **0 violations** on `/`, `/races/`, `/states/AZ/`, `/privacy/`, `/disclaimer/`. Note: `/results/2026/` and `/polls/` are cycle-redirect stubs to `/races/` (and state anchors); axe also 0 on stubs. Live axe hit CF meta-refresh challenge only. |
| Legal pages (local) | `/about` `/privacy` `/terms` `/disclaimer` `/copyright` `/advertising` (+ editorial/image/contact/sources) | All **200**. LLC named on about/privacy/terms/disclaimer/copyright/advertising. Hold language on disclaimer. |
| Legal pages (live) | Same paths | **403/challenge** from this environment at final check; not verified live HTML. |
| License manifest | CSV at repo root | Present |
| Election dates accuracy | `electionDates.ts` / calendar + voting-deadlines | **no finding** for structure: dates carry `checkedOn` and official hrefs; Election Day ISO `2026-11-03`. Not a fresh re-read of every SOS page in this sprint. |
| Candidate photo licenses | `public/ATTRIBUTION.md` | **no finding** (PD/CC BY/BY-SA only; no AP/Getty). |
| Official live returns | `live-sources.json` / live scripts | **no finding** for P0 AP scope (official state feeds remain). |

Re-run locally: `npm run build && node scripts/legal-gate-checks.mjs --local-only`

## Unverified (plain)

- Whether Guardian’s public AP JSON grants republication rights to third sites (not established).  
- Cook / Sabato / Inside Elections / DDHQ commercial quotation licenses (none found; Cook terms page Cloudflare-challenged).  
- Real EEA geo-IP CMP behavior (cannot simulate geo-IP; EEA-like locale/timezone used only).  
- Full WCAG 2.2 AA conformance (automation only).  
- Live Cloudflare Pages HTML at final check (bot challenge from this VM). Live previously showed AP/ratings; branch withholds them until deploy approval.  
