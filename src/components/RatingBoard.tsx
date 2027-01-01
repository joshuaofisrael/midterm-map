import Link from "next/link";
import { LegalHoldNotice } from "@/components/LegalHoldNotice";
import { LEGAL_HOLD_FORECASTER_RATINGS } from "@/data/legalHold";
import { ratingBoard } from "@/data/polls";
import { ratingTone } from "@/lib/format";

export function RatingBoard() {
  if (LEGAL_HOLD_FORECASTER_RATINGS) {
    return (
      <section>
        <div className="mb-4">
          <h2 className="font-serif text-2xl font-semibold">Attributed race ratings</h2>
        </div>
        <LegalHoldNotice title="Forecaster race ratings on hold">
          <p>
            Copied race-rating tiers previously quoted from Cook Political Report, Inside Elections,
            Sabato&apos;s Crystal Ball, and Decision Desk HQ are withheld. No written republication
            license for those ratings was found in this repository. Published polls cited below with
            pollster, dates, sample, and source links remain. For each outlet&apos;s own ratings, open
            that outlet directly.
          </p>
          <ul className="list-disc pl-5">
            <li>
              <a className="text-navy underline" href="https://www.cookpolitical.com/ratings/senate-race-ratings" rel="noopener noreferrer">
                Cook Political Report Senate ratings
              </a>
            </li>
            <li>
              <a className="text-navy underline" href="https://centerforpolitics.org/crystalball/" rel="noopener noreferrer">
                Sabato&apos;s Crystal Ball
              </a>
            </li>
            <li>
              <a className="text-navy underline" href="https://www.insideelections.com/" rel="noopener noreferrer">
                Inside Elections
              </a>
            </li>
            <li>
              <a className="text-navy underline" href="https://decisiondeskhq.com/" rel="noopener noreferrer">
                Decision Desk HQ
              </a>
            </li>
          </ul>
        </LegalHoldNotice>
      </section>
    );
  }

  const columns = ratingBoard();

  return (
    <section>
      <div className="mb-4">
        <h2 className="font-serif text-2xl font-semibold">Attributed race ratings</h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-ink-muted">
          Placements appear only when a named outlet (Cook Political Report, Inside Elections,
          Sabato’s Crystal Ball, or Decision Desk HQ) has published a rating we can link.
          They are not Map the Midterms forecasts.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((column) => (
          <div key={column.tier} className="rounded-xl border border-line bg-paper-card p-3">
            <div className={`mb-3 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${ratingTone(column.tier)}`}>
              {column.tier}
            </div>
            <ul className="space-y-2">
              {column.races.map((race) => {
                const match = race.ratings.find((rating) => rating.tier === column.tier);
                return (
                  <li key={`${race.slug}-${column.tier}`}>
                    <Link className="text-sm font-medium text-navy hover:underline" href={`/races/${race.slug}`}>
                      {race.shortTitle}
                    </Link>
                    {match && (
                      <p className="text-xs text-ink-muted">
                        {match.outlet} · {match.asOf}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
