import Link from "next/link";
import { QUOTE_WANTS, quoteHref } from "@/data/quote";
import { tipJarEnabled } from "@/data/monetization";

export const TIP_SMALL_PRINT =
  "Support is arranged by quote request. No payment is taken on this site. It is not a political contribution and is not tax-deductible. Map the Midterms is not affiliated with any campaign, party or PAC.";

/** Support CTA: opens the quote request form. Renders nothing when disabled. */
export function TipJar() {
  if (!tipJarEnabled()) return null;
  return (
    <aside
      id="tip-jar"
      aria-labelledby="tip-jar-heading"
      className="rounded-xl border border-line bg-paper-tint p-5 text-sm leading-6"
    >
      <h2 id="tip-jar-heading" className="font-serif text-lg font-semibold">
        Keep this map free
      </h2>
      <p className="mt-1 text-ink-muted">
        Map the Midterms is free and independent. If it helped you, you can request a quote to
        support the site. We reply by email with a price; no payment is taken here.
      </p>
      <p className="mt-3">
        <Link
          href={quoteHref(QUOTE_WANTS.tip)}
          className="inline-block rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-deep"
        >
          Request a quote
        </Link>
      </p>
      <p className="mt-3 text-xs leading-5 text-ink-muted">{TIP_SMALL_PRINT}</p>
    </aside>
  );
}
