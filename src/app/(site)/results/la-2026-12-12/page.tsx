import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HouseAd } from "@/components/HouseAd";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Louisiana election results, December 12, 2026 (unofficial)",
  description:
    "Unofficial Louisiana results for December 12, 2026: U.S. House Districts 5 and 6 and State Senate District 14, copied from the Secretary of State.",
  path: "/results/la-2026-12-12",
});

const CONTESTS = [
  {
    title: "U.S. Representative, 5th Congressional District",
    rows: [
      ["Gabe Firment", "Republican", "83,499", "57.9%"],
      ["Patricia Pat Moore", "Democratic", "60,718", "42.1%"],
    ],
    note: "Precincts reporting: 791 of 791 (100%). Total votes counted in this contest: 144,217.",
  },
  {
    title: "U.S. Representative, 6th Congressional District",
    rows: [
      ["Chauna Banks", "Democratic", "62,091", "43.7%"],
      ["Blake Miguez", "Republican", "80,132", "56.3%"],
    ],
    note: "Precincts reporting: 541 of 541 (100%). Total votes counted in this contest: 142,223.",
  },
  {
    title: "State Senator, 14th Senatorial District (East Baton Rouge Parish)",
    rows: [
      ["Cleo Fields", "Democratic", "12,584", "81.7%"],
      ["Joel Porter", "No party", "2,813", "18.3%"],
    ],
    note: "Precincts reporting: 81 of 81 (100%). Total votes counted in this contest: 15,397.",
  },
];

export default function LouisianaDecemberResultsPage() {
  return (
    <>
      <HouseAd path="/results/la-2026-12-12" />
      <div className="space-y-8">
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Live results", path: "/results" },
            { name: "Louisiana, December 12, 2026", path: "/results/la-2026-12-12" },
          ])}
        />
        <Breadcrumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/results", label: "Live results" },
            { label: "Louisiana, December 12, 2026" },
          ]}
        />
        <PageHeader
          eyebrow="Louisiana"
          title="Louisiana election results: Saturday, December 12, 2026"
          lede="Page opened December 5, 2026. Last updated December 13, 2026, 2:29 PM ET. Status: all precincts reporting in the contests below. Results are unofficial."
        />
        <p className="max-w-3xl leading-7">
          Louisiana voted on Saturday, December 12, 2026. The Secretary of State&apos;s results site
          shows every precinct reporting in the three federal and state legislative contests on the
          ballot, and it labels the results unofficial. We copied the totals below on December 13,
          2026, 2:29 PM ET. The Secretary of State&apos;s data file for this election is stamped
          December 13 at 5:00 a.m., which is the latest update it had published when we looked.
        </p>
        <p className="max-w-3xl text-sm leading-6 text-ink-muted">
          Not an official source. The figures come from the{" "}
          <a className="text-navy underline" href="https://voterportal.sos.la.gov/graphical" rel="noopener noreferrer">
            Louisiana Secretary of State&apos;s graphical results
          </a>
          . The Secretary of State does not treat them as final until they are certified, and counts
          can still change. We do not call races.
        </p>
        <p className="max-w-3xl text-sm leading-6">
          Votes are the Secretary of State&apos;s totals. The percent column is our own arithmetic
          from those totals and covers only the candidates listed. The Secretary of State lists 264
          contests for this date in all, including judges, district attorneys, a sheriff and parish
          offices.
        </p>
        {CONTESTS.map((contest) => (
          <section key={contest.title}>
            <h2 className="font-serif text-xl font-semibold">{contest.title}</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-2">Candidate</th>
                    <th>Party</th>
                    <th>Votes</th>
                    <th>Percent of votes counted</th>
                  </tr>
                </thead>
                <tbody>
                  {contest.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-line">
                      {row.map((cell) => (
                        <td key={cell} className="py-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-ink-muted">{contest.note}</p>
          </section>
        ))}
        <section>
          <h2 className="font-serif text-xl font-semibold">What was on the ballot</h2>
          <p className="mt-2 max-w-3xl leading-7">
            The Secretary of State calls this the open U.S. Representative general, open general and
            special primary election. The special primary applies only to State Senate District 14 in
            the Parish of East Baton Rouge. The two U.S. House contests are for the 5th and 6th
            Congressional Districts. Candidate qualifying ran October 14 to 16, 2026, per the
            Secretary of State.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-xl font-semibold">Where the official results are</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className="text-navy underline" href="https://www.sos.la.gov/elections-voting/election-results-statistics" rel="noopener noreferrer">
                Louisiana Secretary of State: election results and statistics
              </a>
            </li>
            <li>
              <a className="text-navy underline" href="https://voterportal.sos.la.gov/graphical" rel="noopener noreferrer">
                Louisiana Secretary of State: graphical election results
              </a>
            </li>
            <li>
              <a className="text-navy underline" href="https://www.sos.la.gov/elections-voting/election-dates" rel="noopener noreferrer">
                Louisiana Secretary of State: election dates
              </a>
            </li>
          </ul>
        </section>
        <p className="text-sm">
          <Link className="font-medium text-navy hover:underline" href="/calendar">
            US election calendar
          </Link>
          {" · "}
          <Link className="font-medium text-navy hover:underline" href="/races">
            All race guides
          </Link>
          {" · "}
          <Link className="font-medium text-navy hover:underline" href="/results">
            Live results hub
          </Link>
        </p>
      </div>
    </>
  );
}
