/**
 * Upcoming primary coverage. Sources were read on December 29, 2026.
 * A date is stored only when an official election office or a cited statute
 * prints it, or when the row says the date is a party calendar and not a
 * state election-office date. Candidate names are stored only when an
 * official filing or certification list printed them. Otherwise the list
 * is pending.
 *
 * Each election has one permanent URL under /primaries/[slug]/. The page
 * stays out of the build and the sitemap until publishAfter, seven days
 * before election day. On election night the same URL is the results page.
 */

import { primaryIsPublished, publishAfterFor } from "../lib/primaryPublish";

export const PRIMARIES_CHECKED_ON = "December 29, 2026";

export const PRIMARIES_TITLE = "Upcoming primaries";

export const PRIMARIES_DESCRIPTION =
  "Upcoming US primaries, special-election primaries, and the early 2028 presidential calendar, each tied to an official source.";

if (PRIMARIES_DESCRIPTION.length > 160) {
  throw new Error(`Primaries description is ${PRIMARIES_DESCRIPTION.length} characters`);
}

export type PrimaryKind =
  | "statewide"
  | "municipal"
  | "special"
  | "presidential"
  | "runoff";

export type DateBasis = "official-calendar" | "statute" | "party-calendar" | "not-announced";

export type CandidateListStatus = "pending" | "filed" | "certified";

export type PrimarySource = {
  label: string;
  href: string;
};

export type PrimaryCandidate = {
  name: string;
  office: string;
  party?: string;
  status: string;
  filedOn?: string;
  ballotpedia?: string;
};

export type PrimaryElection = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  jurisdiction: string;
  kind: PrimaryKind;
  /** Election day, when an official source or statute prints one. */
  electionIso?: string;
  dateLabel: string;
  dateBasis: DateBasis;
  /** Seven days before electionIso. Absent when no election day is stored. */
  publishAfter?: string;
  candidateListStatus: CandidateListStatus;
  candidateNote: string;
  offices: string[];
  summary: string;
  candidates: PrimaryCandidate[];
  sources: PrimarySource[];
  resultsOffice: PrimarySource;
};

const CHECKED = PRIMARIES_CHECKED_ON;

function page(
  entry: Omit<PrimaryElection, "publishAfter" | "description"> & { description: string },
): PrimaryElection {
  if (entry.description.length > 160) {
    throw new Error(`${entry.slug} description is ${entry.description.length} characters`);
  }
  if (entry.sources.length === 0) {
    throw new Error(`${entry.slug} has no sources`);
  }
  const publishAfter = entry.electionIso ? publishAfterFor(entry.electionIso) : undefined;
  return { ...entry, publishAfter };
}

