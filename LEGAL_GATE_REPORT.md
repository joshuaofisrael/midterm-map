# Legal gate report — mapthemidterms.com (revised 1 Jan 2027)

Branch: `legal-gate-2027-01` (draft PR only; do not merge or deploy).  
Operator: Joshua Israel Ventures LLC. Not a legal opinion; does not claim zero risk or compliance.

## Owner policy (1 Jan 2027) — how this PR applies it

1. **Public facts stay up** — race calls, vote counts, who won, candidate facts, dates, and forecaster rating tiers stated as facts with credit + link, in our own layout.
2. **Take down only clearly owned/protected material** — unlicensed images, word-for-word article text, a source’s distinctive written analysis, or data under terms that explicitly prohibit the reuse (cite the clause).
3. **Corrections and takedown** — clear contact path; review and remove disputed content promptly.

## Owner follow-up (1 Jan 2027) — official SOS ingest

Guardian/AP commercial feed ingest remains **held**. Winners/results presentation now attributes **official state election results** (Secretary of State / state board feeds: Clarity/Scytl ENR JSON, state media files, open-data APIs) via `scripts/official/` + `src/data/official-results-catalog.json`.

### Automated (12 states)

| Code | Format / adapter | Why automated |
|------|------------------|---------------|
| CA | california-json | Public media JSON index; terms describe download for applications |
| CO | clarity | Clarity ENR JSON/CSV; public unofficial results |
| FL | florida-tsv | Election Watch public TSV download |
| GA | scytl | Scytl/ENR JSON ballot items |
| IA | clarity | Clarity ENR |
| MN | minnesota-media | SOS media files “for downloading into applications” |
| NE | state-results-csv | Public results CSV |
| NC | ncsbe | NCSBE public JSON |
| SD | state-results-csv | Public results CSV |
| TX | texas-enr | Public ENR JSON under results.texas-election.com/static/data |
| UT | scytl | Scytl/ENR JSON |
| WA | washington-csv | Public results CSV |

Per-state config includes URL/feed kind, update cadence, `rateLimitMs` (15s), `cacheTtlSeconds` (600), and manual fallback under `src/data/official-manual/`.

### Manual (39 states) — and why

| Reason | States |
|--------|--------|
| **Host refused automated request** (leave manual; do not enable adapters without fresh terms/robots review) | **AZ, MO, NV, NY, OH** |
| No confirmed stable public machine-readable election-night file (link + manual overlay only) | AL, AK, AR, CT, DE, DC, HI, ID, IL, IN, KS, KY, LA, ME, MD, MA, MI, MS, MT, NH, NJ, NM, ND, OK, OR, PA, RI, SC, TN, VT, VA, WV, WI, WY |

Robots.txt is often absent, 404, or behind bot challenges; classification relies on published terms + confirmed file URLs in `live-sources.json` / catalog (`checkedOn` 2027-01-01).

### Race calls

- **official** — winner flag or certified mark in the SOS file / manual canvass entry  
- **projected** — only if all precincts/reporting units reported **or** leading margin exceeds outstanding-vote estimate (labeled as Map the Midterms projection)  
- otherwise **Too early to call**, or **attributed** restatement of a named outlet  

UI shows `Source: <State> … official results` with link + timestamp. OpenElections noted for historical open-licensed precinct data.

## Overlapping open PRs

