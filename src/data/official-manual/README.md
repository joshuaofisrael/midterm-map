# Manual official results overlays

States with `access: "manual"` in `official-results-catalog.json` do not run
automated fetch. Operators may drop `<ST>.json` here (e.g. `AZ.json`) with a
`races` array using the live tracker race shape (`siteSlug`, candidates, precinct
counts). The ingest script merges these when live adapters are disabled or fail.

Do not enable automated access for AZ, MO, NV, NY, or OH without a fresh terms
and robots review — those hosts refused automated requests in the catalog check.
