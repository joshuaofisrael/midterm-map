import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  QUOTE_ACK,
  QUOTE_FORM_ACTION,
  QUOTE_FORMSUBMIT_ALIAS,
  QUOTE_WANTS,
  quoteHref,
} from "../data/quote.ts";

test("quote form posts to the specified FormSubmit alias", () => {
  assert.equal(QUOTE_FORMSUBMIT_ALIAS, "4497ee41a1200e746e967998473d21da");
  assert.equal(QUOTE_FORM_ACTION, `https://formsubmit.co/${QUOTE_FORMSUBMIT_ALIAS}`);
  assert.doesNotMatch(QUOTE_FORM_ACTION, /@/);
});

test("quote form source has required fields, honeypot, and acknowledgement", () => {
  const source = readFileSync(new URL("../components/QuoteForm.tsx", import.meta.url), "utf8");
  assert.match(source, /QUOTE_FORM_ACTION/);
  assert.match(source, /name="_honey"/);
  assert.match(source, /name="_template"/);
  assert.match(source, /value="table"/);
  assert.match(source, /name="name"/);
  assert.match(source, /name="email"/);
  assert.match(source, /name="what_they_want"/);
  assert.match(source, /name="details"/);
  assert.match(source, /name="quote_acknowledgement"/);
  assert.match(source, /QUOTE_ACK/);
  assert.equal(QUOTE_ACK.includes("quote request"), true);
  assert.equal(QUOTE_ACK.includes("No payment is taken"), true);
  assert.doesNotMatch(source, /stripe|buy\.stripe/i);
});

test("tip and advertise CTAs point at the quote form, not Stripe", () => {
  const tip = readFileSync(new URL("../components/TipJar.tsx", import.meta.url), "utf8");
  const footer = readFileSync(new URL("../components/SiteFooter.tsx", import.meta.url), "utf8");
  const advertise = readFileSync(new URL("../app/(site)/advertise/page.tsx", import.meta.url), "utf8");
  const monetization = readFileSync(new URL("../data/monetization.ts", import.meta.url), "utf8");
  const sponsor = readFileSync(new URL("../data/sponsor.ts", import.meta.url), "utf8");

  assert.match(tip, /Request a quote/);
  assert.match(tip, /quoteHref/);
  assert.doesNotMatch(tip, /stripe|buy\.stripe/i);
  assert.match(footer, /request a quote/);
  assert.doesNotMatch(footer, /stripe|buy\.stripe/i);
  assert.match(advertise, /QuoteForm/);
  assert.doesNotMatch(advertise, /stripe|buy\.stripe|Pay \$1,000/i);
  assert.doesNotMatch(monetization, /stripe|buy\.stripe/i);
  assert.doesNotMatch(sponsor, /buy\.stripe/i);
  assert.equal(quoteHref(QUOTE_WANTS.tip).includes("/quote/"), true);
});
