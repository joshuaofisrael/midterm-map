import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CopyrightNotice } from "@/components/CopyrightNotice";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { AFFILIATE, affiliateEnabled, tipJarEnabled } from "@/data/monetization";
import { SITE } from "@/data/site";
import { LEGAL } from "@/data/legalEntity";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";
import { FORMSUBMIT_PRIVACY, FORMSUBMIT_URL } from "@/data/contact";
import { CookieChoicesButton, GA_MEASUREMENT_ID } from "@/components/GoogleAnalytics";
import { GOOGLE_ADS_POLICIES_URL } from "@/lib/adsense";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    `Privacy for ${SITE.name}: no accounts, Google AdSense ads, ads.txt, cookieless Cloudflare Web Analytics, and Google Analytics under Consent Mode.`,
  path: "/privacy",
});

const CLOUDFLARE_WEB_ANALYTICS = "https://www.cloudflare.com/web-analytics/";
const CLOUDFLARE_DATA_COLLECTION =
  "https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/";
const CLOUDFLARE_PRIVACY = "https://www.cloudflare.com/privacypolicy/";
const GITHUB_PAGES_DATA = "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection";
const GOOGLE_ANALYTICS_COOKIES =
  "https://support.google.com/analytics/answer/11397207";
const GOOGLE_DATA_PRIVACY = "https://support.google.com/analytics/answer/6004245";
const GOOGLE_PARTNER_SITES = "https://policies.google.com/technologies/partner-sites";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const GOOGLE_OPTOUT = "https://tools.google.com/dlpage/gaoptout";
const GOOGLE_ADS_DPT = "https://business.safety.google/adsprocessorterms/";
const STRIPE_PRIVACY = "https://stripe.com/privacy";
const GITHUB_PRIVACY = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";

