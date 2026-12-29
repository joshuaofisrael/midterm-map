import Link from "next/link";
import { BallotLookup } from "@/components/BallotLookup";
import { Byline } from "@/components/Byline";
import { ContentTrust } from "@/components/ContentTrust";
import { EditorialSection } from "@/components/EditorialSection";
import { CivicImage } from "@/components/CivicImage";
import { ZipPlaceSearchSection } from "@/components/ZipPlaceSearchSection";
import { EmailSignup } from "@/components/EmailSignup";
import { EmbedSnippet } from "@/components/EmbedSnippet";
import { MapTheGeneral } from "@/components/MapTheGeneral";
import { ShareBar } from "@/components/ShareBar";
import { FurtherReading } from "@/components/FurtherReading";
import { JsonLd } from "@/components/JsonLd";
import { OfficialNotice } from "@/components/OfficialNotice";
import { RaceCard } from "@/components/RaceCard";
import { HouseAd } from "@/components/HouseAd";
import { TipJar } from "@/components/TipJar";
import { ELECTION_DATES } from "@/data/electionDates";
import { HOME_FAQS } from "@/data/homeFaqs";
import { homePreview } from "@/data/essays/previews";
import { LEARN_ARTICLES } from "@/data/learn/articles";
import { featuredRaces } from "@/data/races";
import { SITE } from "@/data/site";
import { STARTER_STATES } from "@/data/states";
import { VISUALS } from "@/data/visuals";
import { contentUpdatedLabel, winnersUpdatedLabel } from "@/lib/contentDate";
const RESULTS_UPDATED = winnersUpdatedLabel();
import { faqJsonLd } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: SITE.name,
  description: SITE.description,
  path: "/",
});

const CTAS = [
  {
    href: "/ballot",
    title: "Ballot lookup",
    body: "Enter a ZIP or starter state for a structured sample-ballot sketch, with links to each state’s official election office.",
  },
  {
    href: "/races",
    title: "Race guides",
    body: "Senate, governor, and House pages with sourced candidate names, short bios, and outbound citations.",
  },
  {
    href: "/races/#cycle-2026",
    title: "How 2026 was called",
    body: "Associated Press calls for every 2026 Senate, House and governor race, with vote counts on the state pages that already printed them. Unofficial until each state certifies.",
  },
  {
    href: "/voting-deadlines",
    title: "Voting deadlines",
    body: `Registration, early voting, and mail-ballot dates for ${ELECTION_DATES.length} states, each tied to an official election-office page.`,
  },
  {
    href: "/calendar",
    title: "2027–2028 calendar",
    body: "Dated specials and off-year elections, each tied to a state election office, a statute, or the FEC.",
  },
  {
    href: "/primaries",
    title: "Upcoming primaries",
    body: "Dated 2027 primaries, notable municipal elections, specials, and the early 2028 presidential calendar, each tied to an official source.",
  },
];

