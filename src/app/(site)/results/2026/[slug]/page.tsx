import Link from "next/link";
import { notFound } from "next/navigation";
import { ApResultsHeld } from "@/components/ApResultsHeld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EmailSignup } from "@/components/EmailSignup";
import { JsonLd } from "@/components/JsonLd";
import { getState } from "@/data/states";
import {
  AP_RESULTS_HELD,
  OPEN_ELECTIONS_NOTE,
  PROJECTION_RULE,
  RACES_2026,
  getRace,
  nextWinner,
  sourceAttribution,
  winnerOf,
  winnerTitle,
  winnerDescription,
  etDate,
  statusLine,
} from "@/data/winners2026";
import { CERTIFIED_2026, CERT_DEADLINES_2026, longDate } from "@/data/certification2026";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";
import { repDistrictPath, repState } from "@/data/representatives2026";

export const dynamicParams = false;

export function generateStaticParams() {
  return RACES_2026.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const w = getRace((await params).slug);
  if (!w) return {};
  if (AP_RESULTS_HELD) {
    return pageMetadata({
      title: `${w.label} 2026 results`,
      description: `Official ${w.stateName} election-office results link for the 2026 ${w.label} race. Third-party race calls are on hold pending rights review.`,
      path: `/results/2026/${w.slug}`,
      index: true,
    });
  }
  return pageMetadata({ title: winnerTitle(w), description: winnerDescription(w), path: `/results/2026/${w.slug}`, index: true });
}

export default async function WinnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const w = getRace((await params).slug);
  if (!w) notFound();
  const win = winnerOf(w);
  const cert = CERTIFIED_2026[w.state];
  const deadline = CERT_DEADLINES_2026[w.state];
  const next = nextWinner(w.slug);
  const hasHub = Boolean(getState(w.state));
  const reps = repState(w.state);
  const seat = reps?.house.find((h) => h.race === w.slug);
  return (
    <div className="space-y-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Results", path: "/results" },
          { name: "2026 winners", path: "/results/2026" },
          { name: w.label, path: `/results/2026/${w.slug}` },
        ])}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Results", href: "/results" },
          { label: "2026 winners", href: "/results/2026" },
          { label: w.label },
        ]}
      />
      {AP_RESULTS_HELD ? (
        <>
          <header>
            <h1 className="font-serif text-3xl font-semibold">{w.label} 2026 results</h1>
          </header>
          <ApResultsHeld race={w} />
        </>
      ) : (
        <>
      <header>
        <h1 className="font-serif text-3xl font-semibold">{winnerTitle(w)}</h1>
        {win ? (
          <p className="mt-3 text-lg leading-7">
            <strong>{win.name}</strong> ({win.party}){" "}
            {w.callMethod === "projected" ? "is the projected winner of" : "won"} the 2026 {w.label} election with{" "}
            {win.pct}% of the vote
            {w.callMethod === "projected"
              ? " under Map the Midterms projection rules"
              : w.callMethod === "attributed" && w.attributedOutlet
                ? `, according to ${w.attributedOutlet} (restated fact)`
                : " per official state results"}
            {w.calledAt ? ` (as of ${etDate(w.calledAt)})` : ""}.
            {w.flipped ? " The seat changed party." : ""}
          </p>
        ) : (
          <p className="mt-3 text-lg leading-7">
            <strong>{statusLine(w)}.</strong>{" "}
            {w.status === "runoff"
              ? "Official returns show no candidate won outright and the race goes to a runoff."
              : "Votes are still being counted. This site does not project a winner until its published rules are met."}{" "}
            Follow the count at the{" "}
            <a className="font-medium text-navy underline" href={w.official.href} rel="noopener noreferrer">
              {w.official.label.replace(/^Source:\s*/i, "")}
            </a>
            .
          </p>
        )}
      </header>
      <section aria-labelledby="cands">
        <h2 id="cands" className="font-serif text-xl font-semibold">Every candidate</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="py-2">Candidate</th><th>Party</th><th className="text-right">Votes</th><th className="text-right">Share</th>
              </tr>
            </thead>
            <tbody>
              {w.candidates.map((c) => (
                <tr key={c.name} className="border-b border-line">
                  <td className="py-2">{c.name}{c.winner ? <strong> ✓ Winner</strong> : null}</td>
                  <td>{c.party}</td>
                  <td className="text-right">{c.votes.toLocaleString("en-US")}</td>
                  <td className="text-right">{c.pct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          Unofficial vote counts as of {etDate(w.lastUpdated)}
          {w.eevp != null ? `, with about ${Math.round(w.eevp)}% of the expected vote counted` : ""}. Totals can change until
          the state certifies the result.
        </p>
        <p className="mt-2 text-sm">
          <strong>Certification:</strong>{" "}
          {cert ? (
            <>
              {w.stateName} certified its 2026 general-election results on {longDate(cert.date)} (
              <a className="text-navy underline" href={cert.href} rel="noopener noreferrer">{cert.label}</a>).
            </>
          ) : (
            <>
              Map the Midterms has not recorded a state certification for this race yet, so these counts are unofficial.
              {deadline ? (
                <>
                  {" "}The state certification date is {longDate(deadline.date)} (
                  <a className="text-navy underline" href={deadline.href} rel="noopener noreferrer">{deadline.label}</a>).
                </>
              ) : null}
            </>
          )}
        </p>
      </section>
      <section className="text-sm leading-6">
        <h2 className="font-serif text-xl font-semibold">Sources</h2>
        <ul className="mt-2 list-disc pl-5">
          <li>
            {(() => {
              const src = sourceAttribution(w);
              return (
                <>
                  <a className="text-navy underline" href={src.href} rel="noopener noreferrer">
                    {src.label}
                  </a>
                  {src.fetchedAt ? <> · updated {etDate(src.fetchedAt)}</> : null}
                  {w.sourceMode === "manual" ? " (manual entry from the official page)" : " (official feed adapter)"}
                </>
              );
            })()}
          </li>
          <li>
            Race calls: {w.callMethod === "projected"
              ? `site projection — ${PROJECTION_RULE}`
              : w.callMethod === "attributed" && w.attributedOutlet
                ? `restated fact attributed to ${w.attributedOutlet}`
                : w.status === "called"
                  ? "winner from official state results / canvass"
                  : "too early to call under site rules"}
            . Guardian/AP commercial feed ingest remains held.
          </li>
          <li>{OPEN_ELECTIONS_NOTE}</li>
        </ul>
      </section>
        </>
      )}
      <nav className="rounded-xl border border-line p-4 text-sm">
        <p>
          {hasHub ? (
            <>
              <Link className="font-medium text-navy hover:underline" href={`/states/${w.state}`}>{w.stateName} election hub</Link>
              {" · "}
            </>
          ) : null}
          <Link className="font-medium text-navy hover:underline" href="/results/2026">All 2026 winners</Link>
          {reps ? (
            <>
              {" · "}
              <Link className="font-medium text-navy hover:underline" href={seat ? repDistrictPath(reps.code, seat.district) : `/representatives/${reps.code}`}>
                {seat ? "Who represents this district" : `${reps.name} senators and representatives`}
              </Link>
            </>
          ) : null}
        </p>
        {next ? (
          <p className="mt-2">
            Next: <Link className="font-medium text-navy hover:underline" href={`/results/2026/${next.slug}`}>{winnerTitle(next)}</Link>
          </p>
        ) : null}
      </nav>
      <EmailSignup state={w.state} />
    </div>
  );
}
