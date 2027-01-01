import assert from "node:assert/strict";
import test from "node:test";
import { CERT_DEADLINES_2026 } from "./certification2026.ts";
import {
  LEGAL_HOLD_AP_RESULTS,
  LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES,
  LEGAL_HOLD_FORECASTER_RATINGS,
  LEGAL_HOLD_GUARDIAN_FEED_INGEST,
} from "./legalHold.ts";
import { RACES } from "./races.ts";
import { AP_RESULTS_HELD } from "./winners2026.ts";

test("1 Jan 2027 policy: fact displays default on; Guardian feed ingest stays held", () => {
  assert.equal(LEGAL_HOLD_AP_RESULTS, false);
  assert.equal(LEGAL_HOLD_FORECASTER_RATINGS, false);
  assert.equal(LEGAL_HOLD_BALLOTPEDIA_CERT_DEADLINES, false);
  assert.equal(LEGAL_HOLD_GUARDIAN_FEED_INGEST, true);
  assert.equal(AP_RESULTS_HELD, false);
});

test("forecaster rating facts remain on public race guides by default", () => {
  assert.ok(RACES.some((race) => race.ratings.length > 0));
  const withCook = RACES.filter((race) =>
    race.ratings.some((rating) => rating.outlet.includes("Cook")),
  );
  assert.ok(withCook.length > 0);
});

test("Ballotpedia certification deadline facts remain available by default", () => {
  assert.ok(CERT_DEADLINES_2026.CA);
  assert.ok(CERT_DEADLINES_2026.CA.href.includes("ballotpedia.org"));
  assert.ok(CERT_DEADLINES_2026.OK);
});
