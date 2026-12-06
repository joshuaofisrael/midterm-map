"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DEADLINE_CATEGORY_LABEL, MARKER_NOTE, votingDeadlinesStateHref } from "@/data/deadlineLabels";
import type { DeadlineFact, OmittedDeadline, StateElectionDates } from "@/data/electionDates";
import type { StateCode } from "@/data/types";
import { deadlineReadsAsClosed, isoToday } from "@/data/votingArchive";
import { VotingArchiveNotice } from "@/components/VotingArchiveNotice";

type Timing = "upcoming" | "today" | "in-progress" | "passed";

function timingFor(fact: Pick<DeadlineFact, "startsOn" | "endsOn">, today: string): Timing | null {
  const { startsOn, endsOn } = fact;
  if (endsOn) {
    if (today > endsOn) return "passed";
    if (startsOn && today < startsOn) return "upcoming";
    if (startsOn && today >= startsOn && today <= endsOn) return "in-progress";
    if (today === endsOn) return "today";
    return "upcoming";
  }
  if (startsOn && today < startsOn) return "upcoming";
  return null;
}

const TIMING_LABEL: Record<Timing, string> = {
  upcoming: "Upcoming",
  today: "Deadline today",
  "in-progress": "In progress",
  passed: "Passed",
};

function timingClass(timing: Timing): string {
  if (timing === "passed") return "bg-paper-tint text-ink-muted";
  if (timing === "in-progress" || timing === "today") return "bg-navy text-white";
  return "bg-navy-soft text-navy-deep";
}

function displayTiming(fact: DeadlineFact, today: string): Timing | null {
  if (deadlineReadsAsClosed(fact, today)) return "passed";
  return timingFor(fact, today);
}

function DateStatus({ fact }: { fact: DeadlineFact }) {
  const [timing, setTiming] = useState<Timing | null>(() => displayTiming(fact, isoToday()));

  useEffect(() => {
    setTiming(displayTiming(fact, isoToday()));
  }, [fact]);

  if (!timing) return null;
  return (
    <span className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${timingClass(timing)}`}>
      {TIMING_LABEL[timing]}
    </span>
  );
}

function SourceLinks({ fact }: { fact: DeadlineFact }) {
  return (
    <p className="mt-1 text-xs leading-5 text-ink-soft">
      Source{fact.sources.length > 1 ? "s" : ""}:{" "}
      {fact.sources.map((source, index) => (
        <span key={source.href}>
          {index > 0 ? "; " : ""}
          <a className="text-navy underline" href={source.href} rel="noopener noreferrer">
            {source.label}
          </a>
        </span>
      ))}
    </p>
  );
}

function FactBlock({ fact }: { fact: DeadlineFact }) {
  const [passed, setPassed] = useState(() => deadlineReadsAsClosed(fact, isoToday()));

  useEffect(() => {
    const today = isoToday();
    setPassed(deadlineReadsAsClosed(fact, today) || displayTiming(fact, today) === "passed");
  }, [fact]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-semibold">{fact.label}</h3>
        <DateStatus fact={fact} />
      </div>
      <p className="mt-1 text-sm leading-6 text-ink-muted">{fact.text}</p>
      {fact.checkedOn && (
        <p className="mt-1 text-xs leading-5 text-ink-soft">Checked {fact.checkedOn}</p>
      )}
      {passed && fact.ifPassed && (
        <p className="mt-1 text-sm leading-6 text-ink">{fact.ifPassed}</p>
      )}
      <SourceLinks fact={fact} />
    </div>
  );
}

export function KeyDatesSection({
  stateCode,
  officeLabel,
  officeHref,
  dates,
}: {
  stateCode: StateCode;
  officeLabel: string;
  officeHref: string;
  dates: StateElectionDates;
}) {
  return (
    <section id="key-dates" className="scroll-mt-24 rounded-xl border border-line bg-paper-card p-5">
      <h2 className="font-serif text-2xl font-semibold">Archive of November 3, 2026 key dates</h2>
      <div className="mt-3">
        <VotingArchiveNotice checkedOn={dates.checkedOn} />
      </div>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-muted">
        Dates below are paraphrased from the official pages linked on each line.
        They were checked on {dates.checkedOn}.
        {dates.facts.some((fact) => fact.checkedOn) ? (
          <> A line that prints its own check date was not read again on {dates.checkedOn}. </>
        ) : null}{" "}
        {officeLabel} publishes later calendars. County voting hours vary. {MARKER_NOTE}
      </p>
      <div className="mt-5 space-y-5">
        {dates.facts.map((fact) => (
          <FactBlock key={fact.id} fact={fact} />
        ))}
        {dates.omitted.map((item) => (
          <OmittedBlock key={`${item.category}-${item.label}`} item={item} />
        ))}
      </div>
      <p className="mt-5 text-sm">
        <Link className="font-medium text-navy hover:underline" href={votingDeadlinesStateHref(stateCode)}>
          Compare with other states
        </Link>
        {" · "}
        <a
          className="font-medium text-navy hover:underline"
          href={officeHref}
          rel="noopener noreferrer"
        >
          {officeLabel}
        </a>
      </p>
    </section>
  );
}

function OmittedBlock({ item }: { item: OmittedDeadline }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{item.label}</h3>
      <p className="mt-1 text-sm leading-6 text-ink-muted">{item.text}</p>
    </div>
  );
}

function Cell({
  facts,
  omitted,
}: {
  facts: DeadlineFact[];
  omitted: OmittedDeadline[];
}) {
  if (facts.length === 0 && omitted.length === 0) {
    return <p className="text-sm text-ink-muted">Not listed.</p>;
  }
  return (
    <div className="space-y-3">
      {facts.map((fact) => (
        <FactBlock key={fact.id} fact={fact} />
      ))}
      {omitted.map((item) => (
        <OmittedBlock key={`${item.category}-${item.label}`} item={item} />
      ))}
    </div>
  );
}

export function VotingDeadlinesTable({
  rows,
}: {
  rows: { code: string; name: string; hubHref?: string; dates: StateElectionDates }[];
}) {
  const categories = ["registration", "early", "mail-request", "mail-return"] as const;

  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="min-w-[960px] w-full border-collapse text-left">
        <caption className="sr-only">
          Archive of November 3, 2026 registration, early voting, and mail ballot dates for {rows.length}{" "}
          states
        </caption>
        <thead className="bg-paper-tint">
          <tr>
            <th scope="col" className="sticky left-0 bg-paper-tint px-3 py-3 text-sm font-semibold">
              State
            </th>
            {categories.map((category) => (
              <th key={category} scope="col" className="min-w-[16rem] px-3 py-3 text-sm font-semibold">
                {DEADLINE_CATEGORY_LABEL[category]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ code, name, hubHref, dates }) => (
            <tr id={code} key={code} className="scroll-mt-24 border-t border-line align-top">
              <th scope="row" className="sticky left-0 bg-paper-card px-3 py-4 text-sm font-semibold">
                {hubHref ? (
                  <Link className="text-navy hover:underline" href={hubHref}>
                    {name}
                  </Link>
                ) : (
                  name
                )}
                <p className="mt-1 text-xs font-normal text-ink-soft">Checked {dates.checkedOn}</p>
              </th>
              {categories.map((category) => (
                <td key={category} className="px-3 py-4">
                  <Cell
                    facts={dates.facts.filter((fact) => fact.category === category)}
                    omitted={dates.omitted.filter((item) => item.category === category)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