export default function HomePage() {
  const featured = featuredRaces();

  return (
    <>
      <HouseAd path="/" />
      <div className="space-y-14">
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
      <Link href="/races/#cycle-2026" className="block rounded-xl border-2 border-navy bg-paper-card p-4 text-center font-serif text-xl font-semibold text-navy underline">
        2026 calls, with the vote counts already on the state pages. Counts stay unofficial until states certify (results data last updated {RESULTS_UPDATED}).
      </Link>
      <section className="overflow-hidden rounded-2xl border border-navy-deep bg-navy-deep text-white shadow-card">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="order-2 px-5 py-8 sm:px-8 sm:py-10 lg:order-1 lg:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-soft">
              {SITE.electionDayLong}
            </p>
            <h1 className="mt-3 max-w-xl font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              One calm map for ballots, races, and voting rules.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-white/85">
              {SITE.name} is a neutral voter information utility for the 2026 U.S.
              midterms. It is not a government site, not a campaign, and does not
              accept political contributions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {CTAS.map((cta) => (
                <Link
                  key={cta.href}
                  href={cta.href}
                  className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-navy-soft"
                >
                  {cta.title}
                </Link>
              ))}
            </div>
          </div>
          <CivicImage asset={VISUALS.pollingPlace} priority className="order-1 lg:order-2" />
        </div>
      </section>
      <Byline className="mt-0" />
      <ContentTrust updated={contentUpdatedLabel("/")} pagePath="/" />
      <EditorialSection essay={homePreview()} />
      <OfficialNotice />
      <ShareBar path="/" title={SITE.name} />
      <MapTheGeneral variant="hubs" />

      <section>
        <h2 className="font-serif text-2xl font-semibold">Find a starter sample ballot</h2>
        <p className="mt-2 max-w-2xl text-ink-muted">
          ZIP matching runs in your browser. A five-digit ZIP on this form is kept
          in this tab’s session storage until the tab closes, and narrows U.S.
          House districts and local contests. It is not added to the page address
          and it is not sent to a third party.
          The Census place search below does not store the ZIP. We do not collect
          Social Security numbers, voter registration numbers, or ballot images.
        </p>
        <div className="mt-4">
          <BallotLookup />
        </div>
      </section>

      <ZipPlaceSearchSection />

      <section>
        <h2 className="font-serif text-2xl font-semibold">Where to start</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {CTAS.map((cta) => (
            <article key={cta.href} className="rounded-xl border border-line border-t-4 border-t-navy bg-paper-card p-5 shadow-card">
              <h3 className="font-serif text-xl font-semibold">
                <Link className="hover:text-navy" href={cta.href}>
                  {cta.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">{cta.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="font-serif text-2xl font-semibold">Featured race guides</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Battleground Senate and governor pages with sourced names, bios, and citations.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((race) => (
            <RaceCard key={race.slug} race={race} />
          ))}
        </div>
        <p className="mt-4 text-sm">
          <Link className="font-medium text-navy hover:underline" href="/races">
            All race guides
          </Link>
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold">State hubs</h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          All 50 states and the District of Columbia. Each card links to that state’s election office and November 3, 2026 ballot facts.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STARTER_STATES.map((state) => (
            <li key={state.code} className="rounded-xl border border-line border-t-4 border-t-navy bg-paper-card p-4 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-wide text-navy">{state.code}</p>
              <Link className="mt-1 block font-serif text-lg font-semibold hover:text-navy" href={`/states/${state.code}`}>
                {state.name}
              </Link>
              <p className="mt-1 text-sm text-ink-muted">{state.summary}</p>
              <div className="mt-3 flex gap-3 text-sm">
                <Link className="text-navy hover:underline" href={`/ballot/${state.code}`}>
                  Sample ballot
                </Link>
                <Link className="text-navy hover:underline" href={`/states/${state.code}`}>
                  Hub
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm">
          <Link className="font-medium text-navy hover:underline" href="/cities">
            Census places
          </Link>
          <span className="text-ink-muted">
            {" "}
            — incorporated places and census-designated places from the U.S. Census Bureau 2026
            Gazetteer Files, with a page for each place.
          </span>
        </p>
      </section>

      <section className="grid items-center gap-0 overflow-hidden rounded-2xl border border-line bg-paper-card shadow-card md:grid-cols-2">
        <CivicImage asset={VISUALS.pollingSign} />
        <div className="p-5 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold">A polling place, not a campaign</h2>
          <p className="mt-3 text-sm leading-6 text-ink-muted">
            Photographs on this site are generic scenes of voting places and civic buildings.
            They are not pictures of a particular precinct, a rally, or a result. Your polling
            place is assigned by your state or county election office.
          </p>
          <p className="mt-4 text-sm">
            <Link className="font-medium text-navy hover:underline" href="/ballot">
              Find a sample-ballot sketch
            </Link>
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold">How the count works</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">
          Original explainers on majorities, mail ballots, recounts, and certification.
          They describe the rules. They do not call a race.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {LEARN_ARTICLES.slice(0, 6).map((article) => (
            <li key={article.slug}>
              <Link className="font-medium text-navy hover:underline" href={`/learn/${article.slug}`}>
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          <Link className="font-medium text-navy hover:underline" href="/learn">
            All {LEARN_ARTICLES.length} explainers
          </Link>
        </p>
      </section>

      <section id="faq" className="rounded-xl border border-line bg-paper-card p-5 shadow-card">
        <h2 className="font-serif text-2xl font-semibold">Questions people ask</h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Short answers for first-time visitors. Registration and voting rules are
          published by state and county election offices and by Vote.gov.
        </p>
        <dl className="mt-5 space-y-5">
          {HOME_FAQS.map((faq) => (
            <div key={faq.question}>
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-6 text-ink-muted">{faq.answer}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm">
          <Link className="font-medium text-navy hover:underline" href="/voting-deadlines">
            Key 2026 dates for {ELECTION_DATES.length} states
          </Link>
          {" · "}
          <Link className="font-medium text-navy hover:underline" href="/calendar">
            2027 and 2028 election calendar
          </Link>
          {" · "}
          <Link className="font-medium text-navy hover:underline" href="/primaries">
            Upcoming primaries
          </Link>
          {" · "}
          <Link className="font-medium text-navy hover:underline" href="/ballot">
            Ballot lookup
          </Link>
          {" · "}
          <a className="font-medium text-navy hover:underline" href={SITE.voteGovUrl} rel="noopener noreferrer">
            Vote.gov
          </a>
        </p>
      </section>

      <EmailSignup />
      <EmbedSnippet />
      <FurtherReading />
      <TipJar />
      </div>
    </>
  );
}
