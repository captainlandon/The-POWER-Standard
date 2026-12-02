// Starter Source Spectrum catalog. Descriptions only: no outlet is rated, scored or ranked.
// Funding and ownership notes are limited to long-standing public facts and remain pending
// steward review before any public release. See docs/sources/SOURCE_SPECTRUM.md.
// @ts-ignore -- plain ESM module shared with node:test
import { SPECTRUM_CATEGORIES } from '../lib/sourceSpectrum.mjs';

export type SpectrumCategoryId =
  | 'primary-record' | 'wire' | 'national-commercial' | 'public-media' | 'independent'
  | 'international' | 'local' | 'trade' | 'stakeholder';

export type SpectrumFunding =
  | 'commercial' | 'public' | 'state' | 'nonprofit' | 'reader-funded' | 'cooperative'
  | 'government-record' | 'mixed' | 'unknown';

export interface SpectrumOutlet {
  id: string;
  name: string;
  category: SpectrumCategoryId;
  funding: SpectrumFunding;
  fundingNote?: string;
  url: string;
  classificationStatus: 'Pending steward review';
}

export interface SpectrumCategory {
  id: SpectrumCategoryId;
  label: string;
  question: string;
}

export const SPECTRUM_CATEGORY_LIST: SpectrumCategory[] = SPECTRUM_CATEGORIES as SpectrumCategory[];

const pending = 'Pending steward review' as const;

export const SPECTRUM_OUTLETS: SpectrumOutlet[] = [
  { id: 'congress-gov', name: 'Congress.gov', category: 'primary-record', funding: 'government-record', url: 'https://www.congress.gov/', classificationStatus: pending },
  { id: 'dc-lims', name: 'DC Council Legislative Information Management System', category: 'primary-record', funding: 'government-record', url: 'https://lims.dccouncil.gov/', classificationStatus: pending },
  { id: 'dc-register', name: 'DC Register', category: 'primary-record', funding: 'government-record', url: 'https://www.dcregs.dc.gov/', classificationStatus: pending },
  { id: 'dc-mayor', name: 'Office of the Mayor, District of Columbia', category: 'primary-record', funding: 'government-record', url: 'https://mayor.dc.gov/', classificationStatus: pending },
  { id: 'ap', name: 'Associated Press', category: 'wire', funding: 'cooperative', fundingNote: 'Not-for-profit news cooperative', url: 'https://apnews.com/', classificationStatus: pending },
  { id: 'reuters', name: 'Reuters', category: 'wire', funding: 'commercial', fundingNote: 'Owned by Thomson Reuters', url: 'https://www.reuters.com/', classificationStatus: pending },
  { id: 'fox-news', name: 'Fox News', category: 'national-commercial', funding: 'commercial', fundingNote: 'Owned by Fox Corporation', url: 'https://www.foxnews.com/', classificationStatus: pending },
  { id: 'cnn', name: 'CNN', category: 'national-commercial', funding: 'commercial', url: 'https://www.cnn.com/', classificationStatus: pending },
  { id: 'npr', name: 'NPR', category: 'public-media', funding: 'nonprofit', url: 'https://www.npr.org/', classificationStatus: pending },
  { id: 'status-coup', name: 'Status Coup News', category: 'independent', funding: 'reader-funded', fundingNote: 'Audience- and member-supported', url: 'https://statuscoup.com/', classificationStatus: pending },
  { id: 'democracy-now', name: 'Democracy Now!', category: 'independent', funding: 'reader-funded', fundingNote: 'Listener- and viewer-supported', url: 'https://www.democracynow.org/', classificationStatus: pending },
  { id: 'the-dispatch', name: 'The Dispatch', category: 'independent', funding: 'reader-funded', fundingNote: 'Subscriber-supported', url: 'https://thedispatch.com/', classificationStatus: pending },
  { id: 'al-jazeera', name: 'Al Jazeera English', category: 'international', funding: 'state', fundingNote: 'Funded by the State of Qatar', url: 'https://www.aljazeera.com/', classificationStatus: pending },
  { id: 'bbc', name: 'BBC News', category: 'international', funding: 'public', fundingNote: 'UK public broadcaster, funded mainly by the licence fee', url: 'https://www.bbc.com/news', classificationStatus: pending },
  { id: 'dw', name: 'Deutsche Welle', category: 'international', funding: 'state', fundingNote: 'German federal government-funded international broadcaster', url: 'https://www.dw.com/', classificationStatus: pending },
  { id: 'washington-informer', name: 'The Washington Informer', category: 'local', funding: 'commercial', fundingNote: 'Black-owned DC weekly', url: 'https://www.washingtoninformer.com/', classificationStatus: pending },
  { id: 'washington-city-paper', name: 'Washington City Paper', category: 'local', funding: 'mixed', url: 'https://washingtoncitypaper.com/', classificationStatus: pending },
  { id: 'roll-call', name: 'Roll Call', category: 'trade', funding: 'commercial', url: 'https://rollcall.com/', classificationStatus: pending },
  { id: 'senate-gov', name: 'U.S. Senate roll call votes', category: 'primary-record', funding: 'government-record', url: 'https://www.senate.gov/legislative/votes.htm', classificationStatus: pending },
  { id: 'house-clerk', name: 'Office of the Clerk, U.S. House', category: 'primary-record', funding: 'government-record', url: 'https://clerk.house.gov/', classificationStatus: pending },
  { id: 'cnbc', name: 'CNBC', category: 'national-commercial', funding: 'commercial', url: 'https://www.cnbc.com/', classificationStatus: pending },
  { id: 'cbs-news', name: 'CBS News', category: 'national-commercial', funding: 'commercial', url: 'https://www.cbsnews.com/', classificationStatus: pending },
  { id: 'forbes', name: 'Forbes (contributor)', category: 'national-commercial', funding: 'commercial', url: 'https://www.forbes.com/', classificationStatus: pending },
  { id: 'deseret-news', name: 'Deseret News', category: 'local', funding: 'commercial', fundingNote: 'Owned by a company affiliated with The Church of Jesus Christ of Latter-day Saints', url: 'https://www.deseret.com/', classificationStatus: pending },
  { id: 'enr', name: 'Engineering News-Record', category: 'trade', funding: 'commercial', url: 'https://www.enr.com/', classificationStatus: pending },
  { id: 'c2es', name: 'Center for Climate and Energy Solutions', category: 'stakeholder', funding: 'nonprofit', url: 'https://www.c2es.org/', classificationStatus: pending },
  { id: 'cpr', name: 'Center for Progressive Reform (legal scholars letter)', category: 'stakeholder', funding: 'nonprofit', url: 'https://progressivereform.org/', classificationStatus: pending },
];

