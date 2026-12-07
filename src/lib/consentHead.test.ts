import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { BALLOT_ZIP_BOOT_SCRIPT } from "./ballotZip.ts";
import { CONSENT_DEFAULT_TAG, CONSENT_HEAD_BLOCK, GTAG_JS_SRC, consentHeadProblems, insertConsentHead } from "./consentHead.ts";

const SAMPLE = `<!DOCTYPE html><html lang="en"><head>\n<meta charset="utf-8">\n<title>S</title>\n</head><body></body></html>`;

test("consent default is first after charset and idempotent", () => {
  const once = insertConsentHead(SAMPLE, "index.html");
  assert.equal(insertConsentHead(once, "index.html"), once);
  assert.ok(once.indexOf(CONSENT_HEAD_BLOCK) > once.indexOf("charset"));
  const head = once.match(/<head[^>]*>([\s\S]*?)<\/head>/i)![1];
  assert.deepEqual(consentHeadProblems(head, once, false), []);
});

test("ballot pages boot the ZIP strip first", () => {
  const out = insertConsentHead(SAMPLE, "ballot/OH/index.html");
  assert.ok(out.indexOf(BALLOT_ZIP_BOOT_SCRIPT) < out.indexOf(CONSENT_HEAD_BLOCK));
  const head = out.match(/<head[^>]*>([\s\S]*?)<\/head>/i)![1];
  assert.deepEqual(consentHeadProblems(head, out, true), []);
});

test("Ezoic code is flagged", () => {
  const bad = insertConsentHead(SAMPLE).replace("</head>", '<script src="//www.ezojs.com/ezoic/sa.min.js"></script></head>');
  const head = bad.match(/<head[^>]*>([\s\S]*?)<\/head>/i)![1];
  assert.ok(consentHeadProblems(head, bad).some((p) => p.includes("third-party")));
});

test("redirect stubs keep the consent default and skip gtag.js", () => {
  const stub = SAMPLE.replace(
    "</head>",
    '<meta http-equiv="refresh" content="0; url=/states/oh/"></head>',
  );
  const out = insertConsentHead(stub, "cities/oh/old-name/index.html", false);
  assert.ok(out.includes(CONSENT_DEFAULT_TAG));
  assert.equal(out.includes(GTAG_JS_SRC), false);
  assert.equal(insertConsentHead(out, "cities/oh/old-name/index.html", false), out);
});

test("gtag.js is unconditional and a stored reject is applied before config", () => {
  const early = readFileSync("public/consent-default.js", "utf8");
  const banner = readFileSync("public/consent.js", "utf8");
  const region = early.match(/var REGION = \[([\s\S]*?)\];/);
  assert.ok(region);
  const codes = [...region[1].matchAll(/"([A-Z]{2})"/g)].map((match) => match[1]);
  const expected = [
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR",
    "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
    "PL", "PT", "RO", "SK", "SI", "ES", "SE",
    "IS", "LI", "NO", "GB", "CH",
  ];
  assert.deepEqual(codes, expected);
  assert.equal(new Set(codes).size, codes.length);
  const deniedAt = early.indexOf('analytics_storage: "denied"');
  const grantedAt = early.indexOf('analytics_storage: "granted"');
  const updateAt = early.indexOf('consent", "update"');
  const configAt = early.indexOf('gtag("config"');
  assert.ok(deniedAt >= 0 && grantedAt > deniedAt);
  assert.ok(updateAt > grantedAt && configAt > updateAt);
  assert.match(early, /choice === "denied"/);
  assert.doesNotMatch(early, /ad_storage:\s*"granted"/);
  assert.doesNotMatch(early, /ga-disable-/);
  assert.match(banner, /mtm-analytics-consent/);
  assert.match(banner, /gtagUpdate\("granted"\)/);
  assert.match(banner, /gtagUpdate\("denied"\)/);
  assert.doesNotMatch(banner, /googletagmanager|ga-disable-|text\/plain|adsbygoogle/);
  assert.ok(CONSENT_HEAD_BLOCK.includes(GTAG_JS_SRC));
  assert.ok(CONSENT_HEAD_BLOCK.indexOf(GTAG_JS_SRC) > CONSENT_HEAD_BLOCK.indexOf("consent-default.js"));
});
