import { SITE } from "@/data/site";

/**
 * 2026 voting guidance locks into an archive the day after Election Day.
 * A line with an end date still inside that window keeps its own marker.
 * Certification dates are not stored here. Do not invent them.
 */
export const VOTING_ARCHIVE_LOCKED_ISO = "2026-12-06";
export const VOTING_ARCHIVE_LOCKED_LABEL = "December 6, 2026";

export const VOTING_ARCHIVE_TITLE = "Archive of the November 3, 2026 general election";

export const VOTING_ARCHIVE_NOTICE =
  "Registration, early voting, and mail ballot dates in this archive have passed unless a line still shows an open window. They are a record of that election. They are not instructions for a later election. This site does not store a certification date for each state. Results stay unofficial until the state election office certifies them.";

/** Short lead for FAQ answers that still quote the sourced 2026 calendar. */
export const VOTING_ARCHIVE_LEAD =
  "The November 3, 2026 general election has been held. Dates in this answer are an archive of that election, not instructions for a later election.";

export function isoToday(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** True once Election Day is in the past on the Eastern calendar. */
export function votingGuidanceArchived(todayIso = isoToday()): boolean {
  return todayIso > SITE.electionDayIso;
}

/**
 * A 2026 deadline should not read as open advice.
 * A printed end date that is still ahead of `todayIso` stays open.
 * A line with no end date is closed once the election itself is past.
 */
export function deadlineReadsAsClosed(
  fact: { endsOn?: string },
  todayIso = isoToday(),
): boolean {
  if (!votingGuidanceArchived(todayIso)) return false;
  if (!fact.endsOn) return true;
  return fact.endsOn < todayIso;
}
