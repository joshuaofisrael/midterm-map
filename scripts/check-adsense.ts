/**
 * Fails the build when ads.txt is missing or different, when an indexable HTML
 * page lacks the AdSense account tag or loader, when a noindex or redirect page
 * still loads adsbygoogle.js, when the Consent Mode default is missing, or when
 * Google Analytics 4 or the Cloudflare beacon is missing from a real page.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import {
  ADS_TXT_LINE,
  ADSENSE_LOADER_TAG,
  ADSENSE_META_TAG,
  htmlHead,
  htmlIsNoindex,
  isRedirectStub,
} from "../src/lib/adsense.ts";
import { isBallotHtml } from "../src/lib/ballotZip.ts";
import { consentHeadProblems } from "../src/lib/consentHead.ts";

const OUT = path.join(process.cwd(), "out");
const GIGABYTE = 1024 * 1024 * 1024;
const GA_ID = "G-Q9FB3RS751";
const BEACON = "static.cloudflareinsights.com/beacon.min.js";
const BEACON_TOKEN = "acf65aa20fc5402db5459b56440920fe";
const ADSENSE_BOTS = ["Mediapartners-Google", "AdsBot-Google", "AdsBot-Google-Mobile"];

const errors: string[] = [];
let htmlFiles = 0;
let redirects = 0;
let noindexPages = 0;
let adPages = 0;
let withAnalytics = 0;
let nonDocuments = 0;
let bytes = 0;

function walk(dir: string) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    const info = statSync(full);
    if (info.isDirectory()) {
      if (name !== "_next") walk(full);
      else bytes += dirSize(full);
      continue;
    }
    bytes += info.size;
    if (!name.endsWith(".html")) continue;
    htmlFiles++;
    const html = readFileSync(full, "utf8");
    const rel = path.relative(OUT, full);
    const head = htmlHead(html);
    if (head === null) {
      nonDocuments++;
      continue;
    }
    const relPosix = rel.split(path.sep).join("/");
    for (const problem of consentHeadProblems(head, html, isBallotHtml(relPosix))) {
      errors.push(`${rel}: ${problem}`);
    }
    if (!head.includes(ADSENSE_META_TAG)) {
      errors.push(`${rel}: missing google-adsense-account`);
    }
    const hasLoader = html.includes("adsbygoogle.js");
    if (isRedirectStub(html)) {
      redirects++;
      if (hasLoader) errors.push(`${rel}: redirect stub loads AdSense`);
      continue;
    }
    if (htmlIsNoindex(html) || relPosix === "404.html" || relPosix.endsWith("/404.html")) {
      noindexPages++;
      if (hasLoader) errors.push(`${rel}: noindex page loads AdSense`);
    } else {
      if (!head.includes(ADSENSE_LOADER_TAG) && !hasLoader) {
        errors.push(`${rel}: indexable page missing AdSense loader`);
      } else {
        adPages++;
      }
    }
    const hasGa = html.includes(GA_ID) && html.includes("/consent.js");
    const hasBeacon = html.includes(BEACON) && html.includes(BEACON_TOKEN);
    if (!hasGa) errors.push(`${rel}: missing Google Analytics ${GA_ID} or /consent.js`);
    if (!hasBeacon) errors.push(`${rel}: missing Cloudflare Web Analytics beacon`);
    if (hasGa && hasBeacon) withAnalytics++;
  }
}

function dirSize(dir: string): number {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    const info = statSync(full);
    total += info.isDirectory() ? dirSize(full) : info.size;
  }
  return total;
}

if (!existsSync(OUT)) {
  console.error("adsense: out/ is missing. Run next build first.");
  process.exit(1);
}

walk(OUT);

const adsTxtPath = path.join(OUT, "ads.txt");
if (!existsSync(adsTxtPath)) {
  errors.push("out/ads.txt is missing");
} else {
  const line = readFileSync(adsTxtPath, "utf8").replace(/\r\n/g, "\n").trim();
  if (line !== ADS_TXT_LINE) errors.push(`out/ads.txt is not the approved line: ${line}`);
}

const robotsPath = path.join(OUT, "robots.txt");
if (!existsSync(robotsPath)) {
  errors.push("out/robots.txt is missing");
} else {
  const robots = readFileSync(robotsPath, "utf8");
  for (const bot of ADSENSE_BOTS) {
    if (!robots.includes(bot)) errors.push(`robots.txt does not name ${bot}`);
  }
}

const consentDefaultPath = path.join(OUT, "consent-default.js");
if (!existsSync(consentDefaultPath)) {
  errors.push("consent-default.js is missing from out/");
} else {
  const consentDefault = readFileSync(consentDefaultPath, "utf8");
  if (!consentDefault.includes('consent", "default"') || !consentDefault.includes("analytics_storage")) {
    errors.push("consent-default.js does not set a Consent Mode default");
  }
  if (!consentDefault.includes('ad_storage: "granted"') || consentDefault.includes("ads_data_redaction")) {
    errors.push("consent-default.js must grant non-EEA advertising consent and must not force global ads data redaction");
  }
}

const consentPath = path.join(OUT, "consent.js");
if (!existsSync(consentPath)) {
  errors.push("consent.js is missing from out/");
} else {
  const consent = readFileSync(consentPath, "utf8");
  if (!consent.includes("mtm-analytics-consent") || !consent.includes("analytics_storage")) {
    errors.push("consent.js no longer updates analytics consent");
  }
}

if (bytes >= GIGABYTE) {
  errors.push(`out/ is ${bytes} bytes, which is not under 1 GB`);
}

if (errors.length) {
  console.error(`adsense: ${errors.length} problem(s)`);
  for (const line of errors.slice(0, 40)) console.error(`  - ${line}`);
  process.exit(1);
}

const mb = (bytes / (1024 * 1024)).toFixed(1);
console.log(
  `adsense: ${htmlFiles} HTML files checked; ads.txt intact; loader on ${adPages} indexable pages; ${noindexPages} noindex pages without the loader; ${redirects} redirect stubs without the loader; GA4 and the Cloudflare beacon on ${withAnalytics} pages; ${nonDocuments} non-documents skipped; out/ is ${mb} MB.`,
);
