"use client";

import { useEffect } from "react";

/** On a missing city URL, follow the live redirect map instead of a stub HTML file. */
export function CityRedirectLookup() {
  useEffect(() => {
    const path = window.location.pathname;
    const match = path.match(/^\/cities\/([A-Za-z]{2})\/(?:county\/)?([^/]+)\/?$/);
    if (!match) return;
    const code = match[1].toUpperCase();
    const slug = match[2];
    const county = path.includes("/county/");
    fetch("/__mtm-city-redirects.json")
      .then((response) => (response.ok ? response.json() : null))
      .then((map: Record<string, string> | null) => {
        if (!map) return;
        const key = county ? `${code}/county/${slug}` : `${code}/${slug}`;
        const target = map[key] ?? map[`${code}/${slug}`];
        const fallback = `/cities/${code}/`;
        const next = target && target !== path ? target : fallback;
        fetch(next, { method: "HEAD" })
          .then((response) => {
            window.location.replace(response.ok ? next : fallback);
          })
          .catch(() => window.location.replace(fallback));
      })
      .catch(() => undefined);
  }, []);
  return null;
}