export const PRIMARIES: PrimaryElection[] = [
  page({
    slug: "la-special-legislative-primary-2027",
    title: "Louisiana special legislative primary, February 6, 2027",
    shortTitle: "Louisiana special legislative primary",
    description:
      "Louisiana special legislative primary on February 6, 2027, for seven legislative seats. Official date and qualifying dates. Candidate list pending.",
    jurisdiction: "Louisiana",
    kind: "special",
    electionIso: "2027-02-06",
    dateLabel: "Saturday, February 6, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Secretary of State prints qualifying for this primary on January 5-7, 2027. That period has not opened. The candidate list is pending. Names of people who have only announced a campaign are not listed.",
    offices: [
      "State Senator, 22nd Senatorial District",
      "State Representative, 22nd District",
      "State Representative, 61st District",
      "State Representative, 77th District",
      "State Representative, 94th District",
      "State Representative, 99th District",
      "State Representative, 103rd District",
    ],
    summary:
      "The Secretary of State lists Saturday, February 6, 2027 as the special legislative primary for State Senate District 22 and House Districts 22, 61, 77, 94, 99, and 103. The special legislative general is listed for March 13, 2027. Qualifying is January 5-7, 2027. Polls are listed as open from 7 a.m. to 8 p.m. The 2027 calendar says its dates are subject to change by the legislature.",
    candidates: [],
    sources: [
      {
        label: "Louisiana Secretary of State, election dates",
        href: "https://www.sos.la.gov/elections-voting/election-dates",
      },
      {
        label: "Louisiana Secretary of State, 2027 elections calendar, revised December 2026 (PDF)",
        href: "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
      },
    ],
    resultsOffice: {
      label: "Louisiana Secretary of State, election results",
      href: "https://voterportal.sos.la.gov/",
    },
  }),
  page({
    slug: "wi-spring-primary-2027",
    title: "Wisconsin spring primary, February 16, 2027, if required",
    shortTitle: "Wisconsin spring primary",
    description:
      "Wisconsin spring primary on February 16, 2027, if required. Official Wisconsin Elections Commission date. Candidate list pending.",
    jurisdiction: "Wisconsin",
    kind: "statewide",
    electionIso: "2027-02-16",
    dateLabel: "Tuesday, February 16, 2027, if required",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Wisconsin Elections Commission calendar prints the spring primary as held if required. An official candidate list for that primary was not stored on this page. The candidate list is pending.",
    offices: ["Spring primary offices, only where a primary is required"],
    summary:
      "The Wisconsin Elections Commission prints Tuesday, February 16, 2027 as the spring primary, if required, and cites Wis. Stat. § 6.86(1)(b), the third Tuesday in February. The spring election is printed for April 6, 2027. This page covers the primary date. It does not treat the April election as a primary.",
    candidates: [],
    sources: [
      {
        label: "Wisconsin Elections Commission, 2027 spring primary",
        href: "https://elections.wi.gov/event/2027-spring-primary",
      },
      {
        label: "Wisconsin Elections Commission, 2027 election events calendar (PDF)",
        href: "https://elections.wi.gov/sites/default/files/documents/2027%20Wisconsin%20Elections%20Calendar%20Landscape.pdf",
      },
    ],
    resultsOffice: {
      label: "Wisconsin Elections Commission",
      href: "https://elections.wi.gov/",
    },
  }),
  page({
    slug: "chicago-municipal-election-2027",
    title: "Chicago municipal election, February 23, 2027",
    shortTitle: "Chicago municipal election",
    description:
      "Chicago municipal election on February 23, 2027, including mayor. Official Board of Elections date and certified candidate list as of December 22, 2026.",
    jurisdiction: "Chicago, Illinois",
    kind: "municipal",
    electionIso: "2027-02-23",
    dateLabel: "Tuesday, February 23, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "certified",
    candidateNote:
      "The Chicago Board of Elections certified the ballot on December 17, 2026. The candidate list used here is the Board list with status as of December 22, 2026, at 3:30:26 p.m. The Board says the list will be updated if filings change. Names marked Removed on that list are omitted. A Challenged status is printed as the Board printed it. Alderperson and police-district rows are on the same list and are not reprinted here.",
    offices: ["Mayor", "City Clerk", "City Treasurer", "Alderperson", "Police District Council"],
    summary:
      "The Chicago Board of Elections lists Tuesday, February 23, 2027 as the municipal and alderperson election. Voters elect the mayor, city clerk, city treasurer, 50 alderpersons, and police district council members. The Illinois State Board of Elections lists February 23, 2027 as the next election and calls it the consolidated primary. Confirm any later Chicago election date with the Board.",
    candidates: [
      { name: "John Kelly", office: "Mayor", status: "Challenged" },
      { name: "Alexi Giannoulias", office: "Mayor", status: "Candidate" },
      { name: "Matt Brewer", office: "Mayor", status: "Candidate" },
      { name: "Willie L. Wilson", office: "Mayor", status: "Candidate" },
      { name: "Mike Quigley", office: "Mayor", status: "Candidate" },
      { name: "Brandon Johnson", office: "Mayor", status: "Challenged" },
      { name: "Susana A. Mendoza", office: "Mayor", status: "Candidate" },
      { name: "Lisa Nee", office: "Mayor", status: "Candidate" },
      { name: "William J. Quinlan", office: "Mayor", status: "Challenged" },
      { name: "Maria Pappas", office: "Mayor", status: "Candidate" },
      { name: "Joe Holberg", office: "Mayor", status: "Candidate" },
      { name: "Zoe X. Ma", office: "Mayor", status: "Challenged" },
      { name: "Danielle Carter-Walters", office: "Mayor", status: "Challenged" },
      { name: "George A. Cardenas", office: "Mayor", status: "Candidate" },
      { name: "Anna M. Valencia", office: "City Clerk", status: "Candidate" },
      { name: "Melissa Conyears-Ervin", office: "City Treasurer", status: "Candidate" },
      { name: "Bruce Leon", office: "City Treasurer", status: "Candidate" },
    ],
    sources: [
      {
        label: "Chicago Board of Elections, offices on the ballot",
        href: "https://chicagoelections.gov/offices-ballot",
      },
      {
        label: "Chicago Board of Elections, ballot certified December 17, 2026",
        href: "https://www.chicagoelections.gov/news/chicago-board-elections-has-certified-ballot-february-23-2027-municipal-election",
      },
      {
        label: "Chicago Board of Elections, candidates",
        href: "https://chicagoelections.gov/getting-ballot/candidates",
      },
      {
        label: "Chicago Board of Elections, candidate list, status as of December 22, 2026 (PDF)",
        href: "https://cboeprod.blob.core.usgovcloudapi.net/prod/2026-12/Candidate%20List_20261222-1.pdf",
      },
      {
        label: "Illinois State Board of Elections",
        href: "https://www.elections.il.gov/",
      },
    ],
    resultsOffice: {
      label: "Chicago Board of Elections",
      href: "https://chicagoelections.gov/",
    },
  }),
  page({
    slug: "jacksonville-first-election-2027",
    title: "Jacksonville first election, March 9, 2027",
    shortTitle: "Jacksonville first election",
    description:
      "Jacksonville first election on March 9, 2027, including mayor. Duval County Supervisor of Elections date. Candidate list pending until qualifying.",
    jurisdiction: "Jacksonville, Florida",
    kind: "municipal",
    electionIso: "2027-03-09",
    dateLabel: "Tuesday, March 9, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Duval County Supervisor of Elections mayor sheet prints qualifying from noon on January 11, 2027 through noon on January 15, 2027. That period has not opened. The candidate list is pending.",
    offices: ["Mayor", "Other unitary offices listed by the Supervisor of Elections"],
    summary:
      "The Duval County Supervisor of Elections prints March 9, 2027 as the City of Jacksonville Consolidated Government first election. The mayor information sheet prints Primary: March 09, 2027 and General: May 18, 2027. Qualifying is noon, January 11, 2027 through noon, January 15, 2027. Early voting for the first election is printed as TBD.",
    candidates: [],
    sources: [
      {
        label: "Duval County Supervisor of Elections, 2027 important dates and deadlines",
        href: "https://www.duvalelections.gov/361/2027-Important-Dates-and-Deadlines",
      },
      {
        label: "Duval County Supervisor of Elections, 2027 election information",
        href: "https://www.duvalelections.gov/345/2027-Election-Information",
      },
      {
        label: "Duval County Supervisor of Elections, election dates and deadlines",
        href: "https://www.duvalelections.gov/234/Election-Dates-Deadlines",
      },
    ],
    resultsOffice: {
      label: "Duval County Supervisor of Elections",
      href: "https://www.duvalelections.gov/",
    },
  }),
  page({
    slug: "la-bese-municipal-primary-2027",
    title: "Louisiana BESE party primary and municipal primary, April 17, 2027",
    shortTitle: "Louisiana BESE and municipal primary",
    description:
      "Louisiana BESE party primary and municipal primary on April 17, 2027. Official Secretary of State date. Candidate list pending.",
    jurisdiction: "Louisiana",
    kind: "statewide",
    electionIso: "2027-04-17",
    dateLabel: "Saturday, April 17, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Secretary of State prints qualifying for this primary on January 13-15, 2027. That period has not opened. The candidate list is pending.",
    offices: ["Board of Elementary and Secondary Education", "Municipal offices on the municipal primary"],
    summary:
      "The Secretary of State lists Saturday, April 17, 2027 as the BESE party primary and municipal primary. Qualifying is January 13-15, 2027. The second party primary and municipal general are listed for May 29, 2027. The 2027 calendar says its dates are subject to change by the legislature.",
    candidates: [],
    sources: [
      {
        label: "Louisiana Secretary of State, election dates",
        href: "https://www.sos.la.gov/elections-voting/election-dates",
      },
      {
        label: "Louisiana Secretary of State, 2027 elections calendar, revised December 2026 (PDF)",
        href: "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
      },
    ],
    resultsOffice: {
      label: "Louisiana Secretary of State",
      href: "https://www.sos.la.gov/elections-voting/election-dates",
    },
  }),
  page({
    slug: "oh-primary-2027",
    title: "Ohio primary and special election, May 4, 2027",
    shortTitle: "Ohio primary",
    description:
      "Ohio primary and special election on May 4, 2027. Official Secretary of State calendar. Candidate list pending.",
    jurisdiction: "Ohio",
    kind: "statewide",
    electionIso: "2027-05-04",
    dateLabel: "Tuesday, May 4, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Ohio Secretary of State calendar prints a February 3, 2027 petition filing deadline for the May 4 primary. An official candidate list was not stored on this page. The candidate list is pending.",
    offices: ["Offices that appear on the May 4, 2027 primary or special election ballot"],
    summary:
      "The Ohio Secretary of State 2027 elections calendar prints Tuesday, May 4, 2027 as primary/special election day, with polls open from 6:30 a.m. to 7:30 p.m. The Secretary of State week-in-review for November 27, 2026 prints the same primary date. This is an odd-year primary. It is not a statewide governor primary.",
    candidates: [],
    sources: [
      {
        label: "Ohio Secretary of State, 2027 elections calendar (PDF)",
        href: "https://www.ohiosos.gov/assets/election-calendar-2027.pdf",
      },
      {
        label: "Ohio Secretary of State, week in review, November 27, 2026",
        href: "https://www.ohiosos.gov/office/media-center/categories/week-in-review/week-in-review-2026-11-27",
      },
    ],
    resultsOffice: {
      label: "Ohio Secretary of State, election results",
      href: "https://www.ohiosos.gov/elections/",
    },
  }),
  page({
    slug: "ky-primary-2027",
    title: "Kentucky primary, May 18, 2027",
    shortTitle: "Kentucky primary",
    description:
      "Kentucky primary on May 18, 2027, including governor. Official State Board of Elections date. Filed candidates listed; filing closes January 8, 2027.",
    jurisdiction: "Kentucky",
    kind: "statewide",
    electionIso: "2027-05-18",
    dateLabel: "Tuesday, May 18, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "filed",
    candidateNote:
      "Names below are people the Secretary of State filing search listed for the 2027 primary when those office pages were read on December 29, 2026. The filing deadline is January 8, 2027, at 4:00 p.m. local time. This is a filing list, not a certified ballot. Addresses and email addresses from the filing search are not reprinted.",
    offices: [
      "Governor and Lieutenant Governor",
      "Secretary of State",
      "Attorney General",
      "Auditor of Public Accounts",
      "State Treasurer",
      "Commissioner of Agriculture",
    ],
    summary:
      "The Kentucky State Board of Elections calendar prints Tuesday, May 18, 2027 as primary election day, the first Tuesday after the third Monday in May, and cites KRS 118.025(3). Poll hours are printed as 6 a.m. to 6 p.m. The Secretary of State filing packet says the office of governor and lieutenant governor will appear on the 2027 ballot. The general election is printed for November 2, 2027.",
    candidates: [
      { name: "Rick Allen Hardin", office: "Governor", party: "Republican", status: "Filed", filedOn: "November 4, 2026" },
      { name: "Brett Frederick St. Amand", office: "Governor", party: "Republican", status: "Filed", filedOn: "November 25, 2026" },
      { name: "James R. Comer", office: "Governor", party: "Republican", status: "Filed", filedOn: "November 30, 2026" },
      { name: "Charles \"Bruiser\" Martin", office: "Governor", party: "Republican", status: "Filed", filedOn: "December 7, 2026" },
      { name: "Forrest Lee Nugent", office: "Governor", party: "Republican", status: "Filed", filedOn: "December 14, 2026" },
      { name: "Joseph Hagen", office: "Governor", party: "Republican", status: "Filed", filedOn: "December 23, 2026" },
      { name: "Jacqueline Coleman", office: "Governor", party: "Democratic", status: "Filed", filedOn: "December 28, 2026" },
      { name: "Jack Whitfield", office: "Secretary of State", party: "Republican", status: "Filed", filedOn: "November 30, 2026" },
      { name: "Nick Wilson", office: "Secretary of State", party: "Republican", status: "Filed", filedOn: "December 10, 2026" },
      { name: "Mike Harmon", office: "Secretary of State", party: "Republican", status: "Filed", filedOn: "December 21, 2026" },
      { name: "Brad Holsclaw", office: "Secretary of State", party: "Republican", status: "Filed", filedOn: "December 28, 2026" },
      { name: "Russell Coleman", office: "Attorney General", party: "Republican", status: "Filed", filedOn: "November 30, 2026" },
      { name: "Allison Ball", office: "Auditor of Public Accounts", party: "Republican", status: "Filed", filedOn: "November 30, 2026" },
      { name: "Mark H. Metcalf", office: "State Treasurer", party: "Republican", status: "Filed", filedOn: "November 30, 2026" },
      { name: "Jonathan Shell", office: "Commissioner of Agriculture", party: "Republican", status: "Filed", filedOn: "November 30, 2026" },
    ],
    sources: [
      {
        label: "Kentucky State Board of Elections, 2027 election calendar (PDF)",
        href: "https://elect.ky.gov/Resources/Documents/2027%20Election%20Calendar.pdf",
      },
      {
        label: "Kentucky Secretary of State, governor and lieutenant governor primary filing packet (PDF)",
        href: "https://web.sos.ky.gov/CandidateFilingDocuments/Governor_RepublicanDemocraticPrimary.pdf",
      },
      {
        label: "Kentucky Secretary of State, 2027 primary candidate filings",
        href: "https://web.sos.ky.gov/CandidateFilings/",
      },
    ],
    resultsOffice: {
      label: "Kentucky State Board of Elections",
      href: "https://elect.ky.gov/",
    },
  }),
  page({
    slug: "pa-municipal-primary-2027",
    title: "Pennsylvania municipal primary, May 18, 2027",
    shortTitle: "Pennsylvania municipal primary",
    description:
      "Pennsylvania municipal primary on May 18, 2027, including Philadelphia mayor. Official Department of State date. Candidate list pending.",
    jurisdiction: "Pennsylvania",
    kind: "municipal",
    electionIso: "2027-05-18",
    dateLabel: "Tuesday, May 18, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Pennsylvania Department of State prints February 16, 2027 as the first day to circulate and file nomination petitions, and March 9, 2027 as the last day. That filing period has not opened. Campaign-finance or candidate-information forms are not treated as a primary ballot list. The candidate list is pending.",
    offices: ["Municipal offices on the May 18, 2027 primary, including Philadelphia mayor"],
    summary:
      "The Pennsylvania Department of State prints Tuesday, May 18, 2027 as the municipal primary, with polls open from 7:00 a.m. to 8:00 p.m. The municipal election is printed for November 2, 2027. Philadelphia’s City Commissioners list mayor as an office with elections in 2027. The Department of State page says all dates are subject to change without notice.",
    candidates: [],
    sources: [
      {
        label: "Pennsylvania Department of State, upcoming elections",
        href: "https://www.pa.gov/agencies/vote/elections/upcoming-elections",
      },
      {
        label: "Pennsylvania Department of State, 2027 municipal election calendar (PDF)",
        href: "https://www.pa.gov/content/dam/copapwp-pagov/en/dos/programs/voting-and-elections/running-for-office/2027/2027-election-calendar.pdf",
      },
      {
        label: "Philadelphia City Commissioners, running for office",
        href: "https://vote.phila.gov/candidates-campaigns/running-for-office/",
      },
    ],
    resultsOffice: {
      label: "Pennsylvania Department of State, election results",
      href: "https://www.electionreturns.pa.gov/",
    },
  }),
  page({
    slug: "nj-primary-2027",
    title: "New Jersey primary, June 8, 2027",
    shortTitle: "New Jersey primary",
    description:
      "New Jersey primary election on June 8, 2027. Official Division of Elections date. Candidate list pending until the petition deadline.",
    jurisdiction: "New Jersey",
    kind: "statewide",
    electionIso: "2027-06-08",
    dateLabel: "Tuesday, June 8, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Division of Elections primary timeline prints March 29 as the nomination-petition filing deadline for the primary, before 4:00 p.m. That deadline has not passed. The candidate list is pending.",
    offices: ["Democratic and Republican primary nominations for offices on the 2027 primary ballot"],
    summary:
      "The New Jersey Division of Elections voting FAQ, updated December 4, 2026, prints June 8, 2027 as the primary election. The 2027 primary timeline prints the same day as the Tuesday after the first Monday in June, citing N.J.S.A. 19:2-1 and 19:23-40. Early voting is printed for June 1-6, 2027. The timeline says that under current law the primary is held only for the Democratic and Republican parties. The general election is printed for November 2, 2027. The June primary is not a gubernatorial primary; the governor is not listed on that 2027 primary timeline as a statewide office.",
    candidates: [],
    sources: [
      {
        label: "New Jersey Division of Elections, voting FAQ",
        href: "https://nj.gov/state/elections/vote-faq.shtml",
      },
      {
        label: "New Jersey Division of Elections, 2027 primary election timeline (PDF)",
        href: "https://nj.gov/state/elections/assets/pdf/chrons/2027-chron-primary-election.pdf",
      },
    ],
    resultsOffice: {
      label: "New Jersey Division of Elections",
      href: "https://nj.gov/state/elections/",
    },
  }),
  page({
    slug: "va-primary-2027",
    title: "Virginia primary, June 15, 2027, if held",
    shortTitle: "Virginia primary",
    description:
      "Virginia primary on June 15, 2027, if held, ahead of the November 2 legislative election. Official Department of Elections schedule.",
    jurisdiction: "Virginia",
    kind: "statewide",
    electionIso: "2027-06-15",
    dateLabel: "June 15, 2027, if held",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Department of Elections schedule prints the June 15 line as a primary if held. An official candidate list for that primary was not stored on this page. The candidate list is pending.",
    offices: ["Senate of Virginia", "House of Delegates", "Local offices listed with the November 2, 2027 election"],
    summary:
      "The Virginia Department of Elections five-year schedule prints \"Primary if held: June 15\" in the column with the November 2 general election. That November 2 column is the 2027 column. The same column lists the Senate of Virginia and the House of Delegates, not governor. The schedule is marked revised February 2026. The Department’s upcoming-elections page, read December 29, 2026, lists March and April 2027 specials and the November 2, 2027 general election, and does not add a different June primary date.",
    candidates: [],
    sources: [
      {
        label: "Virginia Department of Elections, schedule of general elections 2026-2030 (PDF)",
        href: "https://www.elections.virginia.gov/media/boardpapers/calendar/Five_year_election_day_calendar-2026_2030.pdf",
      },
      {
        label: "Virginia Department of Elections, upcoming elections",
        href: "https://www.elections.virginia.gov/casting-a-ballot/calendars-schedules/upcoming-elections.html",
      },
    ],
    resultsOffice: {
      label: "Virginia Department of Elections",
      href: "https://www.elections.virginia.gov/",
    },
  }),
  page({
    slug: "ms-primary-2027",
    title: "Mississippi primary, August 3, 2027",
    shortTitle: "Mississippi primary",
    description:
      "Mississippi primary on August 3, 2027, including governor. Official Secretary of State calendar. Candidate list pending.",
    jurisdiction: "Mississippi",
    kind: "statewide",
    electionIso: "2027-08-03",
    dateLabel: "Tuesday, August 3, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Secretary of State candidate qualifying list page says it reflects candidates who have submitted qualifying papers. That page, read December 29, 2026, did not print a 2027 name list in the retrieved text. The candidate list is pending.",
    offices: [
      "Governor",
      "Lieutenant Governor",
      "Secretary of State",
      "Attorney General",
      "Other statewide offices named on the Secretary of State calendar",
      "State Senate and House",
    ],
    summary:
      "The Mississippi Secretary of State 2026-2027 election calendar lists August 3, 2027 as the primary election. The 2027 statewide offices it names include governor, lieutenant governor, secretary of state, attorney general, and the other statewide offices on that page, plus the state Senate and House. The 2027 elections calendar finalized December 9, 2026 prints August 3 as primary election day, with polls open from 7 a.m. to 7 p.m.",
    candidates: [],
    sources: [
      {
        label: "Mississippi Secretary of State, election calendar 2026-2027 (PDF)",
        href: "https://www.sos.ms.gov/sites/default/files/publications/Election%20Calendar_2026.pdf",
      },
      {
        label: "Mississippi Secretary of State, 2027 elections calendar, finalized December 9, 2026 (PDF)",
        href: "https://www.sos.ms.gov/content/documents/elections/2027%20Elections%20Calendar%20final.12.9.2026.pdf",
      },
      {
        label: "Mississippi Secretary of State, candidate qualifying list",
        href: "https://www.sos.ms.gov/elections-voting/candidate-qualifying-list",
      },
    ],
    resultsOffice: {
      label: "Mississippi Secretary of State, election results",
      href: "https://www.sos.ms.gov/elections-voting",
    },
  }),
  page({
    slug: "ms-primary-runoff-2027",
    title: "Mississippi primary runoff, August 31, 2027",
    shortTitle: "Mississippi primary runoff",
    description:
      "Mississippi primary runoff on August 31, 2027, if needed after the August 3 primary. Official Secretary of State calendar.",
    jurisdiction: "Mississippi",
    kind: "runoff",
    electionIso: "2027-08-31",
    dateLabel: "Tuesday, August 31, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "A runoff candidate list depends on the August 3 primary. The candidate list is pending.",
    offices: ["Offices that require a primary runoff after August 3, 2027"],
    summary:
      "The Secretary of State calendar lists August 31, 2027 as the primary runoff election for the 2027 offices on that calendar, including governor. This is a separate election from the August 3 primary, with its own permanent URL.",
    candidates: [],
    sources: [
      {
        label: "Mississippi Secretary of State, election calendar 2026-2027 (PDF)",
        href: "https://www.sos.ms.gov/sites/default/files/publications/Election%20Calendar_2026.pdf",
      },
    ],
    resultsOffice: {
      label: "Mississippi Secretary of State, election results",
      href: "https://www.sos.ms.gov/elections-voting",
    },
  }),
  page({
    slug: "la-gubernatorial-primary-2027",
    title: "Louisiana gubernatorial primary, October 9, 2027",
    shortTitle: "Louisiana gubernatorial primary",
    description:
      "Louisiana gubernatorial primary on October 9, 2027. Official Secretary of State calendar. Candidate list pending until August qualifying.",
    jurisdiction: "Louisiana",
    kind: "statewide",
    electionIso: "2027-10-09",
    dateLabel: "Saturday, October 9, 2027",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "The Secretary of State prints qualifying for the gubernatorial primary on August 3-5, 2027. The candidate list is pending.",
    offices: ["Governor", "Other offices on the October 9, 2027 ballot, including the BESE general"],
    summary:
      "The Secretary of State election-dates page lists Saturday, October 9, 2027 as the gubernatorial primary and BESE general. Qualifying is August 3-5, 2027. The 2027 calendar, revised December 2026, prints the same October 9 date and says that election date was advanced one week under R.S. 18:402(A). The calendar says its dates are subject to change by the legislature. The gubernatorial general is listed for November 20, 2027.",
    candidates: [],
    sources: [
      {
        label: "Louisiana Secretary of State, election dates",
        href: "https://www.sos.la.gov/elections-voting/election-dates",
      },
      {
        label: "Louisiana Secretary of State, 2027 elections calendar, revised December 2026 (PDF)",
        href: "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
      },
    ],
    resultsOffice: {
      label: "Louisiana Secretary of State",
      href: "https://www.sos.la.gov/elections-voting/election-dates",
    },
  }),
  page({
    slug: "nv-presidential-primary-2028",
    title: "Nevada presidential preference primary, February 1, 2028",
    shortTitle: "Nevada presidential primary",
    description:
      "Nevada presidential preference primary on the first Tuesday in February 2028, set by NRS 298.650. Candidate list pending.",
    jurisdiction: "Nevada",
    kind: "presidential",
    electionIso: "2028-02-01",
    dateLabel: "Tuesday, February 1, 2028",
    dateBasis: "statute",
    candidateListStatus: "pending",
    candidateNote:
      "Nevada has not published a 2028 presidential candidate list on the pages read for this calendar. The candidate list is pending.",
    offices: ["Presidential preference primary"],
    summary:
      "NRS 298.650 says a presidential preference primary election must be held for all major political parties on the first Tuesday in February of each presidential election year, unless the statute’s exception applies. In 2028 that Tuesday is February 1. The Democratic National Committee’s August 15, 2026 early-window release also lists Nevada on February 1, 2028. The statute is the state date. The party release is not a substitute for a Secretary of State calendar.",
    candidates: [],
    sources: [
      {
        label: "Nevada Revised Statutes § 298.650",
        href: "https://www.leg.state.nv.us/nrs/nrs-298.html",
      },
      {
        label: "Nevada Secretary of State, elections FAQ",
        href: "https://www.nvsos.gov/sos/sos-information/office-facts/faqs-all-division/elections",
      },
    ],
    resultsOffice: {
      label: "Nevada Secretary of State, elections",
      href: "https://www.nvsos.gov/",
    },
  }),
  page({
    slug: "mi-presidential-primary-2028",
    title: "Michigan presidential primary, February 22, 2028",
    shortTitle: "Michigan presidential primary",
    description:
      "Michigan presidential primary on the fourth Tuesday in February 2028, set by MCL 168.613a. Candidate list pending.",
    jurisdiction: "Michigan",
    kind: "presidential",
    electionIso: "2028-02-22",
    dateLabel: "Tuesday, February 22, 2028",
    dateBasis: "statute",
    candidateListStatus: "pending",
    candidateNote:
      "Michigan has not published a 2028 presidential candidate list on the pages read for this calendar. The candidate list is pending.",
    offices: ["Presidential primary"],
    summary:
      "MCL 168.613a says a statewide presidential primary election must be conducted on the fourth Tuesday in February in each presidential election year after 2024. In 2028 that Tuesday is February 22. The Democratic National Committee’s August 15, 2026 early-window release also lists Michigan on February 22, 2028. The statute is the state date.",
    candidates: [],
    sources: [
      {
        label: "Michigan Compiled Laws § 168.613a",
        href: "https://legislature.mi.gov/Laws/MCL?objectName=MCL-168-613A",
      },
    ],
    resultsOffice: {
      label: "Michigan Secretary of State, elections",
      href: "https://www.michigan.gov/sos/elections",
    },
  }),
  page({
    slug: "va-presidential-primary-2028",
    title: "Virginia presidential primary, March 7, 2028, if held",
    shortTitle: "Virginia presidential primary",
    description:
      "Virginia Department of Elections schedule prints a presidential primary on March 7, 2028, if held. The DNC date is listed separately and is not the state date.",
    jurisdiction: "Virginia",
    kind: "presidential",
    electionIso: "2028-03-07",
    dateLabel: "March 7, 2028, if held",
    dateBasis: "official-calendar",
    candidateListStatus: "pending",
    candidateNote:
      "Virginia has not published a 2028 presidential candidate list on the pages read for this calendar. The candidate list is pending.",
    offices: ["Presidential primary, if held"],
    summary:
      "In the 2028 column, the Virginia Department of Elections schedule prints \"Presidential Primary (if held: March 7).\" The Democratic National Committee’s August 15, 2026 release lists Virginia on February 29, 2028. That party date is not the date the Department printed. This page uses the Department date and marks the contest as held only if held.",
    candidates: [],
    sources: [
      {
        label: "Virginia Department of Elections, schedule of general elections 2026-2030 (PDF)",
        href: "https://www.elections.virginia.gov/media/boardpapers/calendar/Five_year_election_day_calendar-2026_2030.pdf",
      },
    ],
    resultsOffice: {
      label: "Virginia Department of Elections",
      href: "https://www.elections.virginia.gov/",
    },
  }),
];

