import assert from "node:assert/strict";
import test from "node:test";
import { CERT_DEADLINES_2026 } from "./certification2026.ts";
import {
  LEGAL_HOLD_AP_RESULTS,
  LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES,
  LEGAL_HOLD_FORECASTER_RATINGS,
} from "./legalHold.ts";
import { RACES } from "./races.ts";
import { AP_RESULTS_HELD } from "./winners2026.ts";

test("legal holds default on for the 2027-01 gate", () => {
  assert.equal(LEGAL_HOLD_AP_RESULTS, true);
  assert.equal(LEGAL_HOLD_FORECASTER_RATINGS, true);
  assert.equal(LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES, true);
  assert.equal(AP_RESULTS_HELD, true);
});

test("forecaster rating chips are stripped from public race guides while held", () => {
  assert.ok(RACES.length > 0);
  assert.equal(
    RACES.every((race) => race.ratings.length === 0),
    true,
  );
});

test("Ballotpedia-only certification deadlines are withheld while held", () => {
  for (const source of Object.values(CERT_DEADLINES_2026)) {
    assert.equal(source.href.includes("ballotpedia.org"), false);
  }
  assert.ok(CERT_DEADLINES_2026.OK);
  assert.ok(CERT_DEADLINES_2026.WA);
  assert.equal(CERT_DEADLINES_2026.CA, undefined);
});

test("copied rating prose is stripped from race overviews and why-it-matters while held", () => {
  const az = RACES.find((race) => race.slug.includes("az") && race.chamber === "governor");
  assert.ok(az);
  assert.doesNotMatch(az!.overview, /Cook|Sabato|Lean Democratic/i);
  assert.doesNotMatch(az!.whyItMatters, /Cook|Sabato|Lean Democratic|Lean D|Inside Elections/i);
});

test("no public race guide still renders a stored rating tier while held", () => {
  for (const race of RACES) {
    assert.equal(race.ratings.length, 0, race.slug);
    // Outlet-attributed tiers like "Lean D" / "Cook rated" must not remain in held prose.
    assert.doesNotMatch(
      `${race.overview}\n${race.whyItMatters}`,
      /Cook rated|Lean Democratic|\bLean D\b|\bLikely D\b|\bSolid D\b|Sabato|Inside Elections had/i,
      race.slug,
    );
  }
});
