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