/** Calendar rows that are not yet a publishable election-office date. */
export type PrimaryCalendarNote = {
  id: string;
  dateLabel: string;
  jurisdiction: string;
  office: string;
  detail: string;
  dateBasis: DateBasis;
  sources: PrimarySource[];
};

export const PRIMARY_CALENDAR_NOTES: PrimaryCalendarNote[] = [
  {
    id: "sc-dem-2028",
    dateLabel: "January 22, 2028, Democratic Party calendar",
    jurisdiction: "South Carolina",
    office: "Democratic presidential primary",
    detail:
      "The Democratic National Committee release of August 15, 2026 lists South Carolina on January 22, 2028. The South Carolina Election Commission had not printed a 2028 presidential primary date on the pages checked for this calendar. This line is a party date, not a state election-office date.",
    dateBasis: "party-calendar",
    sources: [
      {
        label: "South Carolina Election Commission",
        href: "https://www.scvotes.gov/",
      },
      {
        label: "Democratic National Committee, 2028 early-window release, August 15, 2026",
        href: "https://democrats.org/dnc-votes-to-officially-select-early-states-for-2028-democratic-presidential-nominating-calendar/",
      },
    ],
  },
  {
    id: "nh-2028",
    dateLabel: "Not yet set by the Secretary of State",
    jurisdiction: "New Hampshire",
    office: "Presidential primary",
    detail:
      "RSA 653:9 says the presidential primary is held on the second Tuesday in March, or on a date selected by the secretary of state that is seven days or more before any other state holds a similar election, whichever is earlier. The Democratic National Committee lists New Hampshire on February 8, 2028. No Secretary of State announcement setting the 2028 date was found. The date is not filled in from the party calendar.",
    dateBasis: "not-announced",
    sources: [
      {
        label: "New Hampshire RSA 653:9",
        href: "https://www.gencourt.state.nh.us/rsa/html/LXIII/653/653-9.htm",
      },
      {
        label: "New Hampshire Secretary of State, elections",
        href: "https://www.sos.nh.gov/elections",
      },
    ],
  },
  {
    id: "nm-2028",
    dateLabel: "Party date February 15, 2028; state date not confirmed",
    jurisdiction: "New Mexico",
    office: "Presidential primary",
    detail:
      "The Democratic National Committee lists New Mexico on February 15, 2028. A state election-office page printing that February date was not found. This line does not treat the party date as the official state primary date.",
    dateBasis: "party-calendar",
    sources: [
      {
        label: "New Mexico Secretary of State",
        href: "https://www.sos.nm.gov/",
      },
      {
        label: "Democratic National Committee, 2028 early-window release, August 15, 2026",
        href: "https://democrats.org/dnc-votes-to-officially-select-early-states-for-2028-democratic-presidential-nominating-calendar/",
      },
    ],
  },
  {
    id: "ia-caucus-2028",
    dateLabel: "Not yet announced",
    jurisdiction: "Iowa",
    office: "Presidential caucuses",
    detail:
      "The Iowa Secretary of State has said the office has no official role in the Iowa caucuses and that the parties run them. No 2028 caucus date from the Iowa Republican Party or the Iowa Democratic Party was stored here. The Republican National Committee kept Iowa first in its early-state order and did not publish a date in the statements checked for this calendar.",
    dateBasis: "not-announced",
    sources: [
      {
        label: "Iowa Secretary of State, office statement on the Iowa caucuses",
        href: "https://sos.iowa.gov/news-resources/office-statement-secretary-pate-regarding-iowa-caucuses",
      },
    ],
  },
  {
    id: "fec-specials-undated",
    dateLabel: "Not yet announced",
    jurisdiction: "United States",
    office: "Congressional special-election primaries still listed as TBD",
    detail:
      "The FEC dates-and-deadlines page still lists a Florida 20th Congressional District special primary as TBD and a Texas 23rd Congressional District special general as TBD. No date is added here.",
    dateBasis: "not-announced",
    sources: [
      {
        label: "FEC, dates and deadlines",
        href: "https://www.fec.gov/help-candidates-and-committees/dates-and-deadlines/",
      },
    ],
  },
];

