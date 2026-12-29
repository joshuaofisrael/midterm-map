import { notFound } from "next/navigation";
import { PrimaryElectionView } from "@/components/PrimaryElectionView";
import { getPrimary, primaryPath, publishedPrimaries } from "@/data/primaries";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  const published = publishedPrimaries();
  // Next.js static export rejects an empty generateStaticParams list.
  // This placeholder is not a primary URL and the page calls notFound().
  if (published.length === 0) return [{ slug: "held" }];
  return published.map((primary) => ({ slug: primary.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const primary = getPrimary(slug);
  if (!primary || !publishedPrimaries().some((item) => item.slug === slug)) return {};
  return pageMetadata({
    title: primary.shortTitle,
    description: primary.description,
    path: primaryPath(primary.slug),
  });
}

export default async function PrimaryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const primary = getPrimary(slug);
  if (!primary) notFound();
  const published = publishedPrimaries().some((item) => item.slug === slug);
  if (!published) notFound();
  return <PrimaryElectionView primary={primary} />;
}
