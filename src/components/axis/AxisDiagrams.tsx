import React, { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { AppIcon } from '../AppIcon';

/* =========================================================================
   PLACEHOLDER FRAME FOR NDA / UNRELEASED ARTIFACTS
   Never generates fake Axis AMC screens; clearly marks real-screen slots.
========================================================================= */
interface ArtifactPlaceholderProps {
  label: string;
  title: string;
  description: string;
}

export const ArtifactPlaceholder: React.FC<ArtifactPlaceholderProps> = ({
  label,
  title,
  description,
}) => {
  return (
    <figure className="flex flex-col gap-2.5">
      <div className="w-full aspect-[16/10] rounded-2xl bg-zinc-50 border border-dashed border-zinc-300 dark:bg-[#111114] dark:border-white/20 flex flex-col items-center justify-center p-6 sm:p-8 text-center">
        <div className="max-w-sm space-y-2.5">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-400">
            <AppIcon name="image" className="w-5 h-5" />
          </span>
          <div className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold">
            {label}
          </div>
          <p className="text-sm sm:text-base font-bold text-black dark:text-white leading-snug">
            {title}
          </p>
          <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-400 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
      <figcaption className="text-xs text-zinc-700 dark:text-zinc-400 flex flex-wrap items-center justify-between gap-2 px-1">
        <span>{title}</span>
        <span>Placeholder · NDA / pending asset</span>
      </figcaption>
    </figure>
  );
};

/* =========================================================================
   SECTION 02: ECOSYSTEM ARCHITECTURE DIAGRAM
========================================================================= */
type SegmentId = 'retail' | 'global' | 'distributors' | 'msme' | 'internal';

const SEGMENTS: {
  id: SegmentId;
  title: string;
  desc: string;
  icon: string;
}[] = [
  {
    id: 'retail',
    title: 'Retail and HNI Investors',
    desc: 'Investment discovery, portfolio management and investment journeys.',
    icon: 'groups',
  },
  {
    id: 'global',
    title: 'Global Customers',
    desc: 'Specialised investment services through dedicated experiences.',
    icon: 'public',
  },
  {
    id: 'distributors',
    title: 'Distributors',
    desc: 'Investor relationships and distribution-related activities.',
    icon: 'handshake',
  },
  {
    id: 'msme',
    title: 'MSMEs and Institutional Clients',
    desc: 'Business-oriented financial services and specialised offerings.',
    icon: 'domain',
  },
];

const DESTINATIONS: { name: string; connects: SegmentId[] }[] = [
  { name: 'Mutual Funds', connects: ['retail'] },
  { name: 'PMS & AIF', connects: ['retail'] },
  { name: 'GIFT City', connects: ['global'] },
  { name: 'MSME & Institutional', connects: ['msme'] },
  { name: 'Distributor Services', connects: ['distributors'] },
  { name: 'SIF & Goal-Based', connects: ['retail'] },
];

export const AxisEcosystemDiagram: React.FC = () => {
  const [activeSegment, setActiveSegment] = useState<SegmentId | null>(null);
  const isInternalActive = activeSegment === 'internal';

  return (
    <div className="w-full p-5 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-white/10">
        <div className="space-y-1">
          <div className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold">
            Ecosystem Architecture
          </div>
          <h4 className="text-lg sm:text-xl font-bold text-black dark:text-white tracking-tight">
            One discovery layer routing to dedicated vertical experiences
          </h4>
        </div>
        <span className="text-xs text-zinc-700 dark:text-zinc-400">
          Select an audience to highlight its path
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_auto_0.95fr_auto_1fr] gap-4 lg:gap-3 items-stretch">
        {/* Customer Segments */}
        <div className="flex flex-col gap-3">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-zinc-700 dark:text-zinc-400">
            Customer Segments
          </span>
          {SEGMENTS.map((seg) => {
            const isSelected = activeSegment === seg.id;
            const isDimmed = activeSegment !== null && !isSelected && !isInternalActive;
            return (
              <button
                key={seg.id}
                type="button"
                onClick={() => setActiveSegment(isSelected ? null : seg.id)}
                onMouseEnter={() => setActiveSegment(seg.id)}
                onMouseLeave={() => setActiveSegment(null)}
                aria-pressed={isSelected}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                  isSelected
                    ? 'bg-white border-rose-500/60 dark:bg-white/10 dark:border-rose-400/50 shadow-sm'
                    : isDimmed
                      ? 'bg-white/60 border-zinc-200/80 dark:bg-white/[0.02] dark:border-white/[0.06] opacity-55'
                      : 'bg-white border-zinc-200 dark:bg-white/5 dark:border-white/10 hover:border-rose-500/40 dark:hover:border-rose-400/30'
                }`}
              >
                <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <AppIcon name={seg.icon} className="w-4 h-4" />
                </div>
                <span className="space-y-1">
                  <span className="block text-sm font-bold text-black dark:text-white leading-tight">
                    {seg.title}
                  </span>
                  <span className="block text-xs sm:text-sm text-zinc-900 dark:text-zinc-300 leading-relaxed">
                    {seg.desc}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Arrow Connector */}
        <div className="hidden lg:flex items-center justify-center text-rose-800 dark:text-rose-400 px-1" aria-hidden="true">
          <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
        </div>
        <div className="flex lg:hidden items-center justify-center text-rose-800 dark:text-rose-400 py-0.5" aria-hidden="true">
          <ArrowDown className="w-4 h-4 shrink-0" strokeWidth={2} />
        </div>

        {/* Central Website & Navigation */}
        <div className="flex flex-col gap-3">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-zinc-700 dark:text-zinc-400">
            Discovery Layer
          </span>
          <div className="flex-1 p-5 rounded-xl bg-white border border-zinc-200 dark:bg-white/5 dark:border-white/10 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold">
                Central Website
              </div>
              <p className="text-base sm:text-lg font-bold text-black dark:text-white leading-snug">
                Axis AMC Website &amp; Shared Header Navigation
              </p>
              <p className="text-xs sm:text-sm text-zinc-900 dark:text-zinc-300 leading-relaxed">
                Brings multiple business verticals together so selecting a product routes users to its dedicated page or experience.
              </p>
            </div>
            <p className="pt-3 border-t border-zinc-200 dark:border-white/10 text-xs text-zinc-800 dark:text-zinc-400 leading-relaxed">
              Connected digital ecosystem — not a single application or assumed shared login.
            </p>
          </div>
        </div>

        {/* Arrow Connector */}
        <div className="hidden lg:flex items-center justify-center text-rose-800 dark:text-rose-400 px-1" aria-hidden="true">
          <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
        </div>
        <div className="flex lg:hidden items-center justify-center text-rose-800 dark:text-rose-400 py-0.5" aria-hidden="true">
          <ArrowDown className="w-4 h-4 shrink-0" strokeWidth={2} />
        </div>

        {/* Specialised Product Destinations */}
        <div className="flex flex-col gap-3">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-zinc-700 dark:text-zinc-400">
            Product Destinations
          </span>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {DESTINATIONS.map((dest) => {
              const highlighted =
                activeSegment === null ||
                isInternalActive ||
                dest.connects.includes(activeSegment);
              return (
                <div
                  key={dest.name}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all flex items-center justify-between gap-2 ${
                    activeSegment !== null && highlighted && !isInternalActive
                      ? 'bg-rose-50 border-rose-300 text-rose-950 dark:bg-rose-500/10 dark:border-rose-400/40 dark:text-rose-200'
                      : highlighted
                        ? 'bg-white border-zinc-200 text-zinc-950 dark:bg-white/5 dark:border-white/10 dark:text-white'
                        : 'bg-white/50 border-zinc-200/70 text-zinc-500 dark:bg-white/[0.02] dark:border-white/[0.05] dark:text-zinc-500 opacity-50'
                  }`}
                >
                  <span>{dest.name}</span>
                  <span className="text-[11px] font-normal text-zinc-700 dark:text-zinc-400">
                    Dedicated
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Internal Teams Operational Portals */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => setActiveSegment(isInternalActive ? null : 'internal')}
          onMouseEnter={() => setActiveSegment('internal')}
          onMouseLeave={() => setActiveSegment(null)}
          aria-pressed={isInternalActive}
          className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isInternalActive
              ? 'bg-white border-rose-500/60 dark:bg-white/10 dark:border-rose-400/50 shadow-sm'
              : 'bg-white border-zinc-200 dark:bg-white/5 dark:border-white/10 hover:border-rose-500/40 dark:hover:border-rose-400/30'
          }`}
        >
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
              <AppIcon name="corporate_fare" className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-bold text-black dark:text-white">
                Internal Teams — Dedicated RM &amp; Operations Portals
              </div>
              <p className="text-xs sm:text-sm text-zinc-900 dark:text-zinc-300 leading-relaxed max-w-2xl">
                Supporting Relationship Managers and operational teams in assisting customers and managing business processes across the ecosystem.
              </p>
            </div>
          </div>
          <span className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold whitespace-nowrap shrink-0">
            Connected Operations
          </span>
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   SECTION 03: OWNERSHIP DIAGRAM & DESIGN PROCESS FLOW
========================================================================= */
const DIRECT_OWNERSHIP = [
  'GIFT City',
  'MSME',
  'PMS',
  'AIF',
  'Mutual Funds: KYC, Investor Onboarding and Folio Creation',
];

const PROCESS_STEPS = [
  'Research & Audits',
  'Requirements & Journeys',
  'IA & User Flows',
  'Wireframes & UI',
  'Design Components',
  'Handoff & Reviews',
];

export const AxisOwnershipVisual: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px]">
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-4">
          <div className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold">
            Direct Ownership
          </div>
          <ul className="space-y-2.5 text-sm sm:text-base text-zinc-950 dark:text-zinc-200">
            {DIRECT_OWNERSHIP.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-widest text-zinc-700 dark:text-zinc-400 font-semibold">
              Additional Contributions
            </div>
            <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
              Contributed selected screens across other modules to support delivery alongside product and design teams.
            </p>
          </div>
          <p className="pt-3 border-t border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-800 dark:text-zinc-400 leading-relaxed">
            Individual contributor within an Agile cross-functional team — distinct from owning the entire Axis AMC digital ecosystem.
          </p>
        </div>
      </div>

      {/* Compact Design Process Flow — exact match to Q-Fund & Engineering Intelligence */}
      <div className="p-4 sm:p-5 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 max-w-[900px]">
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-semibold text-black dark:text-white">
          {PROCESS_STEPS.map((step, index) => (
            <React.Fragment key={step}>
              <span className="px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-950 dark:bg-white/5 dark:border-white/10 dark:text-zinc-200 font-medium">
                {step}
              </span>
              {index < PROCESS_STEPS.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-rose-800 dark:text-rose-400 shrink-0" strokeWidth={2} aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SECTION 04: INVESTOR JOURNEY STEP FLOW (KYC, ONBOARDING, FOLIO)
========================================================================= */
const JOURNEY_STAGES = [
  {
    step: '01',
    title: 'Entry & Investor Type',
    focus: 'Tailored paths for different investor profiles',
    detail: 'Structured early choices so individuals and specialised investor categories only see the steps relevant to them.',
  },
  {
    step: '02',
    title: 'KYC & Identity',
    focus: 'Clear step-by-step verification',
    detail: 'Broken into manageable stages with plain-language guidance so investors always know what is required next.',
  },
  {
    step: '03',
    title: 'Forms & Validation',
    focus: 'Clear inputs, inline checks and error states',
    detail: 'Designed focused form layouts, contextual validation and recovery-oriented error messages to reduce friction.',
  },
  {
    step: '04',
    title: 'Review & Folio Creation',
    focus: 'Reliable web and mobile completion',
    detail: 'Brought submitted details together for review prior to confirmation with consistent hierarchy across web and mobile.',
  },
];

export const AxisInvestorJourneyDiagram: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = JOURNEY_STAGES[selectedIdx];

  return (
    <div className="p-5 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="Investor onboarding stages">
        {JOURNEY_STAGES.map((stage, idx) => {
          const isActive = idx === selectedIdx;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedIdx(idx)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer space-y-1 ${
                isActive
                  ? 'bg-white border-rose-500/60 dark:bg-white/10 dark:border-rose-400/50 shadow-sm'
                  : 'bg-white border-zinc-200 dark:bg-white/5 dark:border-white/10 hover:border-rose-500/40 dark:hover:border-rose-400/30'
              }`}
            >
              <span className={`block text-[11px] uppercase tracking-wider font-semibold ${isActive ? 'text-rose-900 dark:text-rose-400' : 'text-zinc-700 dark:text-zinc-400'}`}>
                Step {stage.step}
              </span>
              <span className="block text-sm font-bold text-black dark:text-white">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="p-5 rounded-xl bg-white border border-zinc-200 dark:bg-white/5 dark:border-white/10 space-y-1.5"
      >
        <div className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold">
          Step {current.step} · {current.focus}
        </div>
        <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
          {current.detail}
        </p>
      </div>
    </div>
  );
};

