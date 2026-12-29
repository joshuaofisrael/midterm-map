import assert from "node:assert/strict";
import test from "node:test";
import { publishAfterFor } from "../lib/primaryPublish.ts";
import {
  PRIMARIES,
  PRIMARY_CALENDAR_NOTES,
  getPrimary,
  primarySchedule,
  publishedPrimaries,
} from "./primaries.ts";

test("each primary has one slug, an official source, and a publishAfter seven days out", () => {
  const slugs = new Set(PRIMARIES.map((primary) => primary.slug));
  assert.equal(slugs.size, PRIMARIES.length);
  for (const primary of PRIMARIES) {
    assert.ok(primary.electionIso, primary.slug);
    assert.equal(primary.publishAfter, publishAfterFor(primary.electionIso!));
    assert.ok(primary.sources.some((source) => source.href.startsWith("https://")), primary.slug);
    assert.ok(primary.description.length <= 160, primary.slug);
    if (primary.candidateListStatus === "pending") {
      assert.equal(primary.candidates.length, 0, primary.slug);
      assert.match(primary.candidateNote, /pending/i);
    } else {
      assert.ok(primary.candidates.length > 0, primary.slug);
    }
    for (const candidate of primary.candidates) {
      assert.doesNotMatch(candidate.name, /@/);
      if (candidate.ballotpedia) {
        assert.match(candidate.ballotpedia, /^https:\/\/ballotpedia\.org\//);
      }
    }
  }
});

test("no primary page is published on December 29, 2026", () => {
  assert.deepEqual(publishedPrimaries(new Date("2026-12-29T12:00:00Z")), []);
  assert.equal(publishedPrimaries(new Date("2027-01-30T00:00:00Z"))[0]?.slug, "la-special-legislative-primary-2027");
});

test("schedule rows carry date, url, publishAfter, source, and candidate-list status", () => {
  const rows = primarySchedule();
  assert.equal(rows.length, PRIMARIES.length);
  for (const row of rows) {
    assert.equal(row.url, `/primaries/${row.slug}`);
    assert.ok(row.publishAfter);
    assert.ok(row.sources.length > 0);
    assert.ok(row.candidateListStatus);
  }
  assert.equal(getPrimary("ky-primary-2027")?.candidateListStatus, "filed");
  assert.equal(getPrimary("chicago-municipal-election-2027")?.candidates.some((row) => row.name === "Brandon Johnson"), true);
  assert.equal(
    getPrimary("chicago-municipal-election-2027")?.candidates.some((row) => row.name === "John Kitover"),
    false,
  );
});

test("party-only 2028 dates stay off the permanent-page list", () => {
  assert.ok(PRIMARY_CALENDAR_NOTES.some((note) => note.id === "sc-dem-2028"));
  assert.equal(PRIMARIES.some((primary) => primary.slug.includes("south-carolina")), false);
});
