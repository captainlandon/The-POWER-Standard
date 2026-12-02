import React, { useState } from 'react';
import { 
  AlertCircle, 
  Scale, 
  FileText, 
  DollarSign, 
  CheckCircle2, 
  BarChart3, 
  ShieldCheck,
  Users,
  MessageSquare,
  ChevronRight,
  Info
} from 'lucide-react';

export const AccountabilityChain: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  // Canonical chain: eight links, with Evidence and correction as a layer under every link.
  // Examples are drawn from the DC housing reference case and describe what officials reported.
  const steps = [
    {
      label: 'Problem',
      sub: 'What is happening?',
      icon: <AlertCircle className="w-4 h-4" />,
      rule: 'Define the condition first',
      detail: 'Describe the public condition, who it affects, where, and according to which evidence, before evaluating any proposed solution.',
      example: 'DC framed housing affordability and uneven access as the problem. An independent baseline by area, income and tenure is still needed.'
    },
    {
      label: 'Authority',
      sub: 'Who can act?',
      icon: <Scale className="w-4 h-4" />,
      rule: 'Authority before accountability',
      detail: 'Establish what an office can do alone, jointly, conditionally or not at all. Never assign responsibility to an office that lacks the authority to act.',
      example: "Mayor's Order 2019-036 directed District agencies, including OP, DMPED and DHCD. Council, zoning and partner dependencies are mapped separately."
    },
    {
      label: 'Public actor',
      sub: 'Who holds the role?',
      icon: <Users className="w-4 h-4" />,
      rule: 'Tie records to an office term',
      detail: 'Connect the commitment to the person and office term responsible, using official directories and election records.',
      example: 'The commitment is linked to the executive office that issued the order and the term in which it was made.'
    },
    {
      label: 'Commitment',
      sub: 'What was promised?',
      icon: <FileText className="w-4 h-4" />,
      rule: 'Preserve the original words',
      detail: 'Record the exact undertaking and its date. Distinguish aspirations, targets and concrete plans, and never rewrite the original silently.',
      example: 'The 2019 goal: 36,000 new homes by 2025, including 12,000 affordable. The separately identified preservation need is tracked on its own.'
    },
    {
      label: 'Resources',
      sub: 'What was available?',
      icon: <DollarSign className="w-4 h-4" />,
      rule: 'Appropriation is not expenditure',
      detail: 'Separate proposed, authorized, appropriated, obligated and spent amounts. Each fiscal stage is its own event with its own evidence.',
      example: 'Early investment figures were proposals. Adopted budgets, actual spending and awards must be reconciled before computing cost per unit.'
    },
    {
      label: 'Implementation',
      sub: 'What was done?',
      icon: <CheckCircle2 className="w-4 h-4" />,
      rule: 'Promise is not implementation',
      detail: 'Track documented institutional steps: laws, orders, rules, awards, projects and hearings, including delays and blockers.',
      example: 'Program mechanisms are documented. Awards still need to be joined to project milestones, occupancy and affordability covenants.'
    },
    {
      label: 'Outcomes',
      sub: 'What changed?',
      icon: <BarChart3 className="w-4 h-4" />,
      rule: 'Outcome is not causation',
      detail: 'Report outputs and outcomes with their definitions, periods and denominators. A change that follows a policy is not proof the policy caused it.',
      example: 'The District reported 36,216 total homes in July 2024 and later reported reaching the affordable target in February 2026, after the 2025 date.'
    },
    {
      label: 'Participation',
      sub: 'What can happen next?',
      icon: <MessageSquare className="w-4 h-4" />,
      rule: 'Influence before participation',
      detail: 'Show what stage a decision is in, who decides, what remains open, and what happened after people took part.',
      example: 'Readers can challenge any claim in the case. A named reviewer responds, and accepted changes are published as a new version.'
    }
  ];

  return (
    <div className="bg-white border border-[#0A1D3B]/15 rounded-xl p-6 shadow-xs relative">
      {/* Top classical civic header */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5 pb-3 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#0A1D3B] uppercase tracking-wider">
            <span className="text-[#B38A3E]">★ ★ ★</span>
            <span>The Democratic Accountability Covenant</span>
          </div>
          <h3 className="text-xl font-serif font-black text-[#0A1D3B]">
            From public problem to public participation
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#596273] bg-[#FAF7F0] px-3 py-1 rounded border border-stone-200">
          <Info className="w-3.5 h-3.5 text-[#2457A7]" />
          <span>Select a link to see its rule and an example</span>
        </div>
      </div>

      {/* Progress / Step navigation buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        {steps.map((s, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-lg border text-left transition-all relative ${
                isActive
                  ? 'bg-[#0A1D3B] text-white border-[#0A1D3B] shadow-md ring-2 ring-[#B38A3E]/30'
                  : 'bg-[#FAF7F0] border-stone-200 text-[#17202A] hover:bg-stone-100 hover:border-stone-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-[#B38A3E]' : 'text-[#596273]'}`}>
                  0{idx + 1}
                </span>
                <span className={isActive ? 'text-[#B38A3E]' : 'text-[#2457A7]'}>
                  {s.icon}
                </span>
              </div>
              <div className="font-serif font-bold text-xs sm:text-sm tracking-tight">{s.label}</div>
              <div className={`text-[10px] truncate ${isActive ? 'text-stone-300' : 'text-[#596273]'}`}>
                {s.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Evidence and correction run under every link, not as a final step */}
      <div className="flex items-start gap-2 mb-6 rounded-lg border border-[#2457A7]/25 bg-[#EEF3FB] px-3 py-2 text-xs text-[#17202A]">
        <ShieldCheck className="w-4 h-4 text-[#2457A7] shrink-0 mt-0.5" aria-hidden="true" />
        <span><strong>Evidence and correction apply to every link.</strong> Each claim cites its source, states what that source does and does not establish, and can be challenged. Missing evidence stays marked as Unknown.</span>
      </div>

      {/* Step Detail Card */}
      <div className="bg-[#FAF7F0] border border-stone-200 rounded-lg p-5">
        <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
          <div className="flex items-center gap-2">
            <span className="bg-[#0A1D3B] text-[#FAF7F0] text-xs font-mono font-bold px-2 py-0.5 rounded border border-[#B38A3E]/40">
              {steps[activeStep].rule}
            </span>
            <span className="text-xs text-[#596273] font-mono">Link {activeStep + 1} of {steps.length}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
              className="px-2.5 py-1 text-xs border border-stone-300 rounded bg-white text-stone-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-100"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeStep === steps.length - 1}
              onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
              className="px-2.5 py-1 text-xs border border-stone-300 rounded bg-white text-stone-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-100 font-semibold"
            >
              Next link
            </button>
          </div>
        </div>

        <h4 className="text-base font-serif font-bold text-[#0A1D3B] mb-1">
          Link {activeStep + 1}: {steps[activeStep].label} — {steps[activeStep].sub}
        </h4>
        <p className="text-sm text-[#17202A] leading-relaxed mb-3">
          {steps[activeStep].detail}
        </p>

        <div className="bg-white border border-stone-200 p-3 rounded text-xs text-[#17202A] flex items-start gap-2">
          <span className="font-mono font-bold text-[#0A1D3B] uppercase shrink-0">DC reference case:</span>
          <span className="italic text-[#596273]">{steps[activeStep].example}</span>
        </div>
      </div>
    </div>
  );
};