/* =========================================================================
   SECTION 06: SECURITY, PRIVACY & COMPLIANCE RELATIONSHIP VISUAL
========================================================================= */
const TRUST_PILLARS = [
  {
    id: 'compliance',
    num: '1.',
    title: 'Regulatory Compliance',
    desc: 'Applicable SEBI requirements, mandatory disclosures, declarations and KYC guidelines.',
    icon: 'verified_user',
  },
  {
    id: 'privacy',
    num: '2.',
    title: 'Customer Data Privacy',
    desc: 'Protection of sensitive personal and financial information through appropriate information visibility and data minimisation.',
    icon: 'lock',
  },
  {
    id: 'auth',
    num: '3.',
    title: 'Authentication and Authorisation',
    desc: 'Secure access, role-based permissions and restrictions on sensitive information and actions.',
    icon: 'key',
  },
  {
    id: 'transactions',
    num: '4.',
    title: 'Transaction Security',
    desc: 'Clear transaction details, confirmation steps, validation and error handling.',
    icon: 'shield',
  },
  {
    id: 'fraud',
    num: '5.',
    title: 'Digital Fraud Prevention',
    desc: 'Consideration of unauthorised access, digital crime risks, misuse and potentially suspicious interactions.',
    icon: 'warning',
  },
];

