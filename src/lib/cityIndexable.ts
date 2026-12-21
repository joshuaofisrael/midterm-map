/**
 * City-page index rule matching the live December 2026 sitemap.
 *
 * Only the live allowlist of city pages is generated, indexed, and listed.
 * Other city URLs are not emitted as HTML. The 404 page looks them up in
 * /__mtm-city-redirects.json and sends the visitor to the canonical place
 * or the state cities index.
 */
import liveCities from "@/data/places/live-index-cities.json";
import liveCounties from "@/data/places/live-index-counties.json";
import impressions from "@/data/places/gsc-city-impressions.json";
import { placeStates, placesForState, type PlaceRecord } from "@/data/places/load";
import { cityIsThin } from "@/lib/cityThin";
import { placeIsStandalone } from "@/lib/placeNames";
import { isPrunedCity, linkedPlaceHref } from "@/lib/prunedPlaces";

export { placeSearchHref, thinZeroRedirectTarget } from "@/lib/thinRedirect";

const CITY_IMPRESSIONS = new Set<string>(impressions as string[]);
const LIVE_CITIES = new Set<string>(liveCities as string[]);
const LIVE_COUNTIES = new Set<string>(liveCounties as string[]);

export function cityHasImpressions(code: string, slug: string): boolean {
  return CITY_IMPRESSIONS.has(`${code.toUpperCase()}/${slug}`);
}

export function countyIsIndexable(code: string, slug: string): boolean {
  return LIVE_COUNTIES.has(`${code.toUpperCase()}/${slug}`);
}

/** Only allowlisted city pages are built. */
export function cityIsServed(code: string, place: PlaceRecord): boolean {
  return cityIsIndexable(code, place);
}

/** True when this standalone place page is indexed and listed in the sitemap. */
export function cityIsIndexable(code: string, place: PlaceRecord): boolean {
  if (!placeIsStandalone(place)) return false;
  const upper = code.toUpperCase();
  if (isPrunedCity(upper, place.slug)) return false;
  return LIVE_CITIES.has(`${upper}/${place.slug}`);
}

export function livePlaceHref(code: string, place: PlaceRecord): string | null {
  if (placeIsStandalone(place) && !cityIsIndexable(code, place)) return null;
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
  return countIndexableCities();
}

export { cityIsThin };
