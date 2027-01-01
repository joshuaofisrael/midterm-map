# Legal hold evidence (owner policy 1 Jan 2027)

Public **facts** stay up: race calls, vote counts, who won, candidate facts, dates,
and forecaster rating tiers stated as facts with credit and a link. Facts are not
treated as owned content. Do not copy a source’s distinctive written analysis,
word-for-word article text, or unlicensed photos.

## Active hold

| Hold flag | Default | Why | What stays |
|-----------|---------|-----|------------|
| `LEGAL_HOLD_GUARDIAN_FEED_INGEST` | **on** | Guardian Terms of Service (checked 2027-01-01): use of Guardian Content is for personal and non-commercial use only; you shall not use, copy, scrape, reproduce, alter, modify, collect, mine and/or extract the Guardian Content for any commercial use without prior written approval. The importer `scripts/build-winners-2026.py` pulls Guardian interactive AP JSON. | **Superseded producer:** `scripts/official/` (SOS / board feeds). Do not re-run the Guardian importer while this flag is on. Display uses official-state attribution. |

## Display holds (default off)

| Hold flag | Default | Notes |
|-----------|---------|-------|
| `LEGAL_HOLD_AP_RESULTS` | off | Flip on only if counsel requires temporary withdrawal of displayed call/vote facts |
| `LEGAL_HOLD_FORECASTER_RATINGS` | off | Rating chips/boards as “Outlet rates this Tier (date)” with link are allowed; not their essays |
| `LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES` | off | Certification calendar dates with Ballotpedia attribution |

## Still not published

| Asset | Reason |
|-------|--------|
| `src/data/ballotpedia/cache.json` | Large scrape cache; unpublished via existing legal-hold gate. Not factual restatement in our layout. |

## Photos

`public/ATTRIBUTION.md` — PD / CC BY / BY-SA only. No AP/Getty agency photos.

Owner: prefer official SOS ingest (`npm run official:ingest`). Counsel / Joshua only if a Guardian commercial license is still wanted.
