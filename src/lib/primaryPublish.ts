/**
 * A primary page enters the static build and the sitemap on its publishAfter
 * date, seven days before election day. The same URL is the election-night
 * results page. Comparison uses the UTC calendar day of the build.
 */

export function utcDay(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function primaryIsPublished(publishAfter: string, now: Date = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishAfter)) {
    throw new Error(`publishAfter must be YYYY-MM-DD, got ${publishAfter}`);
  }
  return utcDay(now) >= publishAfter;
}

/** publishAfter is the election day minus seven days. */
export function publishAfterFor(electionIso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(electionIso);
  if (!match) throw new Error(`election date must be YYYY-MM-DD, got ${electionIso}`);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  date.setUTCDate(date.getUTCDate() - 7);
  return date.toISOString().slice(0, 10);
}
