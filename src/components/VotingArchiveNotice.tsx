import {
  VOTING_ARCHIVE_LOCKED_LABEL,
  VOTING_ARCHIVE_NOTICE,
  VOTING_ARCHIVE_TITLE,
} from "@/data/votingArchive";

/** Visible archive label for 2026 registration, early voting, and mail ballot dates. */
export function VotingArchiveNotice({ checkedOn }: { checkedOn?: string }) {
  return (
    <aside
      className="rounded-lg border border-notice-line bg-notice-wash px-4 py-3 text-sm leading-6 text-navy-deep"
      role="note"
    >
      <p className="font-semibold">{VOTING_ARCHIVE_TITLE}</p>
      <p className="mt-1 text-ink">{VOTING_ARCHIVE_NOTICE}</p>
      <p className="mt-1 text-ink">
        Locked as an archive on {VOTING_ARCHIVE_LOCKED_LABEL}.
        {checkedOn ? ` Lines in this section were checked ${checkedOn}.` : " Each state line shows the day it was checked."}
      </p>
    </aside>
  );
}
