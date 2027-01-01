import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { adapterFor, parseOfficialPayload } from "./adapters.mjs";
import { evaluateCall } from "./call-rules.mjs";
import { liveSlugToWinnerSlug, winnerSlugToLiveSlug } from "./slug-map.mjs";

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures");

test("slug map round-trips house and senate", () => {
  assert.equal(liveSlugToWinnerSlug("nc-senate-2026"), "nc-senate");
  assert.equal(liveSlugToWinnerSlug("wa-03-house-2026"), "wa-house-district-3");
  assert.equal(liveSlugToWinnerSlug("ak-al-house-2026"), "ak-house-at-large");
  assert.equal(winnerSlugToLiveSlug("wa-house-district-3"), "wa-03-house-2026");
  assert.equal(winnerSlugToLiveSlug("fl-senate-special", 2026), "fl-senate-2026");
});

test("NCSBE fixture adapter marks projection when all precincts report", () => {
  const state = {
    code: "NC",
    feed: { kind: "ncsbe" },
  };
  assert.equal(adapterFor(state).kind, "ncsbe");
  const payload = readFileSync(path.join(fixtures, "nc.json"), "utf8");
  const races = parseOfficialPayload(state, payload);
  assert.equal(races.length, 1);
  assert.equal(races[0].siteSlug, "nc-senate-2026");
  const call = evaluateCall(races[0]);
  assert.equal(call.callMethod, "projected");
});

test("Scytl fixture adapter keeps official winner flag", () => {
  const state = { code: "GA", feed: { kind: "scytl" } };
  const payload = JSON.parse(readFileSync(path.join(fixtures, "ga.json"), "utf8"));
  const races = parseOfficialPayload(state, payload);
  assert.equal(races[0].candidates.some((c) => c.winner), true);
  assert.equal(evaluateCall(races[0]).callMethod, "official");
});

test("Clarity fixture adapter keeps published winner list", () => {
  const state = {
    code: "IA",
    feed: { kind: "clarity", reportingLabel: "areas" },
  };
  const payload = JSON.parse(readFileSync(path.join(fixtures, "ia.json"), "utf8"));
  const races = parseOfficialPayload(state, payload);
  assert.equal(races[0].candidates.find((c) => c.name === "Ben Example").winner, true);
  assert.equal(evaluateCall(races[0]).callMethod, "official");
});

test("Florida TSV fixture does not invent a winner", () => {
  const state = { code: "FL", feed: { kind: "florida-tsv" } };
  const payload = readFileSync(path.join(fixtures, "fl.tsv"), "utf8");
  const races = parseOfficialPayload(state, payload);
  assert.equal(races[0].candidates.every((c) => c.winner === false), true);
  // All precincts reported in sample → site may project
  assert.equal(evaluateCall(races[0]).callMethod, "projected");
});
