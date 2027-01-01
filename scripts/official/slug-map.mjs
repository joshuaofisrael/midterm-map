/**
 * Map live tracker siteSlug values onto winners2026.json slugs.
 *
 * live:  wa-03-house-2026, ne-al-house-2026, ga-senate-2026
 * winners: wa-house-district-3, ne-house-at-large, ga-senate
 */

export function liveSlugToWinnerSlug(siteSlug, { special = false } = {}) {
  const raw = String(siteSlug || "").toLowerCase().trim();
  const m = raw.match(/^([a-z]{2})-(.+)-(\d{4})$/);
  if (!m) return null;
  const [, state, rest] = m;
  if (rest === "senate") return special ? `${state}-senate-special` : `${state}-senate`;
  if (rest === "governor") return `${state}-governor`;
  const house = rest.match(/^(\d+|al)-house$/);
  if (house) {
    const dist = house[1];
    if (dist === "al") return `${state}-house-at-large`;
    return `${state}-house-district-${Number(dist)}`;
  }
  return null;
}

export function winnerSlugToLiveSlug(winnerSlug, year = 2026) {
  const raw = String(winnerSlug || "").toLowerCase().trim();
  const senate = raw.match(/^([a-z]{2})-senate(?:-special)?$/);
  if (senate) return `${senate[1]}-senate-${year}`;
  const gov = raw.match(/^([a-z]{2})-governor$/);
  if (gov) return `${gov[1]}-governor-${year}`;
  const atLarge = raw.match(/^([a-z]{2})-house-at-large$/);
  if (atLarge) return `${atLarge[1]}-al-house-${year}`;
  const house = raw.match(/^([a-z]{2})-house-district-(\d+)$/);
  if (house) return `${house[1]}-${String(house[2]).padStart(2, "0")}-house-${year}`;
  return null;
}
