/**
 * Reattribute winners2026.json to official SOS sources and call methods.
 *
 * Keeps existing vote/winner facts (public records) but replaces AP/Guardian
 * presentation fields. Optionally overlays races from
 * public/live/official-results.json or src/data/official-manual/.
 *
 *   node scripts/official/build-winners-from-official.mjs
 *   node scripts/official/build-winners-from-official.mjs --overlay
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { callLabel } from "./call-rules.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const catalog = JSON.parse(
  readFileSync(path.join(root, "src/data/official-results-catalog.json"), "utf8"),
);
const winnersPath = path.join(root, "src/data/winners2026.json");
const metaPath = path.join(root, "src/data/winners2026-meta.json");
const overlayPath = path.join(root, "public/live/official-results.json");
const useOverlay = process.argv.includes("--overlay");

const byCode = new Map(catalog.states.map((s) => [s.code, s]));

function loadOverlayBySlug() {
  if (!useOverlay || !existsSync(overlayPath)) return new Map();
  const data = JSON.parse(readFileSync(overlayPath, "utf8"));
  const map = new Map();
  for (const state of data.states || []) {
    for (const race of state.races || []) {
      if (race.winnerSlug) map.set(race.winnerSlug, { state, race });
    }
  }
  return map;
}

function sourceFor(stateCode) {
  const s = byCode.get(stateCode);
  if (!s) {
    return {
      label: "Official state election results",
      href: "https://www.vote.gov/",
      sourceDisplay: "Source: state election office official results",
      access: "manual",
    };
  }
  return s;
}

function migrateRace(race, overlay) {
  const src = sourceFor(race.state);
  const overlayRace = overlay.get(race.slug)?.race;
  let status = race.status;
  let candidates = race.candidates;
  let totalVotes = race.totalVotes;
  let eevp = race.eevp;
  let lastUpdated = race.lastUpdated;
  let calledAt = race.calledAt;
  let callMethod = race.callMethod || null;
  let attributedOutlet = race.attributedOutlet || null;
  let callReason = race.callReason || null;

  if (overlayRace) {
    if (Array.isArray(overlayRace.candidates) && overlayRace.candidates.length) {
      candidates = overlayRace.candidates.map((c) => ({
        name: c.name,
        party: c.partyLabel || c.party || "",
        votes: Number(c.votes) || 0,
        pct: c.percentText != null ? Number(c.percentText) : Number(c.pct) || 0,
        winner: Boolean(c.winner),
      }));
      totalVotes = candidates.reduce((n, c) => n + c.votes, 0);
    }
    if (overlayRace.callMethod) callMethod = overlayRace.callMethod;
    if (overlayRace.callReason) callReason = overlayRace.callReason;
    if (overlayRace.source?.fetchedAt) lastUpdated = overlayRace.source.fetchedAt;
    if (callMethod === "official" || callMethod === "projected") {
      status = "called";
      if (!calledAt) calledAt = lastUpdated;
    } else if (status !== "runoff") {
      status = "uncalled";
      calledAt = null;
    }
  } else if (status === "called") {
    // Existing published winners: treat as official SOS/canvass facts, not AP.
    callMethod = "official";
    callReason =
      src.access === "automated"
        ? "Restated from official state results (automated adapter path available)."
        : "Restated from official state results via manual entry / canvass (no automated feed enabled).";
  } else if (status === "runoff") {
    callMethod = null;
    callReason = "Official returns show no majority; contest advances to a runoff.";
  } else {
    callMethod = null;
    callReason = "Too early to call under site rules, or results not yet entered from the official source.";
  }

  const apStatus = callLabel({ callMethod, attributedOutlet, status });

  return {
    ...race,
    status,
    apStatus,
    candidates,
    totalVotes,
    eevp,
    lastUpdated,
    calledAt,
    sourceMode: src.access,
    callMethod,
    callReason,
    attributedOutlet,
    official: {
      label: src.sourceDisplay || src.resultsLabel,
      href: src.resultsUrl || race.official?.href,
    },
  };
}

const overlay = loadOverlayBySlug();
const races = JSON.parse(readFileSync(winnersPath, "utf8"));
const next = races.map((r) => migrateRace(r, overlay));
writeFileSync(winnersPath, JSON.stringify(next, null, 2) + "\n");

const now = new Date().toISOString();
const meta = {
  fetchedAt: now,
  pipeline: "official-state-results",
  checkedOn: catalog.checkedOn,
  openElectionsNote: catalog.openElectionsNote,
  projectionRule: catalog.projectionRule,
  automatedStates: catalog.states.filter((s) => s.access === "automated").map((s) => s.code),
  manualStates: catalog.states.filter((s) => s.access === "manual").map((s) => s.code),
};
writeFileSync(metaPath, JSON.stringify(meta, null, 2) + "\n");
console.log(
  `Updated ${winnersPath} (${next.length} races) and meta; automated=${meta.automatedStates.length} manual=${meta.manualStates.length}`,
);
