import React from 'react';
import { CalendarClock, ExternalLink, FileCheck2, HelpCircle, Scale, Link2, AlertTriangle } from 'lucide-react';
import {
  BAAJA_CASE,
  BAAJA_CASE_SOURCES,
  BAAJA_OBLIGATIONS,
  BAAJA_AUTHORIZED_FUNDING,
  BAAJA_CONTESTED,
} from '../data/cases/baajaCase';
import { SPECTRUM_OUTLETS, SPECTRUM_BAAJA } from '../data/sourceSpectrum';
// @ts-ignore -- plain ESM modules shared with node:test
import { scheduleObligations } from '../lib/obligations.mjs';
// @ts-ignore -- plain ESM modules shared with node:test
import { buildCoverageMap } from '../lib/sourceSpectrum.mjs';

interface BaajaCaseViewProps {
  onNavigate: (view: string, id?: string) => void;
  onOpenEvidence: (id: string) => void;
}

const today = new Date().toISOString().slice(0, 10);

export const BaajaCaseView: React.FC<BaajaCaseViewProps> = ({ onOpenEvidence }) => {
  const obligations = scheduleObligations(BAAJA_OBLIGATIONS, BAAJA_CASE.enactmentDate, today);
  const spectrum = buildCoverageMap({ issue: SPECTRUM_BAAJA.issue, outlets: SPECTRUM_OUTLETS, coverage: SPECTRUM_BAAJA.coverage });
  const singleCategoryClaims = spectrum.claims.filter((c: any) => c.raisedByOneCategoryOnly);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="border-b border-stone-200 pb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-wider">
          <span className="px-2.5 py-1 rounded bg-amber-100 text-amber-900 border border-amber-300">{BAAJA_CASE.maturity}</span>
          <span className="px-2.5 py-1 rounded bg-blue-100 text-blue-900 border border-blue-300">POWER-Compiled</span>
          <span className="text-slate-500">Last reviewed {BAAJA_CASE.lastReviewed}</span>
        </div>
        <div className="max-w-4xl">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#B38A3E] mb-1">First federal accountability record</div>
          <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#0A1D3B]">{BAAJA_CASE.title}</h1>
          <p className="text-base text-[#596273] mt-3 leading-relaxed">{BAAJA_CASE.publicQuestion}</p>
        </div>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(window.location.href)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2457A7] hover:underline"
        >
          <Link2 className="w-3.5 h-3.5" aria-hidden="true" /> Copy link to this case
        </button>
      </header>

      <section className="bg-amber-50 border border-amber-300 rounded-2xl p-6" aria-labelledby="baaja-status">
        <div className="flex items-start gap-3">
          <CalendarClock className="w-6 h-6 text-amber-700 shrink-0" aria-hidden="true" />
          <div>
            <h2 id="baaja-status" className="font-serif text-xl font-black text-amber-950">Where it stands</h2>
            <p className="text-sm text-amber-950 leading-relaxed mt-2">{BAAJA_CASE.status}</p>
            <p className="text-xs text-amber-900/80 mt-3 border-t border-amber-200 pt-3">
              Vote totals come from the official roll calls. Provision details come from a secondary section-by-section summary and are being checked against the enrolled text.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="baaja-record" className="space-y-3">
        <h2 id="baaja-record" className="font-serif text-2xl font-black text-[#0A1D3B]">The official record</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {BAAJA_CASE_SOURCES.map((source) => (
            <article key={source.id} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase text-emerald-700">{source.publisher} · {source.sourceType}</div>
                  <h3 className="font-serif font-bold text-slate-900 mt-1">{source.title}</h3>
                </div>
                <FileCheck2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
              </div>
              <p className="text-xs text-slate-700">{source.claimAsPublished}</p>
              <p className="text-[11px] text-slate-500"><strong>Does not establish:</strong> {source.doesNotEstablish[0]}</p>
              <div className="flex gap-3">
                <button type="button" onClick={() => onOpenEvidence(source.id)} className="text-xs font-bold text-[#2457A7] hover:underline">Inspect evidence record</button>
                <a href={source.urlPlaceholder} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#0A1D3B]">
                  Source <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="baaja-obligations" className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <h2 id="baaja-obligations" className="font-serif text-2xl font-black text-[#0A1D3B]">What the law requires, and by when</h2>
        <p className="text-xs text-slate-600">Deadlines count from enactment and stay undated until the bill is signed. A passed deadline is not proof of failure: status changes only when someone records evidence.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200">
                <th className="py-2 pr-3">Section</th><th className="py-2 pr-3">Who</th><th className="py-2 pr-3">Duty</th><th className="py-2 pr-3">Due</th><th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {obligations.map((o: any) => (
                <tr key={o.id} className="border-b border-slate-100 align-top">
                  <td className="py-2 pr-3 font-mono">{o.section}</td>
                  <td className="py-2 pr-3">{o.actor}</td>
                  <td className="py-2 pr-3">{o.duty}</td>
                  <td className="py-2 pr-3 font-mono whitespace-nowrap">
                    {o.dueDate ?? (o.due.afterEnactment ? `${o.due.afterEnactment.amount} ${o.due.afterEnactment.unit} after enactment` : o.due.recurring)}
                  </td>
                  <td className="py-2"><span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px]">{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="baaja-funding" className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <h2 id="baaja-funding" className="font-serif text-xl font-black text-[#0A1D3B]">Money authorized, not yet appropriated</h2>
        <p className="text-xs text-slate-600">An authorization sets a ceiling. Money exists only when Congress appropriates it, so POWER tracks the two separately.</p>
        <ul className="text-xs space-y-1">
          {BAAJA_AUTHORIZED_FUNDING.map((f) => (
            <li key={f.section}><span className="font-mono">{f.section}</span> · {f.purpose}: <strong>{f.amount}</strong></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="baaja-contested" className="space-y-3">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-[#2457A7]" aria-hidden="true" />
          <h2 id="baaja-contested" className="font-serif text-2xl font-black text-[#0A1D3B]">What is in dispute</h2>
        </div>
        <p className="text-xs text-slate-600">Each side as its advocates put it, summarised from the coverage below. POWER does not decide between them.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BAAJA_CONTESTED.map((c) => (
            <article key={c.topic} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
              <h3 className="font-serif font-bold text-slate-900 text-base">{c.topic}</h3>
              <p className="text-slate-700">{c.provision}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="bg-slate-50 border border-slate-200 rounded p-2"><strong>Supporters say:</strong> {c.supporters}</div>
                <div className="bg-slate-50 border border-slate-200 rounded p-2"><strong>Critics say:</strong> {c.critics}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="baaja-spectrum" className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 id="baaja-spectrum" className="font-serif text-2xl font-black text-[#0A1D3B]">Source Spectrum: who covered it</h2>
        <p className="text-xs text-slate-600">{SPECTRUM_BAAJA.note} Outlets are described, never scored.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {spectrum.categories.map((c: any) => (
            <div key={c.id} className={`rounded-lg border p-3 text-xs ${c.gap ? 'border-dashed border-slate-300 bg-slate-50' : 'border-emerald-200 bg-emerald-50'}`}>
              <div className="font-bold text-slate-900">{c.label}</div>
              {c.gap ? (
                <div className="mt-1 font-mono text-[10px] text-slate-500">Gap: not yet collected</div>
              ) : (
                <ul className="mt-1 space-y-1">
                  {c.items.map((i: any) => (
                    <li key={i.url}>
                      <a href={i.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">{i.headline}</a>
                      <span className="text-slate-500"> · {i.outlet.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        {singleCategoryClaims.length > 0 && (
          <div className="border-t border-slate-200 pt-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <AlertTriangle className="w-4 h-4 text-amber-600" aria-hidden="true" /> Reported by only one kind of source
            </div>
            <ul className="mt-2 text-xs space-y-1">
              {singleCategoryClaims.map((c: any) => (
                <li key={c.claim}>{c.claim} <span className="text-slate-500">· {c.categories.join(', ')} · {c.status}</span></li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#2457A7]" aria-hidden="true" />
          <h2 className="font-serif text-xl font-black text-[#0A1D3B]">What remains unknown</h2>
        </div>
        <ul className="mt-3 space-y-2 text-xs text-slate-700">
          {BAAJA_CASE.unknowns.map((u) => (
            <li key={u} className="flex gap-2"><span className="text-[#B38A3E] font-bold">?</span><span>{u}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
};
