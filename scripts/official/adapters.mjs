/**
 * Per-state adapters for official SOS / board results.
 * Reuses parsers from scripts/live/parse.mjs (Clarity, Scytl, NCSBE, etc.).
 */

import {
  parseCaliforniaJson,
  parseClarityCsv,
  parseFloridaTsv,
  parseMinnesotaMedia,
  parseNcsbe,
  parseScytlBallotItems,
  parseStateResultsCsv,
  parseTexasRaces,
  parseWashingtonCsv,
} from "../live/parse.mjs";

export const ADAPTERS = {
  "california-json": {
    kind: "california-json",
    contentType: "json",
    parse(payload, state) {
      const data = typeof payload === "string" ? JSON.parse(payload) : payload;
      return parseCaliforniaJson(data, state.code);
    },
  },
  clarity: {
    kind: "clarity",
    contentType: "csv+settings",
    parse(payload, state) {
      const csv = typeof payload === "string" ? payload : payload.csv;
      const settings = typeof payload === "string" ? null : payload.settings;
      return parseClarityCsv(csv, state.code, {
        reportingLabel: state.feed?.reportingLabel || "areas",
        settings,
      });
    },
  },
  "florida-tsv": {
    kind: "florida-tsv",
    contentType: "tsv",
    parse(payload) {
      return parseFloridaTsv(typeof payload === "string" ? payload : String(payload));
    },
  },
  scytl: {
    kind: "scytl",
    contentType: "json",
    parse(payload, state) {
      const data = typeof payload === "string" ? JSON.parse(payload) : payload;
      return parseScytlBallotItems(data, state.code, { certified: false });
    },
  },
  "minnesota-media": {
    kind: "minnesota-media",
    contentType: "text",
    parse(payload, state) {
      return parseMinnesotaMedia(typeof payload === "string" ? payload : String(payload), state.code);
    },
  },
  "state-results-csv": {
    kind: "state-results-csv",
    contentType: "csv",
    parse(payload, state) {
      return parseStateResultsCsv(typeof payload === "string" ? payload : String(payload), state.code);
    },
  },
  ncsbe: {
    kind: "ncsbe",
    contentType: "json",
    parse(payload, state) {
      const text = typeof payload === "string" ? payload : JSON.stringify(payload);
      return parseNcsbe(text, state.code);
    },
  },
  "texas-enr": {
    kind: "texas-enr",
    contentType: "json",
    parse(payload) {
      const data = typeof payload === "string" ? JSON.parse(payload) : payload;
      return parseTexasRaces(Array.isArray(data) ? data : [data]);
    },
  },
  "washington-csv": {
    kind: "washington-csv",
    contentType: "csv",
    parse(payload, state) {
      return parseWashingtonCsv(typeof payload === "string" ? payload : String(payload), state.code);
    },
  },
};

export function adapterFor(state) {
  const kind = state?.feed?.kind;
  if (!kind) return null;
  return ADAPTERS[kind] || null;
}

export function parseOfficialPayload(state, payload) {
  const adapter = adapterFor(state);
  if (!adapter) {
    throw new Error(`No adapter for ${state?.code} (feed kind ${state?.feed?.kind || "none"})`);
  }
  return adapter.parse(payload, state);
}
