import { LegalHoldNotice } from "@/components/LegalHoldNotice";
import { CERTIFIED_2026, CERT_DEADLINES_2026, longDate } from "@/data/certification2026";
import type { WinnerRace } from "@/data/winners2026";

/** Official-only block shown when AP/Guardian results are held. */
export function ApResultsHeld({ race }: { race: WinnerRace }) {
  const cert = CERTIFIED_2026[race.state];
  const deadline = CERT_DEADLINES_2026[race.state];
  return (
    <div className="space-y-4">
      <LegalHoldNotice title="Associated Press race call and vote table on hold">
        <p>
          Map the Midterms previously displayed Associated Press race calls and unofficial vote
          counts imported from the Guardian&apos;s published AP results feed. No written
          republication license for that feed was found in this repository, so those copied outputs
          are withheld until rights are reviewed.
        </p>
        <p>
          This page stays live. Facts below are limited to the race label, the state election
          office results link, and any certification this site recorded from an official source.
        </p>
      </LegalHoldNotice>
      <section className="rounded-xl border border-line p-4 text-sm leading-6">
        <h2 className="font-serif text-xl font-semibold">{race.label}</h2>
        <p className="mt-2">
          Official results:{" "}
          <a className="font-medium text-navy underline" href={race.official.href} rel="noopener noreferrer">
            {race.official.label}
          </a>
          . Certified results are published by the {race.stateName} state election office, not by
          this site.
        </p>
        <p className="mt-2">
          <strong>Certification:</strong>{" "}
          {cert ? (
            <>
              {race.stateName} certified its 2026 general-election results on {longDate(cert.date)} (
              <a className="text-navy underline" href={cert.href} rel="noopener noreferrer">
                {cert.label}
              </a>
              ).
            </>
          ) : (
            <>
              Map the Midterms has not recorded a state certification for this race from an official
              election-office source yet.
              {deadline ? (
                <>
                  {" "}
                  A published certification date on record is {longDate(deadline.date)} (
                  <a className="text-navy underline" href={deadline.href} rel="noopener noreferrer">
                    {deadline.label}
                  </a>
                  ).
                </>
              ) : null}
            </>
          )}
        </p>
      </section>
    </div>
  );
}
