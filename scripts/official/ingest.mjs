/**
 * Pull official state election results for tracked 2026/2027 races.
 *
 *   node scripts/official/ingest.mjs --dry-run
 *   node scripts/official/ingest.mjs --state NC
 *   node scripts/official/ingest.mjs --from-fixtures
 *
 * Automated states use per-state adapters (Clarity/Scytl/ENR JSON, SOS APIs).
 * Manual states read src/data/official-manual/<ST>.json when present.
 * Rate limits + disk cache apply. Does not use the Guardian/AP feed.
 */

import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { adapterFor, parseOfficialPayload } from "./adapters.mjs";
import { evaluateCall } from "./call-rules.mjs";
import { liveSlugToWinnerSlug } from "./slug-map.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const catalogPath = path.join(root, "src/data/official-results-catalog.json");
const cacheDir = path.join(root, "scripts/official/cache");
const fixtureDir = path.join(root, "scripts/official/fixtures");
const manualDir = path.join(root, "src/data/official-manual");
const dryRun = process.argv.includes("--dry-run");
const fromFixtures = process.argv.includes("--from-fixtures");
const outPath = process.env.OFFICIAL_OUT
  ? path.resolve(process.env.OFFICIAL_OUT)
  : dryRun
    ? path.join(root, "scripts/official/cache/official-results.dry-run.json")
    : path.join(root, "public/live/official-results.json");

const stateFilter = (() => {
  const i = process.argv.indexOf("--state");
  return i >= 0 ? String(process.argv[i + 1] || "").toUpperCase() : null;
})();

const USER_AGENT =
  "Mozilla/5.0 (compatible; MapTheMidtermsOfficial/1.0; +https://mapthemidterms.com/; official SOS results ingest)";

const hostLastFetch = new Map();

function loadCatalog() {
  return JSON.parse(readFileSync(catalogPath, "utf8"));
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function respectRateLimit(url, rateLimitMs) {
  if (!rateLimitMs) return;
  let host;
  try {
    host = new URL(url).host;
  } catch {
    return;
  }
  const last = hostLastFetch.get(host) || 0;
  const wait = rateLimitMs - (Date.now() - last);
  if (wait > 0) await sleep(wait);
  hostLastFetch.set(host, Date.now());
}

function cacheKey(url) {
  return createHash("sha256").update(url).digest("hex").slice(0, 24);
}

function readCache(url, ttlSeconds) {
  if (!ttlSeconds) return null;
  const file = path.join(cacheDir, `${cacheKey(url)}.json`);
  if (!existsSync(file)) return null;
  try {
    const entry = JSON.parse(readFileSync(file, "utf8"));
    if (Date.now() - Date.parse(entry.fetchedAt) > ttlSeconds * 1000) return null;
    return entry;
  } catch {
    return null;
  }
}

function writeCache(url, body, contentType) {
  mkdirSync(cacheDir, { recursive: true });
  const file = path.join(cacheDir, `${cacheKey(url)}.json`);
  writeFileSync(
    file,
    JSON.stringify(
      {
        url,
        fetchedAt: new Date().toISOString(),
        contentType,
        body,
      },
      null,
      2,
    ),
  );
}

async function fetchText(url, { rateLimitMs, cacheTtlSeconds }) {
  const cached = readCache(url, cacheTtlSeconds);
  if (cached) return { text: cached.body, fromCache: true, fetchedAt: cached.fetchedAt };

  await respectRateLimit(url, rateLimitMs);
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, Accept: "*/*" },
    redirect: "follow",
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  const text = await res.text();
  const fetchedAt = new Date().toISOString();
  writeCache(url, text, res.headers.get("content-type") || "text/plain");
  return { text, fromCache: false, fetchedAt };
}

function primaryFeedUrl(state) {
  const feed = state.feed || {};
  return (
    feed.indexUrl ||
    feed.resultsUrl ||
    feed.csvUrl ||
    feed.jsonUrl ||
    feed.mediaUrl ||
    state.resultsUrl
  );
}

function loadFixture(state) {
  const kind = state.feed?.kind;
  if (!kind) return null;
  const candidates = [
    path.join(fixtureDir, `${state.code.toLowerCase()}.json`),
    path.join(fixtureDir, `${kind}.sample.json`),
    path.join(fixtureDir, `${state.code.toLowerCase()}.txt`),
    path.join(fixtureDir, `${state.code.toLowerCase()}.csv`),
    path.join(fixtureDir, `${state.code.toLowerCase()}.tsv`),
  ];
  for (const file of candidates) {
    if (!existsSync(file)) continue;
    const body = readFileSync(file, "utf8");
    return { body, path: file, fetchedAt: new Date().toISOString() };
  }
  return null;
}

function loadManual(state) {
  const file = path.join(manualDir, `${state.code}.json`);
  if (!existsSync(file)) return null;
  return {
    path: file,
    data: JSON.parse(readFileSync(file, "utf8")),
    fetchedAt: new Date().toISOString(),
  };
}

function annotateRaces(state, races, fetchedAt) {
  return (races || []).map((race) => {
    const call = evaluateCall(race);
    const winnerSlug = liveSlugToWinnerSlug(race.siteSlug, { special: false });
    return {
      ...race,
      winnerSlug,
      state: state.code,
      stateName: state.name,
      sourceMode: state.access,
      callMethod: call.callMethod,
      callReason: call.reason,
      source: {
        label: state.sourceDisplay,
        href: state.resultsUrl,
        office: state.office,
        fetchedAt,
      },
    };
  });
}

