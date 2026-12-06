/**
 * Served city pages are the ones that are not redirected.
 * Indexed city pages are the served pages that add a fact the county hub
 * does not already share: a contest for this place, a House district that
 * is not the same for every place in the county, more than one House
 * district, or a note stored for this place. Statewide calendars, the state
 * election office, and a single countywide district are not unique value.
 * Directories stay indexed. Thin zero impression pages stay redirected.
 */
import { houseDistrictNumbers } from "@/data/candidates/load";
import { localFile } from "@/data/local/load";
import impressions from "@/data/places/gsc-city-impressions.json";
import { placeStates, placesForState, type PlaceRecord } from "@/data/places/load";
import { cityHasOwnContests, cityIsThin } from "@/lib/cityThin";
import { placeIsStandalone } from "@/lib/placeNames";
import { isPrunedCity, linkedPlaceHref } from "@/lib/prunedPlaces";

export { placeSearchHref, thinZeroRedirectTarget } from "@/lib/thinRedirect";

const CITY_IMPRESSIONS = new Set<string>(impressions as string[]);

type DistrictIndex = {
  splitCounties: Set<string>;
  multiGeoids: Set<string>;
};

const districtIndexCache = new Map<string, DistrictIndex>();

export function cityHasImpressions(code: string, slug: string): boolean {
  return CITY_IMPRESSIONS.has(`${code.toUpperCase()}/${slug}`);
}

function districtIndex(code: string): DistrictIndex {
  const upper = code.toUpperCase();
  const cached = districtIndexCache.get(upper);
  if (cached) return cached;
  const byCounty = new Map<string, Set<string>>();
  const multiGeoids = new Set<string>();
  for (const place of placesForState(upper)) {
    if (!placeIsStandalone(place) || isPrunedCity(upper, place.slug)) continue;
    const numbers = houseDistrictNumbers(upper, place);
    if (numbers.length > 1) multiGeoids.add(place.geoid);
    const county = place.counties[0] ?? "";
    const key = numbers.join(",");
    const set = byCounty.get(county) ?? new Set<string>();
    set.add(key);
    byCounty.set(county, set);
  }
  const splitCounties = new Set<string>();
  for (const [county, set] of byCounty) {
    if (set.size > 1) splitCounties.add(county);
  }
  const index = { splitCounties, multiGeoids };
  districtIndexCache.set(upper, index);
  return index;
}

/** A citation or note stored for this place, not the statewide office repeated on every page. */
export function cityHasPlaceOffice(code: string, place: PlaceRecord): boolean {
  const meta = localFile(code)?.localPlace?.[place.geoid];
  if (!meta) return false;
  return Boolean(meta.note || meta.empty || (meta.sources && meta.sources.length > 0));
}

/**
 * True when this place's House districts are not one countywide assignment.
 * A county that contains more than one district set, or a place in more than
 * one district, is a lookup the county list does not answer by itself.
 */
export function cityHasDistinctDistrict(code: string, place: PlaceRecord): boolean {
  const index = districtIndex(code);
  if (index.multiGeoids.has(place.geoid)) return true;
  return index.splitCounties.has(place.counties[0] ?? "");
}

/** Election, district, office, or place lookup value that is not copied from the state or the whole county. */
export function cityHasUniqueLocalityValue(code: string, place: PlaceRecord): boolean {
  return (
    cityHasOwnContests(code, place) ||
    cityHasPlaceOffice(code, place) ||
    cityHasDistinctDistrict(code, place)
  );
}

/**
 * The page is built. Pruned places and thin zero impression templates redirect.
 * A visit, a city contest, or a Search Console impression keeps the URL.
 */
export function cityIsServed(code: string, place: PlaceRecord): boolean {
  if (!placeIsStandalone(place)) return false;
  const upper = code.toUpperCase();
  if (isPrunedCity(upper, place.slug)) return false;
  if (!cityIsThin(upper, place)) return true;
  return cityHasImpressions(upper, place.slug);
}

/** True when this place page is served, indexed, and listed in the sitemap. */
export function cityIsIndexable(code: string, place: PlaceRecord): boolean {
  return cityIsServed(code, place) && cityHasUniqueLocalityValue(code, place);
}

/** Directory and related place links skip redirect stubs. Noindex pages stay linked. */
export function livePlaceHref(code: string, place: PlaceRecord): string | null {
  if (placeIsStandalone(place) && !cityIsServed(code, place)) return null;
  return linkedPlaceHref(code, place);
}

export function countIndexableCities(): number {
  let count = 0;
  for (const state of placeStates()) {
    for (const place of placesForState(state.code)) {
      if (cityIsIndexable(state.code, place)) count += 1;
    }
  }
  return count;
}

export function countServedCities(): number {
  let count = 0;
  for (const state of placeStates()) {
    for (const place of placesForState(state.code)) {
      if (cityIsServed(state.code, place)) count += 1;
    }
  }
  return count;
}
