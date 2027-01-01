import data from "./winners2026.json";
import meta from "./winners2026-meta.json";
import { LEGAL_HOLD_AP_RESULTS } from "./legalHold";

export type WinnerCandidate = { name: string; party: string; votes: number; pct: number; winner: boolean };
export type RaceStatus = "called" | "uncalled" | "runoff";
export type CallMethod = "official" | "projected" | "attributed" | null;
export type SourceMode = "automated" | "manual";
export type WinnerRace = {
  slug: string; office: "Senate" | "House" | "Governor"; state: string; stateName: string; label: string;
  status: RaceStatus; apStatus: string | null; special: boolean; flipped: boolean; eevp: number | null;
  lastUpdated: string; calledAt: string | null; totalVotes: number;
  official: { label: string; href: string }; candidates: WinnerCandidate[];
  sourceMode?: SourceMode;
  callMethod?: CallMethod;
  callReason?: string | null;
  attributedOutlet?: string | null;
};

type WinnersMeta = {
  fetchedAt: string;
  pipeline?: string;
  openElectionsNote?: string;
  projectionRule?: string;
  automatedStates?: string[];
  manualStates?: string[];
};

const winnersMeta = meta as WinnersMeta;

/** When official SOS ingest / attribution last stamped winners2026. */
export const WINNERS_FETCHED_AT: string = winnersMeta.fetchedAt;

/** Pipeline id after Guardian/AP ingest was replaced. */
export const WINNERS_PIPELINE: string = winnersMeta.pipeline || "official-state-results";

export const OPEN_ELECTIONS_NOTE: string =
  winnersMeta.openElectionsNote ||
  "OpenElections publishes open-licensed historical precinct returns for past cycles.";

export const PROJECTION_RULE: string =
  winnersMeta.projectionRule ||
  "Projected only when all precincts are reported or the margin exceeds the outstanding vote; otherwise too early to call.";

/** True while third-party copied calls/vote tables must not be rendered (legacy hold). */
export const AP_RESULTS_HELD = LEGAL_HOLD_AP_RESULTS;

const ORDER = { Senate: 0, Governor: 1, House: 2 } as const;
/** Every 2026 Senate, governor and House general contest (official SOS / manual pipeline). */
export const RACES_2026: WinnerRace[] = (data as WinnerRace[]).slice().sort(
  (a, b) => a.stateName.localeCompare(b.stateName) || ORDER[a.office] - ORDER[b.office] ||
    a.slug.localeCompare(b.slug, "en", { numeric: true }),
);
/** Races with an official or projected (site rule) or attributed winner. */
export const WINNERS_2026: WinnerRace[] = RACES_2026.filter((w) => w.status === "called");
/** Races without a winner under site rules, including runoffs. */
export const UNCALLED_2026: WinnerRace[] = RACES_2026.filter((w) => w.status !== "called");

export const getRace = (slug: string) => RACES_2026.find((w) => w.slug === slug);
export const getWinner = (slug: string) => WINNERS_2026.find((w) => w.slug === slug);
export const winnerOf = (w: WinnerRace) => w.candidates.find((c) => c.winner);
export const winnersForState = (code: string) => WINNERS_2026.filter((w) => w.state === code.toUpperCase());
export const racesForState = (code: string) => RACES_2026.filter((w) => w.state === code.toUpperCase());
export function nextWinner(slug: string) {
  const i = RACES_2026.findIndex((w) => w.slug === slug);
  return i < 0 ? undefined : RACES_2026[(i + 1) % RACES_2026.length];
}
export const winnerTitle = (w: WinnerRace) => `Who won the ${w.label} election 2026?`;

export function statusLine(w: WinnerRace) {
  if (w.status === "runoff") return "Heads to a runoff";
  if (w.callMethod === "projected") return "Projected winner (Map the Midterms rule)";
  if (w.callMethod === "attributed" && w.attributedOutlet) {
    return `Called by ${w.attributedOutlet} (restated fact)`;
  }
  if (w.status === "called" || w.callMethod === "official") return "Winner (official state results)";
  return w.apStatus || "Too early to call";
}

export function sourceAttribution(w: WinnerRace) {
  const label = w.official?.label?.startsWith("Source:")
    ? w.official.label
    : `Source: ${w.stateName} Secretary of State official results`;
  return { label, href: w.official.href, fetchedAt: w.lastUpdated };
}

export function winnerDescription(w: WinnerRace) {
  const win = winnerOf(w);
  if (!win) {
    const d = w.status === "runoff"
      ? `The 2026 ${w.label} race heads to a runoff per official state returns. Vote counts and the official results link.`
      : `Too early to call the 2026 ${w.label} race under site rules. Unofficial vote counts and the official results link.`;
    return d.length <= 160 ? d : d.slice(0, 157) + "...";
  }
  if (w.callMethod === "projected") {
    const d = `${win.name} (${win.party}) is the projected winner of the 2026 ${w.label} race under Map the Midterms rules (${win.pct}%).`;
    return d.length <= 160 ? d : d.slice(0, 157) + "...";
  }
  const d = `${win.name} (${win.party}) won the 2026 ${w.label} election with ${win.pct}% per official state results. Every candidate's votes and share.`;
  return d.length <= 160 ? d : `${win.name} won the 2026 ${w.label} election per official state results.`.slice(0, 160);
}

export const etDate = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "long", timeStyle: "short" }) + " ET";
