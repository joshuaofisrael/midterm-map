import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Byline } from "@/components/Byline";
import { ContentTrust } from "@/components/ContentTrust";
import { CrossLinks } from "@/components/CrossLinks";
import { EmailSignup } from "@/components/EmailSignup";
import { InfoNote } from "@/components/InfoNote";
import { JsonLd } from "@/components/JsonLd";
import { OfficialNotice } from "@/components/OfficialNotice";
import { PageHeader } from "@/components/PageHeader";
import { BallotpediaLink } from "@/components/BallotpediaLink";
import {
  CANDIDATE_LIST_LABEL,
  PRIMARY_DATE_BASIS_LABEL,
  PRIMARIES_CHECKED_ON,
  primaryPath,
  type PrimaryElection,
} from "@/data/primaries";
import { breadcrumbJsonLd } from "@/lib/metadata";

export function PrimaryElectionView({ primary }: { primary: PrimaryElection }) {
  const path = primaryPath(primary.slug);
  const offices = [...new Set(primary.candidates.map((candidate) => candidate.office))];

  return (
    <div className="space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Upcoming primaries", path: "/primaries" },
          { name: primary.shortTitle, path },
        ])}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/primaries", label: "Upcoming primaries" },
          { label: primary.shortTitle },
        ]}
      />
      <PageHeader eyebrow={primary.jurisdiction} title={primary.title} lede={primary.summary}>
        <InfoNote />
      </PageHeader>
      <Byline className="mt-0" />
      <ContentTrust
        updated={PRIMARIES_CHECKED_ON}
        pagePath={path}
        officeHref={primary.resultsOffice.href}
        officeLabel={primary.resultsOffice.label}
      />
      <OfficialNotice />
      <section className="rounded-xl border border-line bg-paper-card p-5 shadow-card">
        <p className="text-xs font-semibold uppercase tracking-wide text-navy">
          {PRIMARY_DATE_BASIS_LABEL[primary.dateBasis]}
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold">
          {primary.electionIso ? <time dateTime={primary.electionIso}>{primary.dateLabel}</time> : primary.dateLabel}
        </h2>
        <p className="mt-2 text-sm leading-6 text-ink-muted">
          This is the permanent page for this election. It is published before election day with the
          official date and the candidate list then available. On election night the same URL carries
          unofficial returns. Returns stay unofficial until the election office certifies them.
        </p>
        {primary.publishAfter ? (
          <p className="mt-2 text-sm text-ink-muted">
            Scheduled to publish on {primary.publishAfter}, seven days before election day.
          </p>
        ) : null}
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold">Offices</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6">
          {primary.offices.map((office) => (
            <li key={office}>{office}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold">Candidates</h2>
        <p className="mt-2 text-sm font-semibold">{CANDIDATE_LIST_LABEL[primary.candidateListStatus]}</p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-muted">{primary.candidateNote}</p>
        {primary.candidates.length === 0 ? (
          <p className="mt-3 text-sm leading-6">The candidate list is pending.</p>
        ) : (
          <div className="mt-4 space-y-6">
            {offices.map((office) => (
              <div key={office}>
                <h3 className="font-serif text-xl font-semibold">{office}</h3>
                <ul className="mt-3 space-y-3">
                  {primary.candidates
                    .filter((candidate) => candidate.office === office)
                    .map((candidate) => (
                      <li key={`${candidate.office}-${candidate.name}`} className="rounded-xl border border-line bg-paper-card p-4">
                        <p className="font-semibold">{candidate.name}</p>
                        <p className="text-sm text-ink-muted">
                          {[candidate.party, candidate.status, candidate.filedOn ? `Filed ${candidate.filedOn}` : null]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        {candidate.ballotpedia ? (
                          <p className="mt-1">
                            <BallotpediaLink href={candidate.ballotpedia} />
                          </p>
                        ) : null}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
      <section className="rounded-xl border border-line bg-paper-card p-5 shadow-card">
        <h2 className="font-serif text-2xl font-semibold">Election night results</h2>
        <p className="mt-2 text-sm leading-6 text-ink-muted">
          Unofficial returns will be posted on this same URL after polls close. This site does not
          certify results. Confirm totals with{" "}
          <a className="font-medium text-navy hover:underline" href={primary.resultsOffice.href} rel="noopener noreferrer">
            {primary.resultsOffice.label}
          </a>
          .
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold">Sources</h2>
        <p className="mt-2 text-sm text-ink-muted">Read on {PRIMARIES_CHECKED_ON}.</p>
        <ul className="mt-3 space-y-1 text-sm">
          {primary.sources.map((source) => (
            <li key={source.href}>
              <a className="font-medium text-navy hover:underline" href={source.href} rel="noopener noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <EmailSignup />
      <CrossLinks omitHref="/primaries" />
      <p className="text-sm">
        <Link className="font-medium text-navy hover:underline" href="/primaries">
          All upcoming primaries
        </Link>
        {" · "}
        <Link className="font-medium text-navy hover:underline" href="/calendar">
          Election calendar
        </Link>
      </p>
    </div>
  );
}
