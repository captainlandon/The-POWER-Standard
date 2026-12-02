import type { PowerCaseSource } from './dcHousingCase';

/**
 * BAAJA (H.R. 2347, 119th Congress): first federal POWER reference case.
 *
 * Research status: POWER-compiled draft, December 2, 2026. Roll-call figures were read
 * from the official House Clerk and Senate pages. Provision summaries and section numbers
 * come from a secondary section-by-section summary (C2ES) and must be checked against the
 * enrolled text before public release. Nothing here assesses whether the law is good or bad.
 */

const RETRIEVED = '2026-12-02';

const OFFICIAL = {
  sourceType: 'Primary',
  dataStatus: 'Partially Verified Record',
  isDemoData: false,
  epistemicStatus: 'Supported',
} as const;

const SECONDARY = {
  sourceType: 'Secondary',
  dataStatus: 'Partially Verified Record',
  isDemoData: false,
  epistemicStatus: 'Supported',
} as const;

export const BAAJA_CASE_SOURCES: PowerCaseSource[] = [
  {
    ...OFFICIAL,
    id: 'baaja-senate-roll-270',
    stage: 'Authority',
    title: 'Senate roll call vote 270: passage of H.R. 2347, as amended',
    claimType: 'Statement',
    evidentiaryStrength: 'Direct',
    publisher: 'United States Senate',
    publicationDate: '2026-11-19',
    retrievedDate: RETRIEVED,
    urlPlaceholder: 'https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00270.htm',
    locator: 'Vote 270, 119th Congress, 2nd Session, 9:30 PM',
    excerpt: 'On Passage of the Bill (H.R. 2347, as Amended). Bill Passed. Yea 62, Nay 33, Not Voting 5.',
    claimAsPublished: 'The Senate passed H.R. 2347 as amended, 62–33, with 5 not voting, on November 19, 2026.',
    supportsClaim: 'The Senate approved the BAAJA text that the House later accepted.',
    establishes: ['The Senate vote, its date and its totals.'],
    doesNotEstablish: ['What each provision does or how it will be implemented.', 'Why any senator voted as they did.'],
    methodologyNote: 'H.R. 2347 began as an unrelated tax bill; the Senate replaced its text with BAAJA (Capito amendment 6883, adopted in vote 267).',
  },
  {
    ...OFFICIAL,
    id: 'baaja-house-roll-332',
    stage: 'Authority',
    title: 'House roll call 332: motion to concur in the Senate amendment to H.R. 2347',
    claimType: 'Statement',
    evidentiaryStrength: 'Direct',
    publisher: 'Office of the Clerk, U.S. House of Representatives',
    publicationDate: '2026-12-01',
    retrievedDate: RETRIEVED,
    urlPlaceholder: 'https://clerk.house.gov/evs/2026/roll332.xml',
    locator: 'Roll 332, 5:53 PM',
    excerpt: 'Passed 249–176, 8 not voting. Republicans 202–11, Democrats 46–165, Independent 1–0.',
    claimAsPublished: 'The House accepted the Senate text 249–176 on December 1, 2026, clearing the bill for the President.',
    supportsClaim: 'Both chambers approved identical text; the bill awaits presidential action.',
    establishes: ['The House vote, its date, totals and party breakdown.'],
    doesNotEstablish: ['That the President has signed it.', 'Any effect of the law.'],
  },
  {
    ...OFFICIAL,
    id: 'baaja-rules-committee',
    stage: 'Plan',
    title: 'House Rules Committee: Senate amendment to H.R. 2347 and submitted amendments',
    claimType: 'Statement',
    evidentiaryStrength: 'Direct',
    publisher: 'House Committee on Rules',
    publicationDate: '2026-12-01',
    retrievedDate: RETRIEVED,
    urlPlaceholder: 'https://rules.house.gov/bill/119/hr-2347',
    excerpt: 'Official page for the Senate amendment text and amendments members proposed, including Tribal-exemption amendments to the historic preservation provisions.',
    claimAsPublished: 'Members proposed amendments to exempt Tribes from the bill\'s historic-preservation judicial-review limits; the House concurred without changes.',
    supportsClaim: 'Changes sought by some members, including on Tribal consultation, were not adopted.',
    establishes: ['That such amendments were submitted.'],
    doesNotEstablish: ['Why they were not made in order.'],
  },
  {
    ...SECONDARY,
    id: 'baaja-c2es-summary',
    stage: 'Plan',
    title: 'Comprehensive summary of the Bipartisan American Affordability and Jobs Act',
    claimType: 'Statement',
    evidentiaryStrength: 'Corroborative',
    publisher: 'Center for Climate and Energy Solutions (C2ES)',
    publicationDate: '2026-12-01',
    retrievedDate: RETRIEVED,
    urlPlaceholder: 'https://www.c2es.org/document/comprehensive-summary-of-the-bipartisan-american-affordability-and-jobs-act/',
    excerpt: 'Section-by-section summary of BAAJA (S. 5653, H.R. 2347), including review deadlines, judicial review, historic preservation and data-center cost provisions.',
    claimAsPublished: 'Source of the provision and deadline summaries in this case.',
    supportsClaim: 'Provides section references for the obligations POWER tracks.',
    establishes: ['How one policy organization summarised the provisions.'],
    doesNotEstablish: ['The enrolled text itself. Each section must be checked against it before public release.'],
    methodologyNote: 'C2ES advocates on climate policy. Its summary is used for structure, not for evaluation.',
  },
];

