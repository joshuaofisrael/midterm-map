import assert from "node:assert/strict";
import test from "node:test";
import { HOME_FAQS } from "../data/homeFaqs.ts";
import { SITE } from "../data/site.ts";
import {
  VOTING_ARCHIVE_LEAD,
  VOTING_ARCHIVE_NOTICE,
  deadlineReadsAsClosed,
  votingGuidanceArchived,
} from "../data/votingArchive.ts";
import { standardFaqs } from "../data/races/helpers.ts";

const HYPHEN_OR_DASH = /[\u002D\u2010\u2011\u2012\u2013\u2014\u2212]/;

test("2026 voting guidance archive copy has no hyphens or dashes", () => {
  assert.equal(HYPHEN_OR_DASH.test(VOTING_ARCHIVE_NOTICE), false);
  assert.equal(HYPHEN_OR_DASH.test(VOTING_ARCHIVE_LEAD), false);
  assert.equal(HYPHEN_OR_DASH.test(SITE.postElection), false);
  const electionFaq = HOME_FAQS.find((faq) => faq.question === "When was Election Day in 2026?");
  assert.ok(electionFaq);
  assert.equal(HYPHEN_OR_DASH.test(electionFaq.question), false);
  assert.equal(HYPHEN_OR_DASH.test(electionFaq.answer), false);
  const raceFaq = standardFaqs("U.S. Senate", "the state election office").find(
    (faq) => faq.question === "When was Election Day?",
  );
  assert.ok(raceFaq);
  assert.equal(HYPHEN_OR_DASH.test(raceFaq.answer), false);
});

test("archive starts the day after Election Day and does not close a still open window", () => {
  assert.equal(votingGuidanceArchived("2026-11-03"), false);
  assert.equal(votingGuidanceArchived("2026-11-04"), true);
  assert.equal(votingGuidanceArchived("2026-12-06"), true);
  assert.equal(deadlineReadsAsClosed({ endsOn: "2026-11-03" }, "2026-12-06"), true);
  assert.equal(deadlineReadsAsClosed({ endsOn: "2026-11-18" }, "2026-12-06"), true);
  assert.equal(deadlineReadsAsClosed({}, "2026-12-06"), true);
  assert.equal(deadlineReadsAsClosed({ endsOn: "2026-12-20" }, "2026-12-06"), false);
  assert.equal(deadlineReadsAsClosed({ endsOn: "2026-11-03" }, "2026-10-01"), false);
  assert.equal(deadlineReadsAsClosed({}, "2026-10-01"), false);
});
