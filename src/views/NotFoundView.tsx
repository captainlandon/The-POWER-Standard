import React from 'react';

interface Props {
  onNavigate: (view: string, id?: string) => void;
}

/** Shown for unknown paths or record ids that do not exist. */
export const NotFoundView: React.FC<Props> = ({ onNavigate }) => (
  <section className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
    <h1 className="text-3xl font-serif font-black text-[#0A1D3B]">Record not found</h1>
    <p className="text-sm text-[#596273]">
      This address does not match a POWER record. It may have been mistyped, or the record may not exist yet.
      Unknown is a valid answer; a missing page is not evidence of anything.
    </p>
    <div className="flex justify-center gap-3 text-sm">
      <button type="button" onClick={() => onNavigate('home')} className="px-3 py-2 rounded bg-[#0A1D3B] text-white">
        Go to home
      </button>
      <button type="button" onClick={() => onNavigate('commitments')} className="px-3 py-2 rounded border border-stone-300">
        Browse commitments
      </button>
    </div>
  </section>
);
