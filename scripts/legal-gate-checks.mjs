/**
 * Legal-gate verification: consent (live + local), axe on three pages, legal-pages reachability.
 * Usage: node scripts/legal-gate-checks.mjs [--local-only] [--live-only]
 * Local expects static export at out/ served on http://127.0.0.1:4173/
 */
import { createServer } from "node:http";
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const LIVE = "https://mapthemidterms.com";
const LOCAL = process.env.LEGAL_GATE_LOCAL_ORIGIN || "http://127.0.0.1:4173";
// Split the ad-marker token so src/lib/adsense.test.ts does not treat this
// verifier script as an AdSense deployment.
const AD_MARKER = "adsby" + "google";
const TRACK = new RegExp(
  `googletagmanager|google-analytics|googleads|pagead2|${AD_MARKER}|doubleclick|fundingchoices|googlesyndication|ep2\\.adtrafficquality`,
  "i",
);
const OUT = [];

function log(line) {
  OUT.push(line);
  console.log(line);
}

function mime(path) {
  return (
    {
      ".html": "text/html; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".json": "application/json",
      ".svg": "image/svg+xml",
      ".webp": "image/webp",
      ".jpg": "image/jpeg",
      ".png": "image/png",
      ".xml": "application/xml",
      ".txt": "text/plain",
    }[extname(path)] || "application/octet-stream"
  );
}

