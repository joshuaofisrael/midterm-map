import assert from "node:assert/strict";
import test from "node:test";
import { callLabel, evaluateCall, leadingMargin, outstandingVotes } from "./call-rules.mjs";

test("official winner flag beats projection heuristics", () => {
  const result = evaluateCall({
    precinctsReporting: 1,
    precinctsTotal: 100,
    candidates: [
      { votes: 10, winner: false },
      { votes: 11, winner: true },
    ],
  });
  assert.equal(result.callMethod, "official");
});

test("all precincts reported yields site projection when no official winner", () => {
  const result = evaluateCall({
    precinctsReporting: 50,
    precinctsTotal: 50,
    candidates: [
      { votes: 40, winner: false },
      { votes: 60, winner: false },
    ],
  });
  assert.equal(result.callMethod, "projected");
  assert.match(result.reason, /All precincts/i);
});

test("margin greater than outstanding vote yields site projection", () => {
  const result = evaluateCall({
    precinctsReporting: 80,
    precinctsTotal: 100,
    candidates: [
      { votes: 1000, winner: false },
      { votes: 100, winner: false },
    ],
  });
  // outstanding ≈ (1100/80)*20 = 275; margin 900 > 275
  assert.equal(result.callMethod, "projected");
  assert.match(result.reason, /outstanding/i);
});

test("incomplete count with small margin is too early", () => {
  const result = evaluateCall({
    precinctsReporting: 10,
    precinctsTotal: 100,
    candidates: [
      { votes: 55, winner: false },
      { votes: 45, winner: false },
    ],
  });
  assert.equal(result.callMethod, null);
  assert.match(result.reason, /Too early/i);
});

test("helpers and labels", () => {
  assert.equal(leadingMargin([{ votes: 9 }, { votes: 3 }]), 6);
  assert.equal(
    outstandingVotes({ outstandingVotes: 12 }, [{ votes: 1 }]),
    12,
  );
  assert.equal(callLabel({ callMethod: null, status: "uncalled" }), "Too early to call");
  assert.equal(
    callLabel({ callMethod: "projected", status: "called" }),
    "Projected winner (Map the Midterms rule)",
  );
  assert.equal(
    callLabel({ callMethod: "attributed", attributedOutlet: "Decision Desk HQ", status: "called" }),
    "Called by Decision Desk HQ (restated fact)",
  );
});
