/**
 * Cloudflare Pages runs this file from the static export.
 * It answers 301 for a lowercase or mixed case state code, and for an .html
 * copy of a city, county, race, or representative URL.
 * The uppercase extensionless URL is the one canonical path. This file does
 * not change that page, the sitemap, or any other request.
 */
const STATE_CODES = new Set(
  "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA PR RI SC SD TN TX UT VT VA WA WV WI WY".split(
    " ",
  ),
);

const SECTIONS = new Set(["cities", "representatives", "races", "results", "states", "ballot"]);

function canonicalRedirectPath(pathname) {
  if (!pathname || pathname[0] !== "/") return null;
  let path = pathname.split("?")[0].split("#")[0];

  let html = false;
  if (path === "/index.html" || path.endsWith("/index.html")) {
    path = path.slice(0, -"index.html".length);
  } else if (path.length > 5 && path.slice(-5).toLowerCase() === ".html") {
    html = true;
    path = path.slice(0, -5);
  } else {
    const leaf = path.split("/").pop() || "";
    if (leaf.includes(".")) return null;
  }

  if (html && path === "/your-representative") return "/your-representative/";

  const parts = path.split("/").filter(Boolean);
  if (parts.length === 0 || !SECTIONS.has(parts[0])) return null;

  let changed = html;
  let codeAt = -1;
  if (parts[0] === "cities" || parts[0] === "representatives" || parts[0] === "states" || parts[0] === "ballot") {
    codeAt = 1;
  } else if (parts[0] === "results" && parts[1] === "state") {
    codeAt = 2;
  }
  if (codeAt > 0 && parts.length > codeAt && /^[A-Za-z]{2}$/.test(parts[codeAt])) {
    const upper = parts[codeAt].toUpperCase();
    if (STATE_CODES.has(upper) && parts[codeAt] !== upper) {
      parts[codeAt] = upper;
      changed = true;
    }
  }
  if (!changed) return null;
  const next = `/${parts.join("/")}/`;
  return next === pathname ? null : next;
}

export { canonicalRedirectPath };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const next = canonicalRedirectPath(url.pathname);
    if (next) {
      url.pathname = next;
      return Response.redirect(url.toString(), 301);
    }
    if (env && env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Asset binding missing", { status: 500 });
  },
};