async function ingestState(state, { fromFixturesOnly }) {
  const base = {
    code: state.code,
    name: state.name,
    access: state.access,
    accessReason: state.accessReason,
    resultsUrl: state.resultsUrl,
    sourceDisplay: state.sourceDisplay,
  };

  if (state.access !== "automated") {
    const manual = loadManual(state);
    if (!manual) {
      return {
        ...base,
        ok: true,
        mode: "manual-empty",
        message: "Manual state: no official-manual overlay; UI links to SOS page.",
        races: [],
        fetchedAt: null,
      };
    }
    const races = annotateRaces(state, manual.data.races || manual.data, manual.fetchedAt);
    return {
      ...base,
      ok: true,
      mode: "manual",
      message: `Loaded manual overlay ${path.basename(manual.path)}`,
      races,
      fetchedAt: manual.fetchedAt,
    };
  }

  if (!adapterFor(state)) {
    return {
      ...base,
      ok: false,
      mode: "error",
      message: `Automated state missing adapter for kind ${state.feed?.kind}`,
      races: [],
      fetchedAt: null,
    };
  }

  if (fromFixturesOnly || fromFixtures) {
    const fixture = loadFixture(state);
    if (!fixture) {
      return {
        ...base,
        ok: false,
        mode: "fixture-missing",
        message: "No fixture for automated state",
        races: [],
        fetchedAt: null,
      };
    }
    let payload = fixture.body;
    try {
      payload = JSON.parse(fixture.body);
    } catch {
      /* text/csv/tsv */
    }
    // Clarity fixtures may wrap {csv, settings}
    const races = annotateRaces(state, parseOfficialPayload(state, payload), fixture.fetchedAt);
    return {
      ...base,
      ok: true,
      mode: "fixture",
      message: `Parsed fixture ${path.basename(fixture.path)}`,
      races,
      fetchedAt: fixture.fetchedAt,
    };
  }

  const url = primaryFeedUrl(state);
  try {
    const { text, fromCache, fetchedAt } = await fetchText(url, {
      rateLimitMs: state.rateLimitMs || 15000,
      cacheTtlSeconds: state.cacheTtlSeconds || 600,
    });
    let payload = text;
    const kind = state.feed?.kind;
    if (kind === "ncsbe" || kind === "scytl" || kind === "texas-enr" || kind === "california-json") {
      payload = JSON.parse(text);
    }
    if (kind === "clarity") {
      // Election-night Clarity path needs versioned summary CSV; ingest stores index text for ops.
      // Prefer fixture/manual overlay when live version discovery is unavailable in this pass.
      const fixture = loadFixture(state);
      if (fixture) {
        let body = fixture.body;
        try {
          body = JSON.parse(fixture.body);
        } catch {
          /* csv */
        }
        const races = annotateRaces(state, parseOfficialPayload(state, body), fetchedAt);
        return {
          ...base,
          ok: true,
          mode: fromCache ? "cache+fixture-parse" : "live-index+fixture-parse",
          message: `Fetched index ${url}; parsed Clarity-shaped fixture (versioned CSV discovery stays in live/fetch.mjs).`,
          races,
          fetchedAt,
        };
      }
    }
    const races = annotateRaces(state, parseOfficialPayload(state, payload), fetchedAt);
    return {
      ...base,
      ok: true,
      mode: fromCache ? "cache" : "live",
      message: `Parsed ${url}`,
      races,
      fetchedAt,
    };
  } catch (err) {
    const manual = loadManual(state);
    if (manual) {
      const races = annotateRaces(state, manual.data.races || manual.data, manual.fetchedAt);
      return {
        ...base,
        ok: true,
        mode: "manual-fallback",
        message: `Live fetch failed (${err.message}); used manual overlay.`,
        races,
        fetchedAt: manual.fetchedAt,
      };
    }
    const fixture = loadFixture(state);
    if (fixture && dryRun) {
      let payload = fixture.body;
      try {
        payload = JSON.parse(fixture.body);
      } catch {
        /* keep text */
      }
      const races = annotateRaces(state, parseOfficialPayload(state, payload), fixture.fetchedAt);
      return {
        ...base,
        ok: true,
        mode: "fixture-fallback",
        message: `Live fetch failed (${err.message}); dry-run used fixture.`,
        races,
        fetchedAt: fixture.fetchedAt,
      };
    }
    return {
      ...base,
      ok: false,
      mode: "error",
      message: String(err.message || err),
      races: [],
      fetchedAt: null,
    };
  }
}

async function main() {
  const catalog = loadCatalog();
  mkdirSync(cacheDir, { recursive: true });
  mkdirSync(path.dirname(outPath), { recursive: true });

  const selected = catalog.states.filter((s) => !stateFilter || s.code === stateFilter);
  const states = [];
  for (const state of selected) {
    // Sequential to honor rate limits across hosts.
    // eslint-disable-next-line no-await-in-loop
    states.push(await ingestState(state, { fromFixturesOnly: fromFixtures }));
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    pipeline: "official-state-results",
    checkedOn: catalog.checkedOn,
    dryRun,
    fromFixtures,
    openElectionsNote: catalog.openElectionsNote,
    projectionRule: catalog.projectionRule,
    summary: {
      automated: selected.filter((s) => s.access === "automated").map((s) => s.code),
      manual: selected.filter((s) => s.access === "manual").map((s) => s.code),
      ok: states.filter((s) => s.ok).length,
      failed: states.filter((s) => !s.ok).map((s) => s.code),
    },
    states,
  };

  writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n");
  const raceCount = states.reduce((n, s) => n + (s.races?.length || 0), 0);
  console.log(
    `Official ingest wrote ${outPath} (${states.length} states, ${raceCount} races, failed=${payload.summary.failed.join(",") || "none"})`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
