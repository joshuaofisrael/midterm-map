/* Consent Mode v2, advanced. Loaded synchronously at the start of <head>
   on every page, before gtag.js. The region default is first and denies
   analytics and advertising consent in the EEA, the UK, and Switzerland,
   so Google's AdSense Privacy & Messaging CMP can collect that choice.
   The second default grants analytics and advertising consent everywhere
   else. A stored mtm-analytics-consent choice updates analytics_storage
   only. Reject wins for analytics. */
(function () {
  var GA_ID = "G-Q9FB3RS751";
  var KEY = "mtm-analytics-consent";
  var REGION = [
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR",
    "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
    "PL", "PT", "RO", "SK", "SI", "ES", "SE",
    "IS", "LI", "NO",
    "GB", "CH"
  ];
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    region: REGION,
    wait_for_update: 500
  });
  window.gtag("consent", "default", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted"
  });
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) { choice = null; }
  if (choice === "denied") {
    window.gtag("consent", "update", { analytics_storage: "denied" });
  } else if (choice === "granted") {
    window.gtag("consent", "update", { analytics_storage: "granted" });
  }
  window.gtag("set", "url_passthrough", false);
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, {
    allow_google_signals: false
  });
  window.__mtmGaId = GA_ID;
  window.__mtmConsentDefault = 1;
})();