| PR | Branch | Note |
|----|--------|------|
| [#159](https://github.com/joshuaofisrael/midterm-map/pull/159) | `cursor/seo-evergreen-revamp-4e67` | Restores AdSense; conflicts with ads-off main |
| [#158](https://github.com/joshuaofisrael/midterm-map/pull/158) | `cursor/ga4-consent-mode-2adf` | Consent overlap; this branch also tightens GPC + `page_location` |
| [#160](https://github.com/joshuaofisrael/midterm-map/pull/160), [#157](https://github.com/joshuaofisrael/midterm-map/pull/157), [#156](https://github.com/joshuaofisrael/midterm-map/pull/156), [#49](https://github.com/joshuaofisrael/midterm-map/pull/49) | various | Lower rights overlap |

## What stays up (facts + attribution)

| Content | Where | Attribution / presentation |
|---------|-------|----------------------------|
| Official SOS race results / vote counts / who won | `/races/#cycle-2026`, state cycle summaries, results/reps surfaces | “Source: \<State\> Secretary of State official results” + link + timestamp; callMethod labeled |
| Forecaster rating tiers (Cook, Sabato, Inside Elections, DDHQ) | Race chips, `/races/` RatingBoard (also serves `/polls/` redirect) | “Outlet: Tier (asOf)” with outbound link — stated as fact, not our forecast |
| Candidate names/parties, election dates | Race guides, deadlines, calendar | Official / cited sources with `checkedOn` where applicable |
| OK/FL certification rows; Ballotpedia certification *dates* | Results certification lines | Official .gov or Ballotpedia label+URL |
| Candidate photos already cleared | `public/candidates/` | PD / CC BY / BY-SA per `ATTRIBUTION.md` |
| Official live returns from state feeds | Live tracker + `scripts/official/` | State election-office files |
| Consent Mode GA4 (ads remain off) | Sitewide | Accept/Reject, GPC as reject, stripped `page_location` |

## What comes down / stays blocked (and why)

| Material | Action | Why (clause / reason) |
|----------|--------|------------------------|
| **Further commercial ingest** of Guardian interactive AP JSON (`scripts/build-winners-2026.py`) | **Held** (`LEGAL_HOLD_GUARDIAN_FEED_INGEST=true`); script exits 2 unless override; **superseded** by `scripts/official/` | Guardian Terms (checked 2027-01-01): Guardian Content for personal and non-commercial use only; shall not use, copy, scrape, reproduce, collect, mine and/or extract Guardian Content for any commercial use without prior written approval |
| Automated pull for AZ / MO / NV / NY / OH | **Not enabled** (manual) | Results hosts refused automated requests; no stable public file confirmed |
| Unpublished Ballotpedia scrape cache | Remains unpublished | Large scrape cache, not a factual restatement in our layout; existing legal-hold unpublished path |
| Unlicensed agency photos (AP/Getty etc.) | Already forbidden | `ATTRIBUTION.md` policy; none added |
| Word-for-word article text / distinctive outlet analysis essays | Not introduced; rating *tiers* only | Owner policy: no copied written analysis |
| Display of race winners / vote facts | **On** via SOS attribution (hold default off) | Public government records / facts under owner policy |
| Display of forecaster rating tiers | **Restored** (hold default off) | Facts with credit+link under revised policy |

Display flags `LEGAL_HOLD_AP_RESULTS` / `LEGAL_HOLD_FORECASTER_RATINGS` / `LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES` remain available but **default false**.

## Issue table

| domain | exact URL | observed issue | priority | current evidence | fix made | test results | unresolved / owner |
|--------|-----------|----------------|----------|------------------|----------|--------------|--------------------|
| mapthemidterms.com | Guardian feed importer | Commercial scrape/extract of Guardian Content | P0 | Guardian ToS commercial + scrape/extract clauses (2027-01-01) | Hold re-ingest; replace producer with official SOS adapters | Importer guard; official fixture tests | Joshua/counsel if commercial Guardian license wanted |
| mapthemidterms.com | Results / race hubs | Need pullable source replacing AP/Guardian | P0 | Owner follow-up 1 Jan 2027 | Catalog + ingest + SOS attribution + projection rules | `npm test` official adapters | Live SOS fetch may hit CF challenges from agent VM |
| mapthemidterms.com | AZ/MO/NV/NY/OH | Automated access refused | P0 | live-sources cors/terms | Left `access=manual` | catalog | Re-check terms/robots before enabling |
| mapthemidterms.com | Ratings chips/board | Earlier draft withheld rating tiers | P0 | Prior hold | Restore tier facts with credit+link | unit | — |
| mapthemidterms.com | `/copyright` | Need clear corrections + takedown | P1 | Corrections + DMCA already present | Added **Corrections and takedown requests** section promising prompt review/removal | legal-pages check | — |
| mapthemidterms.com | Consent / privacy | GPC + query strip | P1 | consent.js | GPC=reject; pathname-only `page_location`; privacy text | local consent matrix | Live CF challenge from agent VM |
| mapthemidterms.com | Voting dates | Accuracy | monitor | `checkedOn` + official hrefs | **no finding** (structure adequate) | spot check | Periodic SOS re-read |
| mapthemidterms.com | Photos / live official / local SOS | Rights | monitor | ATTRIBUTION, live-sources | **no finding** for owned-material take-down | — | Keep Commons-only photos |
| mapthemidterms.com | a11y | WCAG 2.2 AA target | P1 | — | Consent focus styles retained | axe 0 on key local pages | Full AA review |

## Live vs repo

Live Cloudflare Pages may still lag this branch until owner-approved deploy. Final live fetches from this agent VM hit Cloudflare bot challenges; local export of this branch is the verification target. No deploy in this sprint.

## Test results (this revise)

| Check | Result |
|-------|--------|
| `npm test` | Includes `scripts/official/call-rules.test.mjs` + `adapters.test.mjs` |
| `npm run test:official` | Fixture adapters (NC/GA/IA/FL) + projection rules |
| `python3 scripts/build-winners-2026.py` | Exit 2 — Guardian feed ingest held (expected) |
| `npm run official:build-winners` | Reattributes winners2026 to SOS source lines |
| Consent / axe / legal pages | Prior revise still applicable; no deploy |

## Unverified

- Whether a Guardian commercial license can be obtained for feed re-ingest (Joshua/counsel) — **not required** if SOS pipeline remains the producer.  
- Fresh robots.txt bodies for every SOS host (many 404/challenge).  
- Real EEA geo-IP.  
- Full WCAG 2.2 AA.  
- Live HTML after this revise (no deploy).  
