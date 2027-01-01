"use client";

import { useSearchParams } from "next/navigation";

const inputClass = "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-ink";

/** Prefills "what they want" from /quote/?want=... when linked from a product CTA. */
export function QuoteWantField({ defaultWant = "" }: { defaultWant?: string }) {
  const param = useSearchParams().get("want")?.trim() ?? "";
  const value = param.slice(0, 300) || defaultWant;
  return (
    <label className="block text-sm">
      <span className="font-medium text-ink">What they want</span>
      <input
        type="text"
        name="what_they_want"
        required
        maxLength={300}
        defaultValue={value}
        className={inputClass}
      />
    </label>
  );
}
