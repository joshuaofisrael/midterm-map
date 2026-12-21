import { notFound } from "next/navigation";
import Link from "next/link";
import { cityIsIndexable, cityIsServed } from "@/lib/cityIndexable";
import { countyHrefByName } from "@/lib/prunedPlaces";
import { InfoNote } from "@/components/InfoNote";
import { CityCandidates } from "@/components/CityCandidates";
import { CityLocal } from "@/components/CityLocal";
import { CityRelated } from "@/components/CityRelated";
import { CityVoting } from "@/components/CityVoting";
import { JsonLd } from "@/components/JsonLd";
import { JurisdictionLinks } from "@/components/JurisdictionLinks";
import { electionOfficeFor } from "@/data/electionOffices";
import { reportErrorHref, SITE } from "@/data/site";
import { placeBySlug, placeState, placeStates, placeTitleKind, placesForState } from "@/data/places/load";
import { contentUpdatedLabel } from "@/lib/contentDate";
import { citySeoDescription, citySeoTitle, cityStructuredData } from "@/lib/citySeo";
import { pageMetadata } from "@/lib/metadata";
import {
  misspellingsFor,
  placeDisplayName,
  placeIsStandalone,
  readableAliases,
} from "@/lib/placeNames";
import { formatPopulation, joinFacts } from "@/lib/placeText";
import { cityIntro } from "@/lib/placeIntro";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { state: string; city: string }[] = [];
  for (const state of placeStates()) {
    for (const place of placesForState(state.code)) {
      if (!cityIsServed(state.code, place)) continue;
      params.push({ state: state.code, city: place.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state: code, city } = await params;
  const state = placeState(code);
  const place = state ? placeBySlug(state.code, city) : undefined;
  if (!state || !place || !placeIsStandalone(place) || !cityIsServed(state.code, place)) return {};
  const kind = placeTitleKind(state.code, place);
  return pageMetadata({
    title: citySeoTitle(state.code, place, kind),
    description: citySeoDescription(state.code, state.name, place),
    path: `/cities/${state.code}/${place.slug}`,
    index: cityIsIndexable(state.code, place),
  });
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state: code, city } = await params;
  const state = placeState(code);
  if (!state || code !== state.code) notFound();
  const place = placeBySlug(state.code, city);
  if (!place || !placeIsStandalone(place) || !cityIsServed(state.code, place)) notFound();
  const office = electionOfficeFor(state.code);
  const kind = placeTitleKind(state.code, place);
  const path = `/cities/${state.code}/${place.slug}`;
  const title = citySeoTitle(state.code, place, kind);
  const display = placeDisplayName(place.name);
  const primaryCounty = place.counties[0];
  const aliases = readableAliases(place.name).filter((name) => {
    const key = name.toLowerCase();
    return key !== display.toLowerCase() && key !== place.name.toLowerCase();
  });
  const misspellings = misspellingsFor(place.name);
  const primaryCountyHref = primaryCounty ? countyHrefByName(state.code, primaryCounty) : null;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Census places", path: "/cities" },
    { name: state.name, path: `/cities/${state.code}` },
    ...(primaryCounty && primaryCountyHref ? [{ name: primaryCounty, path: primaryCountyHref }] : []),
    { name: place.name, path },
  ];

  return (
    <div>
      <JsonLd
        data={cityStructuredData({
          stateCode: state.code,
          stateName: state.name,
          place,
          path,
          crumbs,
        })}
      />
      <nav aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {" / "}
        <Link href="/cities">Census places</Link>
        {" / "}
        <Link href={`/cities/${state.code}`}>{state.name}</Link>
        {primaryCounty ? (
          <>
            {" / "}
            {primaryCountyHref ? (
              <Link href={primaryCountyHref}>{primaryCounty}</Link>
            ) : (
              <span>{primaryCounty}</span>
            )}
          </>
        ) : null}
        {" / "}
        <span>{place.name}</span>
      </nav>
      <h1>{title}</h1>
      <p data-intro="city">{cityIntro(state.code, state.name, place).join(" ")}</p>
      <p className="note">
        Last updated: {contentUpdatedLabel(path)}. Unofficial information. {SITE.notAffiliated} Confirm
        with your{" "}
        <a href={office.office.href} rel="noopener noreferrer">
          official election office ({office.office.label})
        </a>
        . By the <a href="/about/#editorial">{SITE.name} Editorial Team</a>.{" "}
        <Link href={reportErrorHref(path)}>Report an error</Link>. Census sources are on the{" "}
        <a href="/sources/#gazetteer">sources page</a>.
      </p>
      <section>
        <h2>Local election context</h2>
        <p>
          {display} is a Census place in {state.name}
          {place.counties.length ? `, in ${place.counties.join(" and ")}` : ""}.
          The November 3, 2026 general election has been held. This page keeps the place facts,
          the House district names stored for this GEOID, and links to the official election office.
          It is not a precinct list and not a certified result.
        </p>
        <p>
          <Link href={`/cities/${state.code}`}>{state.name} cities index</Link>
          {" · "}
          <Link href={`/representatives/${state.code}`}>{state.name} representatives</Link>
          {" · "}
          <Link href={`/ballot/${state.code}`}>{state.name} ballot record</Link>
          {" · "}
          <Link href="/calendar">2027-2028 election calendar</Link>
        </p>
      </section>
      <InfoNote city />
      <CityCandidates code={state.code} place={place} />
      <CityLocal code={state.code} place={place} />

      {aliases.length > 0 || misspellings.length > 0 ? (
        <section>
          <h2>Other names this page matches</h2>
          <p>
            The Census Bureau name is {place.name}. Search on this site also matches{" "}
            {aliases.slice(0, 8).join(", ")}.
            {misspellings.length > 0 ? ` Common misspellings matched: ${misspellings.join(", ")}.` : ""}{" "}
            <a href="/sources/#names">How spellings are made</a>
          </p>
        </section>
      ) : null}

      <section>
        <h2>Census facts</h2>
        <dl>
          <dt>Place name</dt>
          <dd>{place.name}</dd>
          <dt>State</dt>
          <dd>
            <Link href={`/cities/${state.code}`}>{state.name}</Link>
          </dd>
          <dt>Census GEOID</dt>
          <dd>{place.geoid}</dd>
          <dt>{place.counties.length > 1 ? "Counties" : "County"}</dt>
          <dd>
            {place.counties.length > 0 ? (
              <ul>
                {place.counties.map((county) => {
                  const href = countyHrefByName(state.code, county);
                  return (
                    <li key={county}>
                      {href ? <Link href={href}>{county}</Link> : <span>{county}</span>}
                    </li>
                  );
                })}
              </ul>
            ) : (
              "No county on the place file."
            )}{" "}
            <a href="/sources/#counties">County source</a>
          </dd>
          <dt>2020 Census population</dt>
          <dd>
            {place.pop == null ? `No population for GEOID ${place.geoid}.` : formatPopulation(place.pop)}{" "}
            <a href="/sources/#population">Population source</a>
          </dd>
          <dt>119th Congress district names</dt>
          <dd>
            {place.districts && place.districts.length > 0 ? (
              <ul>
                {place.districts.map((district) => (
                  <li key={district}>{district}</li>
                ))}
              </ul>
            ) : (
              <p>No 119th district row for place code {place.geoid}.</p>
            )}
            <a href="/sources/#districts">What these district names mean</a>
          </dd>
        </dl>
      </section>

      <CityVoting code={state.code} stateName={state.name} />
      <CityRelated code={state.code} stateName={state.name} place={place} />

      <JurisdictionLinks code={state.code} name={state.name} />
      <p className="muted">
        {joinFacts(place.counties)}
        {place.counties.length > 0 ? ". " : ""}
        <Link href={`/cities/${state.code}#place-search`}>Search places in {state.name}</Link>
      </p>
    </div>
  );
}
