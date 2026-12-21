import type { Metadata } from "next";
import Link from "next/link";
import { CityRedirectLookup } from "@/components/CityRedirectLookup";
import { HouseAd } from "@/components/HouseAd";
import { PageHeader } from "@/components/PageHeader";
import { SiteJsonLd } from "@/components/SiteJsonLd";
import { SiteShell } from "@/components/SiteShell";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "That address is not a page on Map the Midterms. This site is an unofficial voter information utility and is not affiliated with any government or election authority.",
  // No robots field: Next.js already emits noindex on the 404 page; a second tag duplicated it.
};

export default function NotFound() {
  return (
    <>
      <SiteJsonLd />
      <SiteShell>
        <div>
        <CityRedirectLookup />
        <HouseAd path="/404" />
      <PageHeader
        eyebrow="404"
        title="This page is not on the map"
        lede={`The link may be outdated, or the route does not exist yet. ${SITE.name} is an informational preview — it is not an official election website.`}
      />
      <ul className="space-y-2 text-navy">
        <li>
          <Link className="hover:underline" href="/">
            Home
          </Link>
        </li>
        <li>
          <Link className="hover:underline" href="/ballot">
            Ballot lookup
          </Link>
        </li>
        <li>
          <Link className="hover:underline" href="/races">
            Race guides
          </Link>
        </li>
        <li>
          <Link className="hover:underline" href="/representatives">
            Representatives
          </Link>
        </li>
        <li>
          <Link className="hover:underline" href="/learn">
            Explainers
          </Link>
        </li>
        <li>
          <Link className="hover:underline" href="/about">
            About and operator
          </Link>
        </li>
        </ul>
        </div>
      </SiteShell>
    </>
  );
}
