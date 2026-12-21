import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HouseAd } from "@/components/HouseAd";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Live election results",
  description:
    "Live-results pages for U.S. elections held outside the November 2026 midterms, with official schedules and unofficial totals copied from the official source.",
  path: "/results",
});

export default function ResultsPage() {
  return (
    <>
      <HouseAd path="/results" />
      <div className="space-y-8">
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Live results", path: "/results" },
          ])}
        />
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Live results" }]} />
        <PageHeader
          eyebrow="Live results"
          title="Live election results"
          lede="Live-results pages for U.S. elections held outside the November 2026 midterms. Each page carries the official schedule and a results table copied from the official source. Not an official source."
        />
        <section className="rounded-xl border border-line bg-paper-card p-5">
          <h2 className="font-serif text-xl font-semibold">Recent</h2>
          <p className="mt-3 leading-7">
            <Link className="font-medium text-navy hover:underline" href="/results/la-2026-12-12">
              Louisiana, Saturday, December 12, 2026
            </Link>
            : U.S. House 5th and 6th Districts and State Senate District 14, unofficial results with
            all precincts reporting.
          </p>
        </section>
        <p className="text-sm leading-6">
          The 2026 midterm results pages are archived in the{" "}
          <Link className="font-medium text-navy hover:underline" href="/races">
            race guides
          </Link>
          . See also the{" "}
          <Link className="font-medium text-navy hover:underline" href="/calendar">
            US election calendar
          </Link>{" "}
          for later dates.
        </p>
      </div>
    </>
  );
}
