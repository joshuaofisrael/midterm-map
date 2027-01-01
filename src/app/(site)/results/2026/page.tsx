import Link from "next/link";
import { EmailSignup } from "@/components/EmailSignup";
import { JsonLd } from "@/components/JsonLd";
import { LegalHoldNotice } from "@/components/LegalHoldNotice";
import { CERTIFIED_2026, longDate } from "@/data/certification2026";
import {
  AP_RESULTS_HELD,
  OPEN_ELECTIONS_NOTE,
  PROJECTION_RULE,
  RACES_2026,
  UNCALLED_2026,
  WINNERS_2026,
  WINNERS_FETCHED_AT,
  etDate,
  statusLine,
  winnerOf,
} from "@/data/winners2026";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: AP_RESULTS_HELD
    ? "2026 election results: official state links"
    : "Who won the 2026 elections: Senate, House and governor winners",
  description: AP_RESULTS_HELD
    ? "Official state election-office links for 2026 Senate, House and governor races. Third-party race calls are on hold pending rights review."
    : "Who won the 2026 midterms: official state results and transparent site projections for Senate, House and governor races. Unofficial until certified.",
  path: "/results/2026",
  index: true,
});

const FAQS = AP_RESULTS_HELD
  ? ([
      {
        question: "Who won the 2026 midterms?",
        answer:
          "This index keeps a page for every 2026 Senate, House and governor race tracked here, with a link to that state's official results. Third-party race calls are on hold pending rights review. Use the state election office for certified outcomes.",
      },
      {
        question: "Who controls the House after the 2026 midterms?",
        answer:
          "A House majority is 218 of 435 seats. See How the House majority works for the seat math, then use each state's official returns for seat holders.",
      },
      {
        question: "Who controls the Senate after the 2026 midterms?",
        answer:
          "Senate control depends on the 100 seats and any vacancies. See How the Senate majority works for the rules, then use each state's official returns for seat holders.",
      },
      {
        question: "Are these official certified results?",
        answer:
          "No. This site does not certify results. Official results come from each state's election office after certification. Links to official returns appear on each race page.",
      },
    ] as const)
  : ([
      {
        question: "Who won the 2026 midterms?",
        answer:
          "This page lists every 2026 Senate, House and governor race. Winners come from official Secretary of State / board of elections results (or transparent site projections). Other races are too early to call, with a link to the state's official results. Vote counts stay unofficial until a state certifies them.",
      },
      {
        question: "Who controls the House after the 2026 midterms?",
        answer:
          "A House majority is 218 of 435 seats. See How the House majority works for the seat math, then use the House races on this page for official-state winners.",
      },
      {
        question: "Who controls the Senate after the 2026 midterms?",
        answer:
          "Senate control depends on the 100 seats and any vacancies. See How the Senate majority works for the rules, then use the Senate races on this page for official-state winners.",
      },
      {
        question: "Are these official certified results?",
        answer:
          "No. Map the Midterms restates official state results and may apply published projection rules. Official certified results come from each state's election office. Links appear on the results hub.",
      },
    ] as const);

