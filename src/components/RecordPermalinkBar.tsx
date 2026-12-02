import React, { useState } from 'react';
import { Link2, Quote, Check, Braces } from 'lucide-react';
import { citationJson, formatCitation, type RecordSummary } from '../lib/records';

interface Props {
  record: RecordSummary;
}

/**
 * Shown above every record page: the record's global ID, its permanent link,
 * and one-click citation (text or JSON). The citation always carries the data
 * status so demonstration records cannot be cited as verified fact.
 */
export const RecordPermalinkBar: React.FC<Props> = ({ record }) => {
  const [copied, setCopied] = useState<'link' | 'cite' | 'json' | null>(null);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const url = `${origin}${record.path}`;

  const copy = async (kind: 'link' | 'cite' | 'json') => {
    const text =
      kind === 'link'
        ? url
        : kind === 'cite'
          ? formatCitation(record, origin)
          : JSON.stringify(citationJson(record, origin), null, 2);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      window.prompt('Copy this text:', text);
    }
  };

  const isDemo = !/^Verified/i.test(record.dataStatus);

  return (
    <div className="bg-white border-b border-stone-200" role="region" aria-label="Record permanent link and citation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <span className="font-mono text-[#0A1D3B]" title="Global record ID used across the POWER civic hub">
          {record.globalId}
        </span>
        <span
          className={`font-mono px-1.5 py-0.5 rounded border ${
            isDemo ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}
        >
          {record.dataStatus}
        </span>
        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={() => copy('link')}
            className="inline-flex items-center gap-1 px-2 py-1 border border-stone-300 rounded hover:bg-stone-100"
            aria-label="Copy permanent link to this record"
          >
            {copied === 'link' ? <Check className="w-3.5 h-3.5" aria-hidden /> : <Link2 className="w-3.5 h-3.5" aria-hidden />}
            <span>{copied === 'link' ? 'Copied' : 'Permalink'}</span>
          </button>
          <button
            type="button"
            onClick={() => copy('cite')}
            className="inline-flex items-center gap-1 px-2 py-1 border border-stone-300 rounded hover:bg-stone-100"
            aria-label="Copy a citation for this record"
          >
            {copied === 'cite' ? <Check className="w-3.5 h-3.5" aria-hidden /> : <Quote className="w-3.5 h-3.5" aria-hidden />}
            <span>{copied === 'cite' ? 'Copied' : 'Cite'}</span>
          </button>
          <button
            type="button"
            onClick={() => copy('json')}
            className="inline-flex items-center gap-1 px-2 py-1 border border-stone-300 rounded hover:bg-stone-100"
            aria-label="Copy machine-readable citation JSON"
          >
            {copied === 'json' ? <Check className="w-3.5 h-3.5" aria-hidden /> : <Braces className="w-3.5 h-3.5" aria-hidden />}
            <span>{copied === 'json' ? 'Copied' : 'JSON'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