export type ObligationDue =
  | { afterEnactment: { amount: number; unit: 'days' | 'months' | 'years' } }
  | { fixedDate: string }
  | { recurring: string };

export interface BaajaObligation {
  id: string;
  section: string;
  actor: string;
  duty: string;
  due: ObligationDue;
  sourceId: string;
}

// Obligations with dated or recurring duties. Section numbers per C2ES; text check pending.
export const BAAJA_OBLIGATIONS: BaajaObligation[] = [
  { id: 'doe-transmission-study', section: '§2103', actor: 'Department of Energy', duty: 'Publish a national transmission study, then update it every three years.', due: { afterEnactment: { amount: 1, unit: 'years' } }, sourceId: 'baaja-c2es-summary' },
  { id: 'rto-planning-filings', section: '§2106', actor: 'Transmission organizations, filed with FERC', duty: 'Submit consolidated transmission planning processes, updated at least every two years.', due: { afterEnactment: { amount: 2, unit: 'years' } }, sourceId: 'baaja-c2es-summary' },
  { id: 'interior-geothermal-gold-book', section: '§2228', actor: 'Department of the Interior', duty: 'Publish an updated geothermal "Gold Book".', due: { afterEnactment: { amount: 1, unit: 'years' } }, sourceId: 'baaja-c2es-summary' },
  { id: 'epa-brownfields-guidance', section: '§1602', actor: 'Environmental Protection Agency', duty: 'Issue guidance for the reauthorized brownfields program.', due: { afterEnactment: { amount: 1, unit: 'years' } }, sourceId: 'baaja-c2es-summary' },
  { id: 'cwa-401-notice-window', section: '§1202', actor: 'State and Tribal water-quality certifying authorities', duty: 'Last day to add application requirements by a single written notice.', due: { fixedDate: '2027-12-31' }, sourceId: 'baaja-c2es-summary' },
  { id: 'agency-deadline-reports', section: '§1106', actor: 'Federal agencies, compiled by CEQ for Congress', duty: 'Report performance against environmental-review deadlines.', due: { recurring: 'Annually' }, sourceId: 'baaja-c2es-summary' },
  { id: 'enepa-progress', section: '§1121', actor: 'Federal agencies, reporting to CEQ and OMB', duty: 'Report progress on digital permitting and the ePermit portal, including public project status.', due: { recurring: 'At least twice a year' }, sourceId: 'baaja-c2es-summary' },
  { id: 'interior-preservation-reviews', section: '§2301', actor: 'Department of the Interior', duty: 'Evaluate state and Tribal historic preservation programs.', due: { recurring: 'At least every two years' }, sourceId: 'baaja-c2es-summary' },
  { id: 'ferc-computational-load-pricing', section: '§2107', actor: 'Federal Energy Regulatory Commission', duty: 'Revise transmission pricing so computational-load sites (data centers) pay embedded and incremental costs.', due: { recurring: 'No deadline found in summary' }, sourceId: 'baaja-c2es-summary' },
];

