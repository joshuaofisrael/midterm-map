# Legal hold evidence (reversible)

This folder documents third-party datasets that Map the Midterms previously displayed
and that are now gated behind feature flags in `src/data/legalHold.ts`.

**Do not delete** the underlying files. The hold is a display/config gate so URLs stay
alive while rights are reviewed. Flip the matching `LEGAL_HOLD_*` flag to `false` only
after written commercial rights (or a counsel-approved alternative) are recorded.

| Hold flag | Affected assets (kept in place) | Public surface when held |
|-----------|----------------------------------|---------------------------|
| `LEGAL_HOLD_AP_RESULTS` | `src/data/winners2026.json`, `src/data/winners2026-meta.json`, `scripts/build-winners-2026.py` | `/results/2026/*`, cycle-2026 hubs, representatives “elect” lines withhold AP calls and AP vote tables; official state links and recorded certifications remain |
| `LEGAL_HOLD_FORECASTER_RATINGS` | Ratings arrays in `src/data/races/{senate,governors,expansion,house}.ts` via helpers | `/polls/` rating board and race-guide chips withhold outlet tiers; outbound links to outlets may remain without republishing tiers |
| `LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES` | Ballotpedia rows in `src/data/certification2026.ts` `CERT_DEADLINES_2026` | Deadline lines that cite only Ballotpedia are withheld; OK/FL certified rows and other official citations remain |

Checked 2027-01-01: no written AP, Guardian, Cook, Sabato, Inside Elections, or Decision Desk HQ
republication license was found in this repository. Attribution on pages is not permission.

Owner: counsel / Joshua for license acquisition or permanent rebuild from official canvass only.
