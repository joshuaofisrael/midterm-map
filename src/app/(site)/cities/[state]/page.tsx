import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HouseAd } from "@/components/HouseAd";
import { ContentTrust } from "@/components/ContentTrust";
import { JsonLd } from "@/components/JsonLd";
import { JurisdictionLinks } from "@/components/JurisdictionLinks";
import { OfficialNotice } from "@/components/OfficialNotice";
import { PageHeader } from "@/components/PageHeader";
import { SourceLines } from "@/components/SourceLines";
import { PlaceIndex } from "@/components/PlaceIndex";
import { PlaceNameSearch } from "@/components/PlaceNameSearch";
import { ZipPlaceSearchSection } from "@/components/ZipPlaceSearchSection";
import {
  countyCitation,
  countyNameCitation,
  gazetteerCitation,
  GAZETTEER_FILE,
  GAZETTEER_FILE_DATE,
  populationCitation,
} from "@/data/censusSources";
import { electionOfficeFor } from "@/data/electionOffices";
import { countiesForState, placeState, placeStates, placesForState } from "@/data/places/load";
import { contentUpdatedLabel } from "@/lib/contentDate";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";
import { placeIndexLetter } from "@/lib/placeNames";
import { countyHrefBySlug } from "@/lib/prunedPlaces";

export const dynamicParams = false;

export function generateStaticParams() {
  return placeStates().map((state) => ({ state: state.code }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }) {
  const { state: code } = await params;
  const state = placeState(code);
  if (!state) return {};
  return pageMetadata({
    title: `${state.name} cities and towns: election lookup`,
    description: `Census places in ${state.name} by county, with 2026 results links, representative lookup, and the official election office.`,
    path: `/cities/${state.code}`,
  });
}

export default async function StateCitiesPage({ params }: { params: Promise<{ state: string }> }) {
  const { state: code } = await params;
  const state = placeState(code);
  if (!state || code !== state.code) notFound();
  const office = electionOfficeFor(state.code);
  const places = [...placesForState(state.code)].sort((a, b) => {
    const byName = a.name.localeCompare(b.name, "en");
    return byName === 0 ? a.geoid.localeCompare(b.geoid) : byName;
  });
  const counties = countiesForState(state.code);
  const path = `/cities/${state.code}`;
  const countyLetters = new Map<string, typeof counties>();
  for (const county of counties) {
    const letter = placeIndexLetter(county.name);
    const list = countyLetters.get(letter);
    if (list) list.push(county);
    else countyLetters.set(letter, [county]);
  }

  return (
    <>
      <HouseAd path={path} />
      <div className="space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Census places", path: "/cities" },
          { name: state.name, path },
        ])}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/cities", label: "Census places" },
          { label: state.name },
        ]}
      />
      <PageHeader
        eyebrow={state.name}
        title={`${state.name} cities, counties, and election lookup`}
        lede={`${state.count.toLocaleString("en-US")} Census places in ${counties.length.toLocaleString("en-US")} counties or equivalent areas, from the U.S. Census Bureau 2026 Gazetteer national places file (${GAZETTEER_FILE}, file date ${GAZETTEER_FILE_DATE}).`}
      />
      <ContentTrust
        updated={contentUpdatedLabel(path)}
        pagePath={path}
        officeHref={office.office.href}
        officeLabel={office.office.label}
      />
      <OfficialNotice compact />
      <p className="max-w-3xl text-sm leading-6">
        The November 3, 2026 election has been held. Use this index to open a county or a city page that is still published,
        then confirm districts and voting rules with the official election office. Next dates are on the{" "}
        <a className="font-medium text-navy hover:underline" href="/calendar">2027-2028 calendar</a>.
        {" "}
        <a className="font-medium text-navy hover:underline" href={`/representatives/${state.code}`}>{state.name} representatives</a>
        {" · "}
        <a className="font-medium text-navy hover:underline" href={`/ballot/${state.code}`}>{state.name} ballot record</a>
      </p>
      <JurisdictionLinks code={state.code} name={state.name} />

      <section className="max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold">Search places in {state.name}</h2>
        <PlaceNameSearch stateCode={state.code} scopeName={state.name} />
      </section>

      <ZipPlaceSearchSection scopeName={state.name} />

      <section>
        <h2 className="font-serif text-2xl font-semibold">Counties and equivalent areas</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-muted">
          County names are from the 2026 Geographic Reference File and the 2026 Gazetteer counties
          file. A place in more than one county is listed under each county.
        </p>
        <SourceLines sources={[countyCitation, countyNameCitation]} />
        <nav aria-label="Counties A to Z" className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("").map((letter) =>
            countyLetters.has(letter) ? (
              <a key={letter} className="font-medium text-navy hover:underline" href={`#county-${letter}`}>
                {letter}
              </a>
            ) : (
              <span key={letter} className="text-ink-muted">
                {letter}
              </span>
            ),
          )}
        </nav>
        {[...countyLetters.entries()].map(([letter, rows]) => (
          <div key={letter} id={`county-${letter}`} className="mt-4">
            <h3 className="font-semibold">{letter}</h3>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {rows.map((county) => {
                const href = countyHrefBySlug(state.code, county.slug);
                return (
                  <li key={county.slug}>
                    {href ? (
                      <a className="font-medium text-navy hover:underline" href={href}>
                        {county.name}
                      </a>
                    ) : (
                      <span className="font-medium">{county.name}</span>
                    )}
                    <span className="text-ink-muted">
                      {" "}
                      · {county.places.length.toLocaleString("en-US")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <PlaceIndex stateCode={state.code} places={places} heading="Places A to Z" />
      <SourceLines sources={[gazetteerCitation, populationCitation]} />
      </div>
    </>
  );
}