export interface SpectrumIssueExample {
  issue: { id: string; title: string };
  note: string;
  coverage: { outletId: string; url: string; date: string; headline?: string; claims?: string[] }[];
}

// Reference example: the DC housing case. Only primary records already used by the
// case are listed. News coverage has not been collected, so every other category
// shows as a gap. That is deliberate: it shows the tool reporting what is missing.
export const SPECTRUM_EXAMPLE: SpectrumIssueExample = {
  issue: { id: 'dc-housing-36000-by-2025', title: 'DC housing: 36,000 new homes by 2025' },
  note: 'Reference case (POWER-compiled). News coverage not yet collected; gaps shown on purpose.',
  coverage: [
    { outletId: 'dc-mayor', url: 'https://planning.dc.gov/sites/default/files/dc/sites/op/page_content/attachments/Mayor%27s%20Order%20on%20Housing.pdf', date: '2019-05-10', headline: "Mayor's Order 2019-036: Housing Initiative" },
  ],
};

// BAAJA coverage collected December 2, 2026. A first pass, not a complete survey:
// wire, independent and international categories have not been collected yet and show
// as gaps. Claims are short paraphrases and are "reported, not established".
export const SPECTRUM_BAAJA: SpectrumIssueExample = {
  issue: { id: 'baaja-hr-2347', title: 'BAAJA (H.R. 2347) clears Congress' },
  note: 'First pass, collected December 2, 2026. Gaps are categories not yet collected, not proof of silence.',
  coverage: [
    { outletId: 'senate-gov', url: 'https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00270.htm', date: '2026-11-19', headline: 'Senate roll call 270: passage, 62–33', claims: ['Senate passed the bill 62–33'] },
    { outletId: 'house-clerk', url: 'https://clerk.house.gov/evs/2026/roll332.xml', date: '2026-12-01', headline: 'House roll call 332: concurrence, 249–176', claims: ['House passed the bill 249–176', '46 Democrats voted yes'] },
    { outletId: 'npr', url: 'https://www.npr.org/2026/12/01/nx-s1-6060144/house-permitting-reform-bill-baaja', date: '2026-12-01', headline: "House sends sweeping permitting bill that's split environmentalists to Trump's desk", claims: ['The bill scales back environmental protections', 'Environmentalists are split on the bill'] },
    { outletId: 'cnbc', url: 'https://www.cnbc.com/2026/12/01/baaja-permitting-bill-house-vote-trump.html', date: '2026-12-01', headline: 'BAAJA permitting bill speeds toward Trump\'s desk after House vote', claims: ['Tribes oppose the historic preservation changes'] },
    { outletId: 'cbs-news', url: 'https://www.cbsnews.com/news/baaja-bill-vote-permitting-reform-house/', date: '2026-12-01', headline: "What to know about the bipartisan permitting reform bill and why it's controversial", claims: ['150-day deadline for lawsuits under four environmental laws'] },
    { outletId: 'forbes', url: 'https://www.forbes.com/sites/davidblackmon/2026/12/01/baaja-storms-across-the-finish-line/', date: '2026-12-01', headline: 'BAAJA Storms Across The Finish Line', claims: ['150-day deadline for lawsuits under four environmental laws', 'Data centers drawing 20 MW or more pay incremental grid costs'] },
    { outletId: 'deseret-news', url: 'https://www.deseret.com/politics/2026/12/01/house-passes-major-permitting-reform-bill/', date: '2026-12-01', headline: "House passes bipartisan permitting reform package, sends bill to Trump's desk", claims: ['Democratic leaders urged a no vote, citing tribes and environmental groups'] },
    { outletId: 'enr', url: 'https://www.enr.com/articles/64422-congress-passes-landmark-project-permitting-reform-bill', date: '2026-12-01', headline: 'Congress Passes Landmark Project Permitting Reform Bill', claims: ['46 Democrats voted yes'] },
    { outletId: 'c2es', url: 'https://www.c2es.org/document/comprehensive-summary-of-the-bipartisan-american-affordability-and-jobs-act/', date: '2026-12-01', headline: 'Comprehensive summary of BAAJA', claims: ["The manager's amendment removed the 20 MW data-center threshold"] },
    { outletId: 'cpr', url: 'https://cpr-assets.s3.amazonaws.com/wp/uploads/2026/11/legal-scholars-baaja-senate-ltr-111626-update.pdf', date: '2026-11-13', headline: 'Legal scholars\' letter to Senators Whitehouse and Heinrich', claims: ['The bill limits suits to commenters who show direct harm'] },
  ],
};