export default function PrivacyPage() {
  const tips = tipJarEnabled();
  const affiliates = affiliateEnabled();
  const affiliateRetailers = [
    AFFILIATE.bookshopId.trim() ? "Bookshop.org" : "",
    AFFILIATE.amazonTag.trim() ? "Amazon" : "",
  ].filter(Boolean);
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Privacy" }]} />
      <PageHeader
        eyebrow={`Last updated ${SITE.privacyLastUpdated}`}
        title="Privacy Policy"
        lede={`How ${LEGAL.legalName} handles information on ${SITE.name}.`}
      />
      <div className="prose-legal">
        <p>
          This policy explains what information is involved when you visit {SITE.name} (
          {SITE.url}). The site is operated by {LEGAL.legalName}, a {LEGAL.entityType} based in{" "}
          {LEGAL.location} (“we,” “us”). {SITE.name} is a static informational website. It has no
          user accounts and no comments. It loads Google AdSense on indexable pages, which may
          serve ads and use cookies (see “Advertising” below).
          {" "}
          It offers an optional “Get election-night updates” form.
          {affiliates ? " Some pages contain disclosed affiliate links." : " It has no affiliate links."}
          {tips
            ? " Readers can leave an optional tip, which is processed by Stripe on Stripe’s own payment page."
            : " It takes no payments."}
        </p>

        <h2>Who is responsible for your information</h2>
        <p>
          {LEGAL.brandNote} {LEGAL.legalName} is the data controller for personal information
          collected through {SITE.name}, meaning it decides how and why that information is used.
          Privacy questions and requests go through the{" "}
          <Link href="/contact">contact form</Link>.
        </p>

        <h2>What the site collects, at a glance</h2>
        <ul>
          <li>
            Election-night updates: the email address you enter in the “Get final results for your state by email”
            form. We collect it only to send election updates. You can ask us to remove it.
          </li>
          {tips && (
            <li>
              Tips: payment details are collected by Stripe on its own Payment Link page; we receive
              the tip record described below.
            </li>
          )}
          <li>
            Analytics: aggregate, cookieless page statistics from Cloudflare Web Analytics.
          </li>
          <li>
            Analytics: the Google Analytics tag loads on every visit. Analytics cookies depend on
            Consent Mode and on the choice described below.
          </li>
          <li>
            Advertising: Google AdSense loads on indexable pages and may use advertising cookies
            when its consent signals allow that.
          </li>
          <li>Hosting: security logs kept by GitHub Pages.</li>
          <li>Messages you choose to send us by email or through the contact form (delivered by FormSubmit).</li>
          <li>
            {affiliates
              ? "Affiliate links: if you click one, the retailer may set cookies on its own site."
              : "Affiliate links: none are live today, so no affiliate cookies are involved."}
          </li>
        </ul>
        <p>
          The contact form is processed by FormSubmit, which emails your message to us. Google AdSense
          may serve ads and use cookies on indexable pages; see “Advertising” below.
        </p>

        <h2>Summary</h2>
        <ul>
          <li>We do not ask you to create an account or submit personal information to use the site.</li>
          <li>
            Two ZIP lookups run in your browser. The ballot form keeps a five-digit ZIP in session
            storage for this tab, until the tab closes, and does not add it to the page address or
            send it to a third party. An
            older ballot address that still has #zip= is copied into that session storage and the
            fragment is removed before analytics scripts run. The Census place search
            does not add the ZIP to the page address and does not store it. Each lookup requests a
            public Census file named with the first three digits. Details are under “ZIP and state
            lookup.”
          </li>
          <li>
            We use Cloudflare Web Analytics, which Cloudflare says does not use cookies or local
            storage and does not fingerprint visitors. We see aggregate traffic statistics only.
          </li>
          <li>Our host, GitHub Pages, logs visitor IP addresses for security purposes.</li>
          <li>
            We do not sell personal information. Google AdSense may use cookies to serve ads,
            including ads Google personalizes, as described under Advertising.
          </li>
          <li>
            The Google Analytics tag loads on every visit, after this site sets Consent Mode
            defaults. In the EEA, the UK, and Switzerland, analytics cookies stay off until you
            click Accept. Elsewhere, analytics cookies are allowed unless you click Reject. Reject,
            and a later withdrawal, deny analytics storage and remove Google Analytics cookies
            already set on this site. The tag itself stays loaded.
          </li>
          {tips && (
            <li>
              If you leave a tip, Stripe processes the payment on its own page. We never see your
              full card number.
            </li>
          )}
          <li>
            If you sign up for election-night updates, we use your email address only to send those
            updates. You can ask us to remove it. We never sell it.
          </li>
        </ul>

        <h2>What we do not collect</h2>
        <ul>
          <li>We do not collect Social Security numbers, voter registration numbers, or citizenship documents.</li>
          <li>We do not accept uploads, including ballot images.</li>
          <li>We do not run a voter-file lookup against your name or address.</li>
          <li>We do not sell, license, or broker voter-file data or any other personal information.</li>
        </ul>

        <h2>ZIP and state lookup</h2>
        <p>
          Two ZIP lookups run in the browser. Neither one searches a voter file. Neither one writes
          the ZIP you type into local storage or a cookie set by this site.
        </p>
        <h3>Ballot lookup</h3>
        <p>
          The ballot form is on the homepage and on the ballot pages. It matches the first three
          digits of a ZIP code to one of the site’s starter states using a table shipped with the
          page. That match does not contact a server. When you enter five digits, the browser stores
          those digits in session storage under the key <code>mtm-ballot-zip</code> and opens that
          state’s ballot page. The path is <code>/ballot/</code> plus the state code and a trailing
          slash. The address has no query string and no fragment. The five-digit ZIP stays in that
          session storage until the tab closes. Choosing a starter state without five digits removes
          it. Session storage is not shared with other tabs. The stored ZIP, together with a Census
          relationship file, narrows U.S. House contests and local contests. Statewide contests stay
          listed.
        </p>
        <p>
          The ZIP and state fields in both lookups have no form field name. If you submit a form
          before the page’s script has loaded, the browser reloads the page without adding the ZIP
          or the state to the address, so the ZIP does not reach the host’s logs or the analytics
          requests in that case either.
        </p>
        <p>
          The request for the ballot page is for <code>/ballot/</code> plus the state code. It has
          no five-digit ZIP. The browser then requests a public file from this site:{" "}
          <code>GET /zcta/</code> plus the first three digits and <code>.json</code>, for example{" "}
          <code>GET /zcta/850.json</code>. The path contains those three digits. It does not contain
          the last two. The five-digit ZIP is used in the browser as the key for one row in that
          file.
        </p>
        <p>
          An older ballot address may still contain <code>#zip=</code> and the five digits. Each
          ballot page runs a short inline script at the top of the document head, before
          the analytics scripts. That script reads a five-digit{" "}
          <code>#zip=</code>, stores it in <code>mtm-ballot-zip</code>, and removes the fragment
          with <code>history.replaceState</code> before those later scripts run. Analytics
          requests receive the page address after that removal, so the five-digit ZIP is
          not part of those requests. Google Analytics and Cloudflare Web Analytics receive that
          same address. The Census file request described above is unchanged.
        </p>
        <h3>Census place lookup</h3>
        <p>
          The Census place search on the homepage and on Census place indexes does not add the ZIP
          to the page address and does not write it to session storage. The path, the query string,
          and the fragment stay as they were. The browser requests the same kind of public Census
          file from this site, <code>GET /zcta/</code> plus the first three digits and{" "}
          <code>.json</code>. The five-digit ZIP stays in that form and is the key for
          one row in that file. The row lists Census places and congressional districts. That
          five-digit ZIP is not written to local storage, session storage, or a cookie, and it is
          not sent to a third-party service. Third-party requests during that search carry the page
          address, which does not contain the ZIP.
        </p>
        <p>
          The consent, analytics, and advertising scripts described below run inside the page.
          This site does not pass the ZIP to them. In a test on October 30, 2026, after both
          lookups no request to Google or Cloudflare contained the five-digit ZIP.
        </p>

        <h2>Analytics: Cloudflare Web Analytics</h2>
        <p>
          Every page loads a small script from Cloudflare (static.cloudflareinsights.com) for{" "}
          <a href={CLOUDFLARE_WEB_ANALYTICS} rel="noopener noreferrer">Cloudflare Web Analytics</a>.
          Cloudflare says this tool does not use client-side state such as cookies or local storage
          and does not fingerprint individuals by IP address, user agent, or other data. According to{" "}
          <a href={CLOUDFLARE_DATA_COLLECTION} rel="noopener noreferrer">Cloudflare’s documentation</a>,
          the script reports page-load and performance measurements for the page you visit, and
          Cloudflare does not track individual visitors across websites. We use the resulting
          aggregate reports (such as page views, referring sites, and visitor country, browser,
          operating system, and device type) to understand which pages are used and to fix problems. Cloudflare
          processes this data under its own{" "}
          <a href={CLOUDFLARE_PRIVACY} rel="noopener noreferrer">privacy policy</a>. If you block the
          script in your browser, the site still works.
        </p>

        <h2 id="google-analytics">Analytics: Google Analytics and Consent Mode</h2>
        <p>
          The site also uses Google Analytics 4 (measurement ID {GA_MEASUREMENT_ID}), a service of
          Google LLC, to count visits and understand which pages are useful. The Google tag
          (<code>gtag.js</code>) loads on every visit. Before that tag runs, this site sets Google
          Consent Mode v2 defaults. Blocking analytics cookies is not the same as blocking the tag.
          While analytics storage is denied, Google may still receive cookieless measurement pings.
        </p>
        <ul>
          <li>
            On arrival in the European Economic Area, the United Kingdom, and Switzerland,
            analytics storage, advertising storage, ad user data, and ad personalization start
            denied. Google’s AdSense Privacy &amp; messaging consent message, when published, is
            what can grant the advertising signals in those regions. Elsewhere, including the
            United States, those advertising signals and analytics storage start granted, unless
            this browser already stored an analytics Reject.
          </li>
          <li>
            If you click <strong>Accept</strong>, this site stores that choice and updates analytics
            storage to granted. Google Analytics may then set first-party cookies named{" "}
            <code>_ga</code> and <code>_ga_*</code> (Google says these last up to two years) to
            recognize your browser across visits to this site. See{" "}
            <a href={GOOGLE_ANALYTICS_COOKIES} rel="noopener noreferrer">
              Google’s description of these cookies
            </a>
            . Accept does not change the advertising consent signals.
          </li>
          <li>
            If you click <strong>Reject</strong>, this site stores that choice, updates analytics
            storage to denied, and removes <code>_ga</code> and <code>_ga_*</code> cookies already
            set on this site. The Google tag stays loaded. A stored Reject is applied on the next
            visit before the tag is configured.
          </li>
          <li>
            If you make no choice, the banner stays available. In the EEA, the UK, and Switzerland,
            analytics cookies stay off. Elsewhere, analytics cookies may be set because the default
            outside those regions grants analytics storage.
          </li>
          <li>
            When analytics storage is granted, Google Analytics collects information such as the
            pages you view, how you arrived (for example, the referring site or search), approximate
            location (city or region derived from your IP address), device, browser, operating
            system, screen size, language, and interactions such as clicks and scrolling. Google
            says Google Analytics 4 does not log or store IP addresses (see{" "}
            <a href={GOOGLE_DATA_PRIVACY} rel="noopener noreferrer">
              Google Analytics data privacy
            </a>
            ).
          </li>
          <li>
            We have turned off Google signals for the Google Analytics tag. This site’s analytics
            banner updates analytics storage only. It does not change advertising storage, ad user
            data, or ad personalization. Advertising consent is described under Advertising.
          </li>
        </ul>
        <p>
          Google processes this data on our behalf as a service provider and data processor under
          its{" "}
          <a href={GOOGLE_ADS_DPT} rel="noopener noreferrer">data processing terms</a>. Google’s
          own handling is described in{" "}
          <a href={GOOGLE_PARTNER_SITES} rel="noopener noreferrer">
            How Google uses information from sites that use its services
          </a>{" "}
          and the{" "}
          <a href={GOOGLE_PRIVACY} rel="noopener noreferrer">Google Privacy Policy</a>. Data may be
          processed in the United States and other countries where Google operates.
        </p>
        <p>
          <strong>How to withdraw or change the choice.</strong> You can reopen the analytics banner
          at any time with the <CookieChoicesButton /> link in the footer of every page. Choosing
          Reject withdraws analytics consent: analytics storage is denied, and any <code>_ga</code>{" "}
          cookies set on this site are removed. The Google tag is not unloaded. Your choice is
          remembered in your browser’s local storage (key <code>mtm-analytics-consent</code>), not
          in a cookie. You can also install the{" "}
          <a href={GOOGLE_OPTOUT} rel="noopener noreferrer">
            Google Analytics Opt-out Browser Add-on
          </a>
          , or block or delete cookies in your browser settings. The site works the same either
          way.
        </p>

        <h2>Hosting: GitHub Pages</h2>
        <p>
          The site is hosted on GitHub Pages, operated by GitHub, Inc. GitHub states that when a
          GitHub Pages site is visited, the visitor’s IP address is logged and stored for security
          purposes (see{" "}
          <a href={GITHUB_PAGES_DATA} rel="noopener noreferrer">GitHub Pages data collection</a> and the{" "}
          <a href={GITHUB_PRIVACY} rel="noopener noreferrer">GitHub General Privacy Statement</a>). Like
          most web servers, the hosting infrastructure also receives standard request information
          such as your browser type and the page requested. We do not receive or use those server
          logs for marketing, and we do not combine them with other data.
        </p>

        <h2>Fonts, images, and links</h2>
        <p>
          Fonts and candidate photos are served from this website, not loaded from Google Fonts or
          Wikimedia at view time. The site does not embed videos, social-media widgets, maps, or
          other third-party frames. Links to official election offices, news outlets, pollsters,
          Ballotpedia, Wikipedia, and other sites take you to websites we do not control; their own
          privacy policies apply once you leave {SITE.name}.
        </p>

        {tips && (
          <>
            <h2>Tips through Stripe</h2>
            <p>
              The “Keep this map free” button opens a payment page hosted by Stripe, Inc.
              (buy.stripe.com), not by this website. Tips are voluntary and are paid to{" "}
              {LEGAL.legalName}. They are not political contributions and are not tax-deductible.
              Stripe collects the payment details needed to process the tip and prevent fraud, such
              as your card or other payment method, email address, and billing country and postal
              code. We do not see or store your full card number. Stripe gives us the tip amount and
              date, the email address and any name you enter, your billing country and postal code,
              and limited card details such as the card brand and last four digits. We use this only
              to process and record the tip, issue refunds, answer your questions, prevent fraud, and
              keep the business and tax records the law requires. Leaving a tip does not add you to
              any mailing list. Stripe processes this information under its own{" "}
              <a href={STRIPE_PRIVACY} rel="noopener noreferrer">privacy policy</a> and may use
              cookies on its payment page.
            </p>
          </>
        )}

        <h2 id="election-updates">Election results email updates</h2>
        <p>
          Some pages offer an optional “Get final results for your state by email” form. If you
          submit it, we store your email address, the state you choose (optional), which of our
          sites you signed up on, the time, and a record of your consent. We use it only to email
          election results and updates from {SITE.name} and its sister site Map the General. The
          list is stored in a Cloudflare D1 database operated by {LEGAL.legalName}; it is not sold
          or shared with advertisers. Every email includes a way to unsubscribe, and you can also
          ask us to delete your address through the <Link href="/contact">contact form</Link>; it can be removed on request at any time.
        </p>

        <h2 id="advertising">Advertising</h2>
        <p>
          {SITE.name} loads Google AdSense on indexable pages. Google may serve ads and use cookies,
          including personalized ads, as described in{" "}
          <a href={GOOGLE_ADS_POLICIES_URL} rel="noopener noreferrer">
            Google’s advertising privacy policy
          </a>
          . Pages marked noindex, and redirect stubs, do not load the AdSense script. The publisher
          line is in <a href="/ads.txt">ads.txt</a>. A banner labeled Sponsored links to one of our
          own related sites and does not set a cookie. See the{" "}
          <Link href="/advertising">advertising disclosure</Link>.
        </p>
        <p>
          Before any Google tag runs, this site sets Consent Mode defaults by region. In the
          European Economic Area, the United Kingdom, and Switzerland, advertising storage, ad user
          data, and ad personalization start denied, and Google’s AdSense Privacy &amp; messaging
          European regulations message, when published, is the certified consent flow that can
          grant them. Outside those regions, including the United States, advertising storage, ad
          user data, and ad personalization start granted, so AdSense can serve personalized ads
          under those defaults. The AdSense script is not gated on the analytics banner. That
          banner does not change advertising consent. This site does not replace or delay Google’s
          consent message. The footer <CookieChoicesButton /> link reopens only the analytics
          choice. Google Analytics tag loading is described under{" "}
          <Link href="#google-analytics">Google Analytics</Link>.
        </p>

        <h2>Affiliate links</h2>
        {affiliates ? (
          <p>
            Some pages contain affiliate links to {affiliateRetailers.join(" and ")}. If you buy
            through one of these links, {LEGAL.legalName} may earn a commission at no extra cost to
            you. Each page with affiliate links shows a disclosure directly above them. When you
            click an affiliate link, the retailer may use cookies or similar technology on its own
            website to credit the purchase to us, under its own privacy policy. We receive commission
            reports from the retailer, not your name, address, or payment details.
          </p>
        ) : (
          <p>
            The site does not currently contain affiliate links. If we add them (for example, links
            to books), each page with affiliate links will show a disclosure directly above them, and
            we will update this section before they go live.
          </p>
        )}

        <h2>Email you send us</h2>
        <p>
          If you use the <Link href="/contact">contact form</Link>, we receive your email address and
          whatever you include so we can reply, process a correction or privacy request, or keep an
          ordinary business record. Please do not send Social Security numbers, voter ID numbers,
          photos of ballots, or other sensitive identity documents. Messages are delivered through our
          email provider (Google), which processes messages under its own terms.
        </p>

        <h2 id="contact-form">Contact form (FormSubmit)</h2>
        <p>
          The contact form on the <Link href="/contact">contact page</Link> is processed by{" "}
          <a href={FORMSUBMIT_URL} rel="noopener noreferrer">FormSubmit</a> (formsubmit.co), a
          third-party form service. When you submit it, your name, email address, message, and the
          page you were reporting (if any) are sent to FormSubmit, which emails them to{" "}
          {LEGAL.legalName} so we can read and reply. FormSubmit may show a spam check
          (captcha) and processes submissions under its own{" "}
          <a href={FORMSUBMIT_PRIVACY} rel="noopener noreferrer">privacy policy</a>. We use what you
          send only to reply, handle a correction or privacy request, or keep an ordinary business
          record, and we never add you to a mailing list. The form posts to a FormSubmit alias, so
          the inbox address is not part of the form’s web address, and we use the message only to
          respond to you.
        </p>

        <h2>How we use information</h2>
        <ul>
          <li>To operate, secure, and fix the website</li>
          <li>To understand aggregate use of pages through Cloudflare Web Analytics</li>
          <li>To measure visits and page use through Google Analytics, subject to Consent Mode and your analytics choice</li>
          <li>To respond to messages you send</li>
          {tips && <li>To process, record, and if needed refund tips, and to keep required tax and accounting records</li>}
          <li>To send election updates to an email address you submitted for that purpose</li>
          <li>To comply with law or protect our rights where required</li>
        </ul>
        <p>
          We do not sell personal information, and we do not use information we collect ourselves
          for cross-context behavioral advertising (as that term is used in California law) or to
          profile you. Google AdSense may use cookies for ads on indexable pages. We do not
          make automated decisions about you.
        </p>

        <h2>Retention</h2>
        <p>
          We keep emails for as long as needed to respond and for ordinary business records, and we
          delete them when they are no longer needed.
          {tips ? " We keep tip records for as long as tax and accounting rules require (generally up to seven years)." : ""}
          {" "}
          We keep an election-update email address only while we may send those updates, and we
          remove it when you ask.{" "}
          Google keeps Google Analytics data under the retention setting in our Google Analytics
          account (no longer than 14 months for user-level data). Cloudflare and GitHub keep analytics and security logs, and Stripe keeps payment records,
          under their own retention practices; we do not hold copies of Cloudflare’s or GitHub’s logs.
        </p>

        <h2>Visitors in the European Economic Area and the United Kingdom</h2>
        <p>
          The site is published in the United States for a U.S. audience. If the EU or UK General
          Data Protection Regulation applies to you, {LEGAL.legalName} is the controller for any
          personal information we process. Our legal basis is our legitimate interest in operating,
          securing, and improving a free public information website and in answering messages you
          choose to send. For Google Analytics cookies in the EEA, the UK, and Switzerland, the
          legal basis is your consent. The Google tag still loads, with analytics storage denied,
          until you click Accept. You can withdraw that consent at any time through the Cookie
          choices link. Advertising consent in those regions is collected by Google’s AdSense
          Privacy &amp; messaging flow when that message is published, not by the analytics banner.
          {tips ? " For tips, the legal basis is processing needed to take your payment and to meet tax and accounting obligations." : ""}
          {" "}
          For election-night updates, the legal basis is your consent, which you can withdraw by
          asking us to remove your email address. Information is processed in the United States by
          us and by our service providers (Cloudflare, GitHub, FormSubmit for contact form messages
          and election-night update sign-ups, Google for analytics and email we
          receive
          {tips ? ", Stripe for tips" : ""}). Subject to the conditions in
          those laws, you may ask to access, correct, delete, or restrict our use of your personal
          information, object to our use of it, or receive a copy of it. You may also complain to
          your local data-protection authority, such as the UK Information Commissioner’s Office.
        </p>

        <h2>U.S. state privacy rights</h2>
        <p>
          Depending on where you live, state law may give you the right to know what personal
          information we have about you, to correct it, to delete it, and to opt out of its sale,
          sharing for targeted advertising, or profiling. We do not sell personal information for money.
          Outside the EEA, the UK, and Switzerland, AdSense advertising consent starts granted, and
          Google may use advertising cookies and personalized ads. The{" "}
          <CookieChoicesButton /> link controls Google Analytics only. A browser privacy signal such as
          Global Privacy Control is separate from the analytics choice stored in this browser. We will
          not treat you differently for exercising a privacy right.
        </p>

        <h2>How to make a privacy request</h2>
        <p>
          To ask us to delete personal information you sent us, use the{" "}
          <Link href="/contact">contact form</Link> and put “Privacy request” and “deletion” in the
          message, with enough detail for us to find the message or record. Use the same form for
          any other privacy request and tell us what you are asking for. Because we do not have accounts, we usually hold no
          personal information about visitors other than emails and contact form messages they have sent us
          {tips ? ", records of tips" : ""}
          , and email addresses submitted for election-night updates. We may need to
          confirm that a request comes from the person the information is about, and we will
          respond within the time the applicable law requires. Requests about Cloudflare’s,
          GitHub’s, Google’s, or Stripe’s own records may need to go to those companies.
        </p>

        <h2>Children</h2>
        <p>
          The site is a general-audience civic information resource. It is not directed to children
          under 13, and it is not targeted at children. We do not knowingly collect personal
          information from children under 13. If you believe a child under 13 has sent us personal
          information, use the <Link href="/contact">contact form</Link> and we will delete it.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If we change how the site handles information, for example by adding a new analytics
          tool, we will update this page before the change goes live and revise the “Last updated”
          date above.
        </p>

        <h2>Contact</h2>
        <p>
          {LEGAL.legalName}, {LEGAL.location}. Mailing address: {LEGAL.mailingAddress}.{" "}
          <Link href="/contact">Contact</Link>. See also the{" "}
          <Link href="/disclaimer">disclaimer</Link>, <Link href="/terms">terms of use</Link>, and{" "}
          <Link href="/advertising">advertising disclosure</Link>.
        </p>
        <CopyrightNotice />
      </div>
    </div>
  );
}
