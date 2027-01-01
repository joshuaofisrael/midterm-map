/**
 * Central monetization config for Map the Midterms.
 *
 * Every component reads from here and renders nothing when its value is empty,
 * so a feature turns on only when its id or URL is filled in below.
 * Rules: strictly nonpartisan, no campaign or PAC money, free tools only.
 * Paid offers (tips, sponsorship, and similar) are quote requests only; no
 * payment is taken on this site.
 */

/** When true, the support quote CTA (“Keep this map free”) is shown. */
export const SUPPORT_QUOTE_ENABLED = true;

export type EmailSignupConfig = {
  /** Provider display name, e.g. "Kit", "Buttondown", "MailerLite". Empty until configured. */
  provider: string;
  /** Provider privacy policy URL, shown in the privacy policy once configured. */
  providerPrivacyUrl: string;
  /**
   * Form POST action. Examples:
   *  Kit:        https://app.kit.com/forms/<FORM_ID>/subscriptions   (emailField "email_address")
   *  Buttondown: https://buttondown.com/api/emails/embed-subscribe/<USERNAME> (emailField "email")
   *  MailerLite: https://assets.mailerlite.com/jsonp/<ACCOUNT>/forms/<FORM_ID>/subscribe (emailField "fields[email]")
   * Empty string keeps the signup hidden everywhere.
   */
  action: string;
  /** Name attribute of the email input expected by the provider. */
  emailField: string;
  /** Extra hidden inputs the provider needs (e.g. Buttondown "embed": "1"). */
  hiddenFields: Record<string, string>;
};

/**
 * Unused. Election-night updates post to the FormSubmit alias in src/data/contact.ts.
 * Leave action empty so this config cannot collect a second list.
 */
export const EMAIL_SIGNUP: EmailSignupConfig = {
  provider: "",
  providerPrivacyUrl: "",
  action: "",
  emailField: "email",
  hiddenFields: {},
};

export type AffiliateConfig = {
  /** Amazon Associates (US) tracking tag, e.g. "mapthemidterms-20". Empty = no Amazon links. */
  amazonTag: string;
  /** Bookshop.org affiliate id (numeric). Empty = no Bookshop links. */
  bookshopId: string;
};

export const AFFILIATE: AffiliateConfig = {
  amazonTag: "",
  bookshopId: "",
};

/** @deprecated Prefer supportQuoteEnabled; kept for existing call sites. */
export const tipJarEnabled = (): boolean => SUPPORT_QUOTE_ENABLED;

export const supportQuoteEnabled = (): boolean => SUPPORT_QUOTE_ENABLED;
export const emailSignupEnabled = (): boolean => EMAIL_SIGNUP.action.trim().length > 0;
export const affiliateEnabled = (): boolean =>
  AFFILIATE.amazonTag.trim().length > 0 || AFFILIATE.bookshopId.trim().length > 0;