export interface BaajaFunding { section: string; purpose: string; amount: string }

export const BAAJA_AUTHORIZED_FUNDING: BaajaFunding[] = [
  { section: '§1121', purpose: 'NEPA digital tools', amount: '$5 million a year' },
  { section: '§1133', purpose: 'Permitting Improvement Fund', amount: '$20 million a year, FY2027–2033' },
  { section: '§1307', purpose: 'Endangered Species Act implementation', amount: '$150 million a year, FY2027–2031' },
  { section: '§1602', purpose: 'Brownfields programs', amount: '$200 million a year, FY2027–2031' },
  { section: '§2302', purpose: 'Historic Preservation Fund', amount: '$200 million a year, FY2027–2036' },
];

export interface ContestedProvision {
  topic: string;
  provision: string;
  supporters: string;
  critics: string;
}

// Each side stated as its advocates frame it. POWER does not adjudicate.
export const BAAJA_CONTESTED: ContestedProvision[] = [
  {
    topic: 'Lawsuits and remedies',
    provision: '150-day filing deadline for NEPA, Clean Water Act, Endangered Species Act and historic-preservation claims; plaintiffs must show direct harm; the usual NEPA remedy is remand without cancelling the permit.',
    supporters: 'Ends years of litigation delay and gives both clean-energy and fossil projects certainty.',
    critics: 'Shuts out communities that learn of harm late and weakens courts\' ability to stop unlawful projects.',
  },
  {
    topic: 'Historic preservation and Tribal consultation',
    provision: 'Narrows what counts as an "undertaking", lets agencies conclude review without agreement with consulting parties, and limits remedies.',
    supporters: 'Keeps consultation but adds deadlines so reviews conclude.',
    critics: 'Tribes and preservation groups say it weakens their voice over sacred and historic sites.',
  },
  {
    topic: 'Scope of environmental review',
    provision: 'New exclusions from NEPA, including upgrades within existing rights-of-way; state or Tribal reviews may substitute for federal review.',
    supporters: 'Speeds grid upgrades needed for renewables and reliability.',
    critics: 'Reduces public analysis and disclosure of environmental effects.',
  },
  {
    topic: 'Data centers and power bills',
    provision: 'Computational-load sites must pay embedded and incremental grid costs, with no retail incremental cost allocated to other customers.',
    supporters: 'Protects households from paying for data-center grid build-out.',
    critics: 'Enforcement depends on FERC and state rate cases; coverage disagrees on whether a 20 MW threshold applies.',
  },
];

export const BAAJA_CASE = {
  id: 'baaja-hr-2347',
  title: 'Bipartisan American Affordability and Jobs Act (BAAJA), H.R. 2347',
  jurisdiction: 'United States (federal)',
  participationStatus: 'POWER-Compiled' as const,
  maturity: 'Reference case (draft)',
  publicQuestion: 'What does the law require, of whom, by when, and what happens next?',
  status: 'Cleared Congress on December 1, 2026. Awaiting presidential action as of December 2, 2026.',
  enactmentDate: null as string | null,
  unknowns: [
    'Enactment date. Every "after enactment" deadline is undated until then.',
    'Whether each section number and deadline matches the enrolled text.',
    'Whether Congress appropriates the authorized amounts. Authorization is not appropriation.',
    'How agencies, FERC and states implement the data-center cost rules.',
    'Effects on project timelines, emissions, power prices, Tribal sites and communities. These need their own evidence over years.',
  ],
  lastReviewed: RETRIEVED,
};