export default function Winners2026Index() {
  const states = [...new Set(RACES_2026.map((w) => w.stateName))].sort();
  const count = (office: string) => WINNERS_2026.filter((w) => w.office === office).length;
  const total = (office: string) => RACES_2026.filter((w) => w.office === office).length;
  const certifiedEntries = Object.entries(CERTIFIED_2026);
  return (
    <div className="space-y-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Results", path: "/results" },
          { name: "2026 winners", path: "/results/2026" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />
      <h1 className="font-serif text-3xl font-semibold">
        {AP_RESULTS_HELD ? "2026 election results" : "Who won the 2026 elections"}
      </h1>
      {AP_RESULTS_HELD ? (
        <>
          <LegalHoldNotice title="Associated Press race calls on hold">
            <p>
              Copied Associated Press race calls and vote tables (imported via the Guardian&apos;s
              published AP feed; last read {etDate(WINNERS_FETCHED_AT)}) are withheld. Race pages
              below stay live and point to official state election-office results. Recorded
              certifications from official sources are listed when this site has them.
            </p>
          </LegalHoldNotice>
          {certifiedEntries.length ? (
            <section aria-labelledby="certified">
              <h2 id="certified" className="font-serif text-xl font-semibold">
                Certifications recorded from official sources
              </h2>
              <ul className="mt-2 list-disc pl-5 text-sm">
                {certifiedEntries.map(([code, cert]) => (
                  <li key={code}>
                    {code}: certified {longDate(cert.date)} —{" "}
                    <a className="text-navy underline" href={cert.href} rel="noopener noreferrer">
                      {cert.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <ul className="grid gap-2 text-sm sm:grid-cols-3">
            {(["Senate", "Governor", "House"] as const).map((o) => (
              <li key={o} className="rounded-xl border border-line p-3">
                <strong>{o}:</strong> {total(o)} races tracked (third-party calls withheld)
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className="text-sm leading-6">
            Every 2026 Senate, governor and House race. Winners come from official state results; a race is projected
            only under published rules ({PROJECTION_RULE}) Otherwise pages show too early to call. Vote counts are
            unofficial until certified. Official pipeline last stamped {etDate(WINNERS_FETCHED_AT)}. For majority rules,
            see{" "}
            <Link className="text-navy hover:underline" href="/learn/house-majority">
              How the House majority works
            </Link>{" "}
            and{" "}
            <Link className="text-navy hover:underline" href="/learn/senate-majority">
              How the Senate majority works
            </Link>
            . The broader results hub is at{" "}
            <Link className="text-navy hover:underline" href="/results">
              /results/
            </Link>
            . {OPEN_ELECTIONS_NOTE}
          </p>
          <ul className="grid gap-2 text-sm sm:grid-cols-3">
            {(["Senate", "Governor", "House"] as const).map((o) => (
              <li key={o} className="rounded-xl border border-line p-3">
                <strong>{o}:</strong> {count(o)} of {total(o)} with official or projected winners
              </li>
            ))}
          </ul>
          {UNCALLED_2026.length ? (
            <section aria-labelledby="not-called">
              <h2 id="not-called" className="font-serif text-xl font-semibold">
                Too early / runoff ({UNCALLED_2026.length})
              </h2>
              <ul className="mt-1 list-disc pl-5 text-sm">
                {UNCALLED_2026.map((w) => (
                  <li key={w.slug}>
                    <Link className="text-navy hover:underline" href={`/results/2026/${w.slug}`}>
                      {w.label}
                    </Link>
                    : {statusLine(w)} ·{" "}
                    <a className="text-navy underline" href={w.official.href} rel="noopener noreferrer">
                      official results
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      )}
      {states.map((s) => (
        <section key={s}>
          <h2 className="font-serif text-xl font-semibold">{s}</h2>
          <ul className="mt-1 list-disc pl-5 text-sm">
            {RACES_2026.filter((w) => w.stateName === s).map((w) => (
              <li key={w.slug}>
                <Link className="text-navy hover:underline" href={`/results/2026/${w.slug}`}>
                  {w.label}
                </Link>
                :{" "}
                {AP_RESULTS_HELD ? (
                  <>
                    <a className="text-navy underline" href={w.official.href} rel="noopener noreferrer">
                      official results
                    </a>
                  </>
                ) : (
                  winnerOf(w)?.name ?? statusLine(w)
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section aria-labelledby="who-won-faq" className="space-y-4 rounded-xl border border-line bg-paper-card p-5 shadow-card">
        <h2 id="who-won-faq" className="font-serif text-xl font-semibold">
          Frequently asked questions
        </h2>
        <dl className="space-y-4 text-sm leading-6">
          {FAQS.map((faq) => (
            <div key={faq.question}>
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-1 text-ink-muted">
                {faq.question === "Who controls the House after the 2026 midterms?" ? (
                  <>
                    A House majority is 218 of 435 seats. See{" "}
                    <Link className="text-navy hover:underline" href="/learn/house-majority">
                      How the House majority works
                    </Link>{" "}
                    for the seat math
                    {AP_RESULTS_HELD
                      ? ", then use each state's official returns for seat holders."
                      : ", then use the House races on this page for official-state winners."}
                  </>
                ) : faq.question === "Who controls the Senate after the 2026 midterms?" ? (
                  <>
                    Senate control depends on the 100 seats and any vacancies. See{" "}
                    <Link className="text-navy hover:underline" href="/learn/senate-majority">
                      How the Senate majority works
                    </Link>{" "}
                    for the rules
                    {AP_RESULTS_HELD
                      ? ", then use each state's official returns for seat holders."
                      : ", then use the Senate races on this page for official-state winners."}
                  </>
                ) : faq.question === "Are these official certified results?" ? (
                  <>
                    No.{" "}
                    {AP_RESULTS_HELD
                      ? "This site does not certify results."
                      : "Map the Midterms restates official state results and may apply published projection rules."}{" "}
                    Official results come from each state&apos;s election office after certification. Links to official
                    returns appear on the{" "}
                    <Link className="text-navy hover:underline" href="/results">
                      results hub
                    </Link>
                    .
                  </>
                ) : (
                  faq.answer
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <EmailSignup />
    </div>
  );
}
