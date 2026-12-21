/**
 * City-page index rule, December 2026.
 *
 * Zero-click thin templates stay redirected or noindex, and stay out of the sitemap.
 * A standalone place page stays indexed only when it has its own local contest
 * or official place note, or when Search Console recorded at least one click
 * for that URL. State hubs and county hubs stay indexed separately.
 */
import clicks from "@/data/places/gsc-city-clicks.json";
import impressions from "@/data/places/gsc-city-impressions.json";
import { localFile } from "@/data/local/load";
import { placeStates, placesForState, type PlaceRecord } from "@/data/places/load";
import { cityHasOwnContests, cityIsThin } from "@/lib/cityThin";
import { placeIsStandalone } from "@/lib/placeNames";
import { isPrunedCity, linkedPlaceHref } from "@/lib/prunedPlaces";
import { isThinZeroSlug } from "@/lib/thinRedirect";

export { placeSearchHref, thinZeroRedirectTarget } from "@/lib/thinRedirect";

const CITY_IMPRESSIONS = new Set<string>(impressions as string[]);
const CITY_CLICKS = new Set<string>(clicks as string[]);

export function cityHasImpressions(code: string, slug: string): boolean {
  return CITY_IMPRESSIONS.has(`${code.toUpperCase()}/${slug}`);
}

export function cityHasClicks(code: string, slug: string): boolean {
  return CITY_CLICKS.has(`${code.toUpperCase()}/${slug}`);
}

/** Official place-level note stored for this GEOID, not a shared county template. */
export function cityHasOfficialPlaceNote(code: string, place: PlaceRecord): boolean {
  const meta = localFile(code)?.localPlace?.[place.geoid];
  return Boolean(meta?.empty || meta?.note);
}

/**
 * Pages that still render. Thin zero-impression templates keep redirecting
 * to the state cities index. Other thin pages stay online with noindex.
 */
export function cityIsServed(code: string, place: PlaceRecord): boolean {
  if (!placeIsStandalone(place)) return false;
  const upper = code.toUpperCase();
  if (isPrunedCity(upper, place.slug)) return false;
  if (isThinZeroSlug(upper, place.slug)) return false;
  return true;
}

/** True when this standalone place page is indexed and listed in the sitemap. */
export function cityIsIndexable(code: string, place: PlaceRecord): boolean {
  if (!cityIsServed(code, place)) return false;
  const upper = code.toUpperCase();
  if (cityHasOwnContests(upper, place)) return true;
  if (cityHasOfficialPlaceNote(upper, place)) return true;
  if (cityHasClicks(upper, place.slug)) return true;
  return false;
}

/** Index and related-place links skip redirect stubs. Noindex pages can still be linked. */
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

export { cityIsThin };
