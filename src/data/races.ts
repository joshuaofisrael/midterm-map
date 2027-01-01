import type { RaceGuide, StateCode } from "./types";
import { LEGAL_HOLD_FORECASTER_RATINGS, stripCopiedRatingsProse } from "./legalHold";
import { EXPANSION_GOVERNOR_RACES, EXPANSION_SENATE_RACES } from "./races/expansion";
import { GOVERNOR_RACES } from "./races/governors";
import { HOUSE_RACES } from "./races/house";
import { SENATE_RACES } from "./races/senate";
import raceLinks from "./ballotpedia/race-links.json";

const linksBySlug = raceLinks as Record<string, Record<string, string>>;

function withBallotpedia(race: RaceGuide): RaceGuide {
  const links = linksBySlug[race.slug];
  if (!links) return race;
  return {
    ...race,
    candidates: race.candidates.map((candidate) => {
      const href = links[candidate.name];
      return href ? { ...candidate, ballotpedia: href } : candidate;
    }),
  };
}

/** Strip forecaster rating chips and rating prose while the rights hold is on. Source arrays stay in race modules. */
function withLegalHolds(race: RaceGuide): RaceGuide {
  if (!LEGAL_HOLD_FORECASTER_RATINGS) return race;
  return {
    ...race,
    ratings: [],
    overview: stripCopiedRatingsProse(race.overview),
    whyItMatters: stripCopiedRatingsProse(race.whyItMatters),
    howToRead: stripCopiedRatingsProse(race.howToRead),
    incumbentNote: race.incumbentNote ? stripCopiedRatingsProse(race.incumbentNote) : race.incumbentNote,
    faqs: race.faqs.map((faq) => ({
      ...faq,
      question: stripCopiedRatingsProse(faq.question),
      answer: stripCopiedRatingsProse(faq.answer),
    })),
  };
}

export const RACES: RaceGuide[] = [
  ...SENATE_RACES,
  ...EXPANSION_SENATE_RACES,
  ...GOVERNOR_RACES,
  ...EXPANSION_GOVERNOR_RACES,
  ...HOUSE_RACES,
]
  .map(withBallotpedia)
  .map(withLegalHolds);

export function getRace(slug: string): RaceGuide | undefined {
  return RACES.find((race) => race.slug === slug);
}

export function racesForState(code: StateCode): RaceGuide[] {
  return RACES.filter((race) => race.state === code);
}

export function featuredRaces(): RaceGuide[] {
  return RACES.filter((race) => race.featured);
}

export function racesByChamber(chamber: RaceGuide["chamber"]): RaceGuide[] {
  return RACES.filter((race) => race.chamber === chamber);
}

export function racesWithRatings(): RaceGuide[] {
  return RACES.filter((race) => race.ratings.length > 0);
}
