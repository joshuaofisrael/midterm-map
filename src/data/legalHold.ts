/**
 * Reversible legal-hold feature flags for the 2027-01 rights gate.
 *
 * When a hold is true, copied third-party outputs stay in the repo as evidence
 * but are not rendered. Flip the flag to restore display after written rights
 * are established. Do not delete held datasets.
 *
 * Env overrides (optional, for local review only):
 *   LEGAL_HOLD_AP_RESULTS=false
 *   LEGAL_HOLD_FORECASTER_RATINGS=false
 *   LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES=false
 */
function envHold(name: string, defaultOn: boolean): boolean {
  const raw = process.env[name];
  if (raw == null || raw === "") return defaultOn;
  const v = raw.trim().toLowerCase();
  if (v === "0" || v === "false" || v === "off" || v === "no") return false;
  if (v === "1" || v === "true" || v === "on" || v === "yes") return true;
  return defaultOn;
}

/** Hold Associated Press race calls / vote tables imported via the Guardian feed. */
export const LEGAL_HOLD_AP_RESULTS = envHold("LEGAL_HOLD_AP_RESULTS", true);

/** Hold Cook / Sabato / Inside Elections / Decision Desk HQ rating chips and boards. */
export const LEGAL_HOLD_FORECASTER_RATINGS = envHold("LEGAL_HOLD_FORECASTER_RATINGS", true);

/**
 * Hold Ballotpedia-sourced certification *deadline* lines that are not also
 * confirmed from a state election-office URL in CERTIFIED_2026 / official rows.
 */
export const LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES = envHold(
  "LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES",
  true,
);

export const LEGAL_HOLD = {
  apResults: LEGAL_HOLD_AP_RESULTS,
  forecasterRatings: LEGAL_HOLD_FORECASTER_RATINGS,
  ballotpediaCertDeadlines: LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES,
} as const;

/**
 * Remove sentences that republish named-outlet race-rating claims from prose
 * while the forecaster hold is on. Leaves election-office and poll facts alone
 * when they do not name those outlets' rating tiers.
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
