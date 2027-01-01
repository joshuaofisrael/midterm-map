import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HouseAd } from "@/components/HouseAd";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { SITE } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Request a quote",
  description: `Request a price quote from ${SITE.name}. No payment is taken on this site; we reply by email.`,
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <HouseAd path="/quote" />
      <div className="mx-auto max-w-3xl">
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Request a quote", path: "/quote" },
          ])}
        />
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Request a quote" }]} />
        <PageHeader
          eyebrow="Quotes"
          title="Request a quote"
          lede={`Tell us what you need. ${SITE.name} replies by email with a price quote. No payment is taken on this site.`}
        />
        <div className="prose-legal">
          <p>
            Use this form for voluntary support, election-night sponsorship, or any other paid offer
            described on this site. Prices are quoted on request. After you submit, we email a quote
            and handle payment manually by invoice.
          </p>
          <h2>Quote request form</h2>
          <QuoteForm />
          <p>
            Questions that are not quote requests can use the <Link href="/contact">contact form</Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