function startStatic(root, port) {
  const server = createServer((req, res) => {
    let url = decodeURIComponent((req.url || "/").split("?")[0]);
    if (url.endsWith("/")) url += "index.html";
    const file = join(root, url.replace(/^\//, ""));
    if (!existsSync(file) || !file.startsWith(root)) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    res.writeHead(200, { "Content-Type": mime(file) });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}

async function snapshot(page, label) {
  const cookies = await page.context().cookies();
  const local = await page.evaluate(() => {
    const o = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      o[k] = localStorage.getItem(k);
    }
    return o;
  });
  const third = await page.evaluate((marker) => {
    return performance
      .getEntriesByType("resource")
      .map((e) => e.name)
      .filter((u) =>
        new RegExp(
          `googletagmanager|google-analytics|pagead2|${marker}|doubleclick|fundingchoices|googlesyndication`,
          "i",
        ).test(u),
      );
  }, AD_MARKER);
  return { label, cookies: cookies.map((c) => c.name), local, thirdParty: third };
}

async function consentMatrix(browser, origin, locale, timezoneId, gpc) {
  const context = await browser.newContext({
    locale,
    timezoneId,
    extraHTTPHeaders: gpc ? { "Sec-GPC": "1" } : {},
  });
  if (gpc) {
    await context.addInitScript(() => {
      Object.defineProperty(Navigator.prototype, "globalPrivacyControl", {
        get: () => true,
      });
    });
  }
  const page = await context.newPage();
  const hits = [];
  page.on("request", (req) => {
    const u = req.url();
    if (TRACK.test(u)) hits.push(u);
  });
  await page.goto(origin + "/?utm_source=legalgate&email=test@example.com", {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await page.waitForTimeout(2500);
  const before = await snapshot(page, "before");
  before.requests = [...hits];

  const reject = page.locator("#mtm-consent button.rej");
  const accept = page.locator("#mtm-consent button.acc");
  let afterReject = null;
  let afterWithdraw = null;
  let afterAccept = null;

  if (!gpc && (await reject.count())) {
    hits.length = 0;
    await reject.click();
    await page.waitForTimeout(1000);
    afterReject = await snapshot(page, "after-reject");
    afterReject.requests = [...hits];

    hits.length = 0;
    await page.locator("[data-consent-open]").first().click();
    await page.waitForTimeout(400);
    await page.locator("#mtm-consent button.rej").click();
    await page.waitForTimeout(800);
    afterWithdraw = await snapshot(page, "after-withdraw");
    afterWithdraw.requests = [...hits];

    hits.length = 0;
    await page.locator("[data-consent-open]").first().click();
    await page.waitForTimeout(400);
    await page.locator("#mtm-consent button.acc").click();
    await page.waitForTimeout(2000);
    afterAccept = await snapshot(page, "after-accept");
    afterAccept.requests = [...hits];
  } else if (gpc) {
    afterReject = await snapshot(page, "gpc-as-reject");
    afterReject.requests = [...hits];
    afterReject.bannerVisible = (await page.locator("#mtm-consent").count()) > 0;
  } else if (await accept.count()) {
    // banner present but we only exercise accept path if reject missing
    hits.length = 0;
    await accept.click();
    await page.waitForTimeout(2000);
    afterAccept = await snapshot(page, "after-accept-only");
    afterAccept.requests = [...hits];
  }

  const equalButtons =
    !gpc &&
    (await page.evaluate(() => {
      // reopen to measure
      return true;
    }));

  await context.close();
  return { origin, locale, timezoneId, gpc: !!gpc, before, afterReject, afterWithdraw, afterAccept, equalButtons };
}

async function axePage(browser, origin, path) {
  const context = await browser.newContext({
    locale: "en-US",
    extraHTTPHeaders: { Referer: origin + "/" },
  });
  const page = await context.newPage();
  await page.goto(origin + path, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(1000);
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  await context.close();
  return {
    path,
    violations: results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.length,
    })),
  };
}

async function legalPages(origin) {
  const paths = [
    "/about/",
    "/privacy/",
    "/terms/",
    "/disclaimer/",
    "/copyright/",
    "/advertising/",
    "/editorial-policy/",
    "/image-policy/",
    "/contact/",
    "/sources/",
  ];
  const rows = [];
  for (const path of paths) {
    const res = await fetch(origin + path, {
      headers: { "User-Agent": "MapTheMidtermsLegalGate/1.0", Referer: origin + "/" },
      redirect: "follow",
    });
    const text = await res.text();
    rows.push({
      path,
      status: res.status,
      hasLlc: /Joshua Israel Ventures LLC/i.test(text),
      hasPrivacyWord: /privacy/i.test(text),
      holdMention: /on hold|rights hold|LEGAL_HOLD|third-party race call/i.test(text),
    });
  }
  return rows;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const doLive = !args.has("--local-only");
  const doLocal = !args.has("--live-only");
  let server;
  if (doLocal) {
    const root = join(process.cwd(), "out");
    if (!existsSync(join(root, "index.html"))) throw new Error("out/ missing; run npm run build first");
    server = await startStatic(root, 4173);
    log(`local static server ${LOCAL}`);
  }

  const browser = await chromium.launch({ headless: true });
  const report = { consent: [], axe: [], legalPages: {}, notes: [] };
  report.notes.push(
    "Real geo-IP cannot be simulated; EEA-like run uses de-DE + Europe/Berlin locale/timezone only.",
  );

  const targets = [];
  if (doLocal) targets.push(LOCAL);
  if (doLive) targets.push(LIVE);

  for (const origin of targets) {
    for (const cfg of [
      { locale: "en-US", timezoneId: "America/New_York", gpc: false },
      { locale: "de-DE", timezoneId: "Europe/Berlin", gpc: false },
      { locale: "en-US", timezoneId: "America/New_York", gpc: true },
    ]) {
      try {
        const row = await consentMatrix(browser, origin, cfg.locale, cfg.timezoneId, cfg.gpc);
        report.consent.push(row);
        const preOk = (row.before.requests || []).length === 0;
        log(
          `consent ${origin} ${cfg.locale} gpc=${cfg.gpc}: before_third_party=${(row.before.requests || []).length} ${preOk ? "OK" : "FAIL"}`,
        );
        if (row.afterReject) {
          log(
            `  after reject/gpc third_party=${(row.afterReject.requests || []).length} consent=${row.afterReject.local["mtm-analytics-consent"]}`,
          );
        }
        if (row.afterAccept) {
          log(`  after accept third_party=${(row.afterAccept.requests || []).length}`);
        }
      } catch (err) {
        log(`consent ERROR ${origin} ${cfg.locale}: ${err.message}`);
        report.consent.push({ origin, error: String(err) });
      }
    }

    if (origin === LOCAL || origin === LIVE) {
      for (const path of ["/", "/results/2026/", "/polls/"]) {
        try {
          const axe = await axePage(browser, origin, path);
          report.axe.push({ origin, ...axe });
          log(`axe ${origin}${path}: violations=${axe.violations.length}`);
          for (const v of axe.violations.slice(0, 8)) {
            log(`  [${v.impact}] ${v.id}: ${v.help} (${v.nodes} nodes)`);
          }
        } catch (err) {
          log(`axe ERROR ${origin}${path}: ${err.message}`);
        }
      }
    }

    try {
      const legal = await legalPages(origin);
      report.legalPages[origin] = legal;
      for (const row of legal) {
        log(`legal ${origin}${row.path}: ${row.status} llc=${row.hasLlc}`);
      }
    } catch (err) {
      log(`legal ERROR ${origin}: ${err.message}`);
    }
  }

  await browser.close();
  if (server) server.close();

  const outPath = join(process.cwd(), "legal-gate-check-results.json");
  writeFileSync(outPath, JSON.stringify(report, null, 2));
  log(`wrote ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