export const AxisTrustComplianceDiagram: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Compact Relationship Flow Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-4">
        <div className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold">
          Relationship Across Customer Data, Permissions, Transactions, Compliance &amp; Trust
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-semibold text-black dark:text-white">
          {['Customer Data', 'Permissions', 'Transactions', 'Compliance', 'Investor Trust'].map((node, idx, arr) => (
            <React.Fragment key={node}>
              <span
                className={`px-3.5 py-2 rounded-lg border font-medium ${
                  idx === arr.length - 1
                    ? 'bg-rose-50 border-rose-200 text-rose-950 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-200 font-semibold'
                    : 'bg-white border-zinc-200 text-zinc-950 dark:bg-white/5 dark:border-white/10 dark:text-zinc-200'
                }`}
              >
                {node}
              </span>
              {idx < arr.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-rose-800 dark:text-rose-400 shrink-0" strokeWidth={2} aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 5 Considerations styled like Engineering Intelligence's decision-maker rows */}
      <div className="grid grid-cols-1 gap-3.5 max-w-[900px]">
        {TRUST_PILLARS.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 flex items-start gap-4 shadow-sm hover:border-rose-500/40 dark:hover:border-rose-400/30 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
              <AppIcon name={item.icon} className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base sm:text-lg font-bold text-black dark:text-white tracking-tight">
                {item.num} {item.title}
              </h4>
              <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