export const PRIMARY_DATE_BASIS_LABEL: Record<DateBasis, string> = {
  "official-calendar": "Official calendar",
  statute: "Set by statute",
  "party-calendar": "Party calendar, not a state election-office date",
  "not-announced": "Not yet announced",
};

export const CANDIDATE_LIST_LABEL: Record<CandidateListStatus, string> = {
  pending: "Candidate list pending",
  filed: "Official filings, not a closed certified list",
  certified: "Official certified list, subject to later updates",
};

export function primaryPath(slug: string): string {
  return `/primaries/${slug}`;
}

export function getPrimary(slug: string): PrimaryElection | undefined {
  return PRIMARIES.find((primary) => primary.slug === slug);
}

export function publishedPrimaries(now: Date = new Date()): PrimaryElection[] {
  return PRIMARIES.filter((primary) => primary.publishAfter && primaryIsPublished(primary.publishAfter, now));
}

export function primarySchedule() {
  return PRIMARIES.map((primary) => ({
    slug: primary.slug,
    url: primaryPath(primary.slug),
    electionIso: primary.electionIso ?? null,
    dateLabel: primary.dateLabel,
    publishAfter: primary.publishAfter ?? null,
    dateBasis: primary.dateBasis,
    candidateListStatus: primary.candidateListStatus,
    sources: primary.sources,
  }));
}

export function primariesByDate() {
  return [...PRIMARIES].sort((a, b) => (a.electionIso ?? "9999").localeCompare(b.electionIso ?? "9999"));
}

export { CHECKED as PRIMARIES_SOURCE_READ_ON };
