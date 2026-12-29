import assert from "node:assert/strict";
import test from "node:test";
import { primaryIsPublished, publishAfterFor, utcDay } from "./primaryPublish.ts";

test("publishAfter is seven days before election day", () => {
  assert.equal(publishAfterFor("2027-02-06"), "2027-01-30");
  assert.equal(publishAfterFor("2027-05-18"), "2027-05-11");
  assert.equal(publishAfterFor("2028-03-07"), "2028-02-29");
});

test("a primary stays unpublished until its publishAfter day", () => {
  assert.equal(primaryIsPublished("2027-01-30", new Date("2027-01-29T23:00:00Z")), false);
  assert.equal(primaryIsPublished("2027-01-30", new Date("2027-01-30T00:00:00Z")), true);
  assert.equal(utcDay(new Date("2026-12-29T12:00:00Z")), "2026-12-29");
});
