import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Byline } from "@/components/Byline";
import { ContentTrust } from "@/components/ContentTrust";
import { CrossLinks } from "@/components/CrossLinks";
import { EmailSignup } from "@/components/EmailSignup";
import { JsonLd } from "@/components/JsonLd";
import { OfficialNotice } from "@/components/OfficialNotice";
import { PageHeader } from "@/components/PageHeader";
import {
  CANDIDATE_LIST_LABEL,
  PRIMARY_CALENDAR_NOTES,
  PRIMARY_DATE_BASIS_LABEL,
  PRIMARIES_CHECKED_ON,
  PRIMARIES_DESCRIPTION,
  PRIMARIES_TITLE,
  primariesByDate,
  primaryPath,
  publishedPrimaries,
} from "@/data/primaries";
import { SITE } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: PRIMARIES_TITLE,
  description: PRIMARIES_DESCRIPTION,
  path: "/primaries",
});

export default function PrimariesIndexPage() {
  const published = new Set(publishedPrimaries().map((primary) => primary.slug));
  const rows = primariesByDate();

  return (
    <div className="space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: PRIMARIES_TITLE, path: "/primaries" },
        ])}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: PRIMARIES_TITLE }]} />
      <PageHeader
        eyebrow="Primaries"
        title={PRIMARIES_TITLE}
        lede="Dated primaries, notable municipal elections, special-election primaries, and the early 2028 presidential calendar. Each dated line is tied to an official election office or a cited statute. A party date that the state has not adopted is marked as a party date."
      />
      <Byline className="mt-0" />
      <ContentTrust updated={PRIMARIES_CHECKED_ON} pagePath="/primaries" />
      <OfficialNotice compact />
      <div className="max-w-3xl space-y-3 text-sm leading-6 text-ink-muted">
        <p>
          Sources were read on {PRIMARIES_CHECKED_ON}. Each election keeps one permanent URL. That
          page is published and indexed seven days before election day, with the official date and
          the candidate list then available. On election night the same URL is the live-results page.
          Until a page is published, this calendar lists the date and the planned URL without linking
          to an unpublished page.
        </p>
        <p>
          Confirm registration and voting rules with the state or local election office or{" "}
          <a className="font-medium text-navy hover:underline" href={SITE.voteGovUrl} rel="noopener noreferrer">
            Vote.gov
          </a>
          . The broader 2027 and 2028 election calendar is on the{" "}
          <Link className="font-medium text-navy hover:underline" href="/calendar">
            election calendar
          </Link>
          .
        </p>
      </div>
      <section>
        <h2 className="font-serif text-2xl font-semibold">Dated primaries</h2>
        <ol className="mt-4 space-y-4">
          {rows.map((primary) => {
            const live = published.has(primary.slug);
            return (
              <li key={primary.slug} id={primary.slug} className="rounded-xl border border-line bg-paper-card p-5 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wide text-navy">
                  {PRIMARY_DATE_BASIS_LABEL[primary.dateBasis]}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold">
                  {primary.electionIso ? (
                    <time dateTime={primary.electionIso}>{primary.dateLabel}</time>
                  ) : (
                    primary.dateLabel
                  )}
                </h3>
                <p className="mt-1 text-sm font-semibold">
                  {primary.jurisdiction}
                  <span aria-hidden="true"> · </span>
                  {primary.shortTitle}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{primary.summary}</p>
                <p className="mt-2 text-sm">{CANDIDATE_LIST_LABEL[primary.candidateListStatus]}</p>
                <p className="mt-2 text-sm">
                  Permanent URL:{" "}
                  {live ? (
                    <Link className="font-medium text-navy hover:underline" href={primaryPath(primary.slug)}>
                      {primaryPath(primary.slug)}/
                    </Link>
                  ) : (
                    <span>
                      {primaryPath(primary.slug)}/
                      {primary.publishAfter ? ` · publishes ${primary.publishAfter}` : ""}
                    </span>
                  )}
                </p>
                <ul className="mt-3 space-y-1 text-sm">
                  {primary.sources.map((source) => (
                    <li key={source.href}>
                      <a className="font-medium text-navy hover:underline" href={source.href} rel="noopener noreferrer">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold">Dates not set by a state election office</h2>
        <ol className="mt-4 space-y-4">
          {PRIMARY_CALENDAR_NOTES.map((note) => (
            <li key={note.id} id={note.id} className="rounded-xl border border-line bg-paper-card p-5 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-wide text-navy">
                {PRIMARY_DATE_BASIS_LABEL[note.dateBasis]}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold">{note.dateLabel}</h3>
              <p className="mt-1 text-sm font-semibold">
                {note.jurisdiction}
                <span aria-hidden="true"> · </span>
                {note.office}
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-muted">{note.detail}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {note.sources.map((source) => (
                  <li key={source.href}>
                    <a className="font-medium text-navy hover:underline" href={source.href} rel="noopener noreferrer">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <EmailSignup />
      <CrossLinks omitHref="/primaries" />
    </div>
  );
}
