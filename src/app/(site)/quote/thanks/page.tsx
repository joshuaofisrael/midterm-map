import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Quote request sent",
  description: `Thank you for your quote request. ${SITE.name} will reply by email with a price quote.`,
  path: "/quote/thanks",
});

export default function QuoteThanksPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Request a quote", path: "/quote" },
          { name: "Quote request sent", path: "/quote/thanks" },
        ])}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/quote", label: "Request a quote" },
          { label: "Quote request sent" },
        ]}
      />
      <PageHeader eyebrow="Quotes" title="Thank you" lede="Your quote request was sent." />
      <div className="prose-legal">
        <p className="rounded-xl border border-line border-t-4 border-t-navy bg-paper-card p-5 shadow-card">
          Thank you. Your quote request was delivered to the {SITE.name} team by email. We will reply
          by email with a price quote. No payment was taken on this site. If you need to add anything,
          use the <Link href="/quote">quote form</Link> again.
        </p>
        <p>
          <Link href="/">Back to the map</Link>
        </p>
      </div>
    </div>
  );
}
