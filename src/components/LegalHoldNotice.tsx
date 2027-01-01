import Link from "next/link";

type Props = {
  title?: string;
  children: React.ReactNode;
  className?: string;
};

/** Visible hold banner. URLs stay live; copied third-party output is withheld. */
export function LegalHoldNotice({
  title = "Content on hold pending rights review",
  children,
  className = "",
}: Props) {
  return (
    <aside
      role="status"
      aria-live="polite"
      className={`rounded-xl border-2 border-amber-800/40 bg-amber-50 p-4 text-sm leading-6 text-ink ${className}`}
    >
      <p className="font-semibold text-amber-950">{title}</p>
      <div className="mt-2 space-y-2 text-ink-muted">{children}</div>
      <p className="mt-3 text-xs text-ink-muted">
        See the{" "}
        <Link className="text-navy underline" href="/disclaimer">
          disclaimer
        </Link>{" "}
        and{" "}
        <Link className="text-navy underline" href="/sources">
          sources
        </Link>{" "}
        pages. This is not a finding of infringement or of clearance.
      </p>
    </aside>
  );
}
