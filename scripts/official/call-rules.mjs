/**
 * Transparent race-call rules for Map the Midterms.
 *
 * The site may mark a race "projected" only when the official file supports
 * one of these rules. Otherwise: too early to call, or an attributed outlet
 * call restated as fact. Official winners come only from the SOS file or a
 * certified/manual canvass entry — never from AP/Guardian ingest.
 */

/**
 * @param {{
 *   precinctsReporting?: number|null,
 *   precinctsTotal?: number|null,
 *   candidates?: Array<{ votes?: number, winner?: boolean }>,
 *   certified?: boolean,
 *   outstandingVotes?: number|null,
 *   estimatedVoteCounted?: number|null,
 *   totalExpectedVotes?: number|null,
 * }} race
 * @returns {{ callMethod: 'official'|'projected'|null, reason: string }}
 */
export function evaluateCall(race) {
  const candidates = Array.isArray(race?.candidates) ? race.candidates : [];
  const officialWinner = candidates.some((c) => c && c.winner === true);
  if (race?.certified === true || officialWinner) {
    return {
      callMethod: "official",
      reason: race?.certified
        ? "State election office marked the contest certified."
        : "Official results file marked a winner.",
    };
  }

  const reporting = Number(race?.precinctsReporting);
  const total = Number(race?.precinctsTotal);
  if (Number.isFinite(reporting) && Number.isFinite(total) && total > 0 && reporting >= total) {
    const lead = leadingMargin(candidates);
    if (lead != null) {
      return {
        callMethod: "projected",
        reason: "All precincts/reporting units in the official file are reported (site projection).",
      };
    }
  }

  const outstanding = outstandingVotes(race, candidates);
  const margin = leadingMargin(candidates);
  if (outstanding != null && margin != null && margin > outstanding) {
    return {
      callMethod: "projected",
      reason: "Leading margin exceeds outstanding vote estimate (site projection).",
    };
  }

  return {
    callMethod: null,
    reason: "Too early to call under site rules (incomplete reporting and margin does not exceed outstanding vote).",
  };
}

export function leadingMargin(candidates) {
  const votes = candidates
    .map((c) => Number(c?.votes))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => b - a);
  if (votes.length < 2) return votes.length === 1 ? votes[0] : null;
  return votes[0] - votes[1];
}

export function outstandingVotes(race, candidates = race?.candidates || []) {
  if (race?.outstandingVotes != null && Number.isFinite(Number(race.outstandingVotes))) {
    return Math.max(0, Number(race.outstandingVotes));
  }
  const counted = candidates.reduce((sum, c) => sum + (Number(c?.votes) || 0), 0);
  if (race?.totalExpectedVotes != null && Number.isFinite(Number(race.totalExpectedVotes))) {
    return Math.max(0, Number(race.totalExpectedVotes) - counted);
  }
  const eevp = Number(race?.estimatedVoteCounted);
  if (Number.isFinite(eevp) && eevp > 0 && eevp < 100 && counted > 0) {
    const expected = counted / (eevp / 100);
    return Math.max(0, Math.round(expected - counted));
  }
  const reporting = Number(race?.precinctsReporting);
  const total = Number(race?.precinctsTotal);
  if (Number.isFinite(reporting) && Number.isFinite(total) && total > reporting && reporting > 0 && counted > 0) {
    const expected = (counted / reporting) * total;
    return Math.max(0, Math.round(expected - counted));
  }
  return null;
}

export function callLabel({ callMethod, attributedOutlet, status }) {
  if (status === "runoff") return "Heads to a runoff";
  if (callMethod === "official") return "Winner (official state results)";
  if (callMethod === "projected") return "Projected winner (Map the Midterms rule)";
  if (callMethod === "attributed" && attributedOutlet) {
    return `Called by ${attributedOutlet} (restated fact)`;
  }
  return "Too early to call";
}
