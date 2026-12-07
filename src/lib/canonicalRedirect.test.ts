import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(new URL("../../public/_worker.js", import.meta.url), "utf8");
const worker = await import("data:text/javascript;charset=utf-8," + encodeURIComponent(source));
const { canonicalRedirectPath } = worker as {
  canonicalRedirectPath: (pathname: string) => string | null;
  default: {
    fetch: (request: Request, env: { ASSETS?: { fetch: (request: Request) => Promise<Response> } }) => Promise<Response>;
  };
};

test("lowercase and mixed case state codes redirect to the uppercase path", () => {
  assert.equal(canonicalRedirectPath("/cities/fl/north-miami-city/"), "/cities/FL/north-miami-city/");
  assert.equal(canonicalRedirectPath("/cities/Fl/north-miami-city/"), "/cities/FL/north-miami-city/");
  assert.equal(canonicalRedirectPath("/cities/fL/north-miami-city/"), "/cities/FL/north-miami-city/");
  assert.equal(canonicalRedirectPath("/cities/fl/"), "/cities/FL/");
  assert.equal(canonicalRedirectPath("/cities/fl"), "/cities/FL/");
  assert.equal(
    canonicalRedirectPath("/cities/fl/county/miami-dade-county/"),
    "/cities/FL/county/miami-dade-county/",
  );
  assert.equal(canonicalRedirectPath("/representatives/nv/"), "/representatives/NV/");
  assert.equal(canonicalRedirectPath("/representatives/nV/district-1/"), "/representatives/NV/district-1/");
  assert.equal(canonicalRedirectPath("/states/fl/"), "/states/FL/");
  assert.equal(canonicalRedirectPath("/ballot/fl/"), "/ballot/FL/");
  assert.equal(canonicalRedirectPath("/results/state/fl/"), "/results/state/FL/");
});

test("html copies redirect to the extensionless URL", () => {
  assert.equal(canonicalRedirectPath("/cities/FL/north-miami-city.html"), "/cities/FL/north-miami-city/");
  assert.equal(canonicalRedirectPath("/cities/fl/north-miami-city.html"), "/cities/FL/north-miami-city/");
  assert.equal(
    canonicalRedirectPath("/cities/FL/county/miami-dade-county.html"),
    "/cities/FL/county/miami-dade-county/",
  );
  assert.equal(canonicalRedirectPath("/cities/FL.html"), "/cities/FL/");
  assert.equal(canonicalRedirectPath("/representatives/NV.html"), "/representatives/NV/");
  assert.equal(canonicalRedirectPath("/representatives/nv/district-1.html"), "/representatives/NV/district-1/");
  assert.equal(canonicalRedirectPath("/races/ak-senate-2026.html"), "/races/ak-senate-2026/");
  assert.equal(canonicalRedirectPath("/results/ak-senate-2026.html"), "/results/ak-senate-2026/");
  assert.equal(canonicalRedirectPath("/ballot/fl.html"), "/ballot/FL/");
  assert.equal(canonicalRedirectPath("/your-representative.html"), "/your-representative/");
});

test("canonical pages and other files are left alone", () => {
  assert.equal(canonicalRedirectPath("/cities/FL/north-miami-city/"), null);
  assert.equal(canonicalRedirectPath("/cities/FL/north-miami-city"), null);
  assert.equal(canonicalRedirectPath("/representatives/NV/"), null);
  assert.equal(canonicalRedirectPath("/races/ak-senate-2026/"), null);
  assert.equal(canonicalRedirectPath("/results/state/FL/"), null);
  assert.equal(canonicalRedirectPath("/cities/FL/north-miami-city/index.html"), null);
  assert.equal(canonicalRedirectPath("/index.html"), null);
  assert.equal(canonicalRedirectPath("/about.html"), null);
  assert.equal(canonicalRedirectPath("/live/results.json"), null);
  assert.equal(canonicalRedirectPath("/sitemap.xml"), null);
  assert.equal(canonicalRedirectPath("/cities/xx/north-miami-city/"), null);
  assert.equal(canonicalRedirectPath("/calendar/"), null);
  assert.equal(canonicalRedirectPath("/results/"), null);
  assert.equal(canonicalRedirectPath("/polls/"), null);
  assert.equal(canonicalRedirectPath("/live/"), null);
});

test("index.html with a lowercase state code redirects to the directory", () => {
  assert.equal(
    canonicalRedirectPath("/cities/fl/north-miami-city/index.html"),
    "/cities/FL/north-miami-city/",
  );
});

test("the worker returns 301 and keeps the query string", async () => {
  const redirect = await worker.default.fetch(
    new Request("https://mapthemidterms.com/cities/fl/north-miami-city/?q=1"),
    {},
  );
  assert.equal(redirect.status, 301);
  assert.equal(redirect.headers.get("location"), "https://mapthemidterms.com/cities/FL/north-miami-city/?q=1");

  let sawAsset = false;
  const pass = await worker.default.fetch(new Request("https://mapthemidterms.com/cities/FL/north-miami-city/"), {
    ASSETS: {
      async fetch() {
        sawAsset = true;
        return new Response("page", { status: 200 });
      },
    },
  });
  assert.equal(pass.status, 200);
  assert.equal(sawAsset, true);
  assert.equal(await pass.text(), "page");
});
