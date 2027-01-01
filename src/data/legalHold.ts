/**
 * Reversible legal-hold feature flags (owner policy 1 Jan 2027).
 *
 * Public facts (race calls, vote counts, who won, candidate facts, dates,
 * forecaster rating tiers stated as facts with credit + link) stay up.
 * Hold only clearly owned/protected material, or continued ingestion where
 * source terms explicitly prohibit commercial scrape/extract.
 *
 * Env overrides (optional):
 *   LEGAL_HOLD_AP_RESULTS=true
 *   LEGAL_HOLD_FORECASTER_RATINGS=true
 *   LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES=true
 *   LEGAL_HOLD_GUARDIAN_FEED_INGEST=false
 */
function envHold(name: string, defaultOn: boolean): boolean {
  const raw = process.env[name];
  if (raw == null || raw === "") return defaultOn;
  const v = raw.trim().toLowerCase();
  if (v === "0" || v === "false" || v === "off" || v === "no") return false;
  if (v === "1" || v === "true" || v === "on" || v === "yes") return true;
  return defaultOn;
}

/**
 * Display hold for AP-called results tables. Default off (1 Jan 2027): race
 * calls, vote counts, and winners are public facts shown in our layout with
 * attribution. Flip on only if counsel requires temporary withdrawal.
 */
export const LEGAL_HOLD_AP_RESULTS = envHold("LEGAL_HOLD_AP_RESULTS", false);

/**
 * Display hold for forecaster rating *tiers* stated as facts with credit+link.
 * Default off. Does not authorize copying a source's written analysis.
 */
export const LEGAL_HOLD_FORECASTER_RATINGS = envHold("LEGAL_HOLD_FORECASTER_RATINGS", false);

/**
 * Display hold for Ballotpedia-only certification deadline rows. Default off:
 * calendar dates are facts with attribution. Large unpublished scrape caches
 * remain unpublished separately (check-legal-hold unpublished paths).
 */
export const LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES = envHold(
  "LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES",
  false,
);

/**
 * Hold further commercial ingestion of the Guardian interactive US-election
 * JSON that republishes AP race detail. Guardian Terms (checked 2027-01-01)
 * state personal/non-commercial use only and forbid use/copy/scrape/extract of
 * Guardian Content for commercial use without prior written approval.
 * Existing transformed call/vote facts already in winners2026.json may still
 * be shown as attributed facts; do not re-run the importer while this is on.
 */
export const LEGAL_HOLD_GUARDIAN_FEED_INGEST = envHold("LEGAL_HOLD_GUARDIAN_FEED_INGEST", true);

export const LEGAL_HOLD = {
  apResults: LEGAL_HOLD_AP_RESULTS,
  forecasterRatings: LEGAL_HOLD_FORECASTER_RATINGS,
  ballotpediaCertDeadlines: LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES,
  guardianFeedIngest: LEGAL_HOLD_GUARDIAN_FEED_INGEST,
} as const;

/**
 * Optional strip of sentences that name rating outlets. Used only when
 * LEGAL_HOLD_FORECASTER_RATINGS is on. Rating *tiers* as facts are allowed
 * under the 1 Jan 2027 policy when the hold is off.
 */
export function stripCopiedRatingsProse(text: string): string {
  if (typeof text !== "string") return text as unknown as string;
  if (!LEGAL_HOLD_FORECASTER_RATINGS) return text;
  const cleaned = text
    .replace(
      /[^.?!]*(Cook(?:’s|'s| Political)?|Sabato(?:’s|'s)?|Inside Elections|Decision Desk(?: HQ)?|Crystal Ball)[^.?!]*[.?!]/gi,
      " ",
    )
    .replace(/\s+/g, " ")
    .replace(/\s+([,;:])/g, "$1")
    .trim();
  return cleaned || text;
}
