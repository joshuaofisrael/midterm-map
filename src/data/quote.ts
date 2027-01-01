/**
 * FormSubmit alias for quote requests (tips, sponsorship, and other paid offers).
 * Payments are not taken on this site; the owner replies by email with a price quote.
 * Keep the inbox address out of this URL.
 */
export const QUOTE_FORMSUBMIT_ALIAS = "4497ee41a1200e746e967998473d21da";

export const QUOTE_FORM_ACTION = `https://formsubmit.co/${QUOTE_FORMSUBMIT_ALIAS}`;

/** Shared path for the quote request form. */
export const QUOTE_PATH = "/quote";

export const QUOTE_THANKS_PATH = "/quote/thanks";

/** Checkbox acknowledgement required on every quote request. */
export const QUOTE_ACK =
  "This is a quote request, not a purchase. No payment is taken on this site.";

/** Known product labels used to pre-fill the "what they want" field. */
export const QUOTE_WANTS = {
  tip: "Voluntary support (tip)",
  sponsorship: "Election-night sponsorship banner",
} as const;

export type QuoteWantKey = keyof typeof QUOTE_WANTS;

export function quoteHref(want?: string): string {
  if (!want?.trim()) return `${QUOTE_PATH}/`;
  return `${QUOTE_PATH}/?want=${encodeURIComponent(want.trim())}`;
}
