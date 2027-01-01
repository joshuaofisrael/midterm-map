import { Suspense } from "react";
import { QuoteWantField } from "@/components/QuoteWantField";
import {
  QUOTE_ACK,
  QUOTE_FORM_ACTION,
  QUOTE_THANKS_PATH,
} from "@/data/quote";
import { absoluteUrl, SITE } from "@/data/site";

const inputClass = "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-ink";

export function QuoteForm({ defaultWant = "" }: { defaultWant?: string }) {
  return (
    <form
      action={QUOTE_FORM_ACTION}
      method="POST"
      className="relative not-prose my-6 rounded-xl border border-line bg-paper-card p-5 shadow-card"
    >
      <input type="hidden" name="_subject" value={`${SITE.name} quote request`} />
      <input type="hidden" name="_next" value={absoluteUrl(QUOTE_THANKS_PATH)} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="Site" value={SITE.name} />
      {/* Honeypot: off-screen, ignored by people; FormSubmit drops the submission if it is filled. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className="grid gap-4">
        <label className="block text-sm">
          <span className="font-medium text-ink">Name</span>
          <input type="text" name="name" required maxLength={200} autoComplete="name" className={inputClass} />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-ink">Email</span>
          <input type="email" name="email" required maxLength={320} autoComplete="email" className={inputClass} />
        </label>
        <Suspense
          fallback={
            <label className="block text-sm">
              <span className="font-medium text-ink">What they want</span>
              <input
                type="text"
                name="what_they_want"
                required
                maxLength={300}
                defaultValue={defaultWant}
                className={inputClass}
              />
            </label>
          }
        >
          <QuoteWantField defaultWant={defaultWant} />
        </Suspense>
        <label className="block text-sm">
          <span className="font-medium text-ink">Details / notes</span>
          <textarea name="details" rows={5} maxLength={5000} className={inputClass} />
        </label>
        <label className="flex items-start gap-3 text-sm leading-6 text-ink">
          <input
            type="checkbox"
            name="quote_acknowledgement"
            value={QUOTE_ACK}
            required
            className="mt-1 h-4 w-4 shrink-0 rounded border-line"
          />
          <span>{QUOTE_ACK}</span>
        </label>
        <div>
          <button
            type="submit"
            className="rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
          >
            Request a quote
          </button>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink-muted">
        This is a quote request only. No payment is taken on this site. We reply by email with a
        quoted price and handle payment manually by invoice. FormSubmit emails the request to{" "}
        {SITE.name}. See the{" "}
        <a className="underline" href="/privacy/#quote-form">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
