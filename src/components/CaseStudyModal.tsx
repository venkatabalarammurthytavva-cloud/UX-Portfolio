import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, CalendarDays, CheckCircle2, X } from 'lucide-react';
import { CaseStudy } from '../types';
import { 
  BankOfBarodaLogo, 
  AxisAMCLogo, 
  TEDLogo, 
  CrimeAnalyticsLogo, 
  QFundLogo 
} from './BrandLogos';


interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onOpenContact,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'impact'>('overview');
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!caseStudy) return;

    // Focus close button on modal open
    closeButtonRef.current?.focus();

    // ESC key listener (WCAG 2.1.2)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-case-study-title"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/70 dark:bg-black/85 backdrop-blur-xl overflow-y-auto animate-fadeIn"
    >
      <div className="relative w-full max-w-5xl bg-white dark:bg-[#141313] border border-zinc-200 dark:border-[#27272A] rounded-2xl overflow-hidden shadow-2xl my-8 text-zinc-950 dark:text-[#e5e2e1]">
        {/* Modal Top Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-zinc-200 dark:border-[#27272A] bg-zinc-50 dark:bg-[#1A1A1C]">
          <div className="flex items-center gap-3">
            <span className="font-label-caps text-xs text-emerald-800 dark:text-emerald-400 uppercase tracking-widest px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/20">
              {caseStudy.category}
            </span>
            <span className="font-label-caps text-xs text-zinc-800 dark:text-[#c5c6ca] uppercase tracking-wider">
              {caseStudy.team}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="p-2 rounded-full hover:bg-black/5 text-zinc-800 hover:text-black dark:hover:bg-white/10 dark:text-zinc-300 dark:hover:text-white transition-colors focus:ring-2 focus:ring-emerald-400"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Hero Section of Case Study */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url("${caseStudy.bgImage}")` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[#141313] via-[#141313]/65 to-black/20 pointer-events-none" aria-hidden="true"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-3.5 mb-2">
              {caseStudy.id === 'bank-of-baroda-ux-audit' && (
                <BankOfBarodaLogo className="h-9 sm:h-11 w-auto" />
              )}
              {caseStudy.id === 'axis-amc-wealth' && (
                <AxisAMCLogo className="h-9 sm:h-11 w-auto" />
              )}
              {caseStudy.id === 'ted-ai-platform' && (
                <TEDLogo className="h-9 sm:h-11 w-auto" />
              )}
              {caseStudy.id === 'crime-analytics-platform' && (
                <CrimeAnalyticsLogo className="h-9 sm:h-11 w-auto" />
              )}
              {caseStudy.id === 'q-fund-lending' && (
                <QFundLogo className="h-9 sm:h-11 w-auto" />
              )}
              <h2 id="modal-case-study-title" className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                {caseStudy.title}
              </h2>
            </div>

            <p className="font-body-md text-base sm:text-xl text-zinc-200 max-w-2xl">
              {caseStudy.subtitle}
            </p>
          </div>
        </div>

        {/* Unlocked Full Case Study Content */}
        <div className="p-6 sm:p-10 space-y-8">
          {/* Nav Tabs */}
          <div role="tablist" aria-label="Case study sections" className="flex border-b border-zinc-200 dark:border-[#27272A] gap-8 font-label-caps text-xs uppercase tracking-widest text-zinc-800 dark:text-[#c5c6ca]">
            <button
              id="tab-overview"
              role="tab"
              type="button"
              aria-selected={activeTab === 'overview'}
              aria-controls="tabpanel-overview"
              onClick={() => setActiveTab('overview')}
              className={`pb-3 ${activeTab === 'overview' ? 'text-black dark:text-white border-b-2 border-emerald-700 dark:border-emerald-400 font-bold' : 'hover:text-black dark:hover:text-white'}`}
            >
              01 / Overview & Solution
            </button>
            <button
              id="tab-impact"
              role="tab"
              type="button"
              aria-selected={activeTab === 'impact'}
              aria-controls="tabpanel-impact"
              onClick={() => setActiveTab('impact')}
              className={`pb-3 ${activeTab === 'impact' ? 'text-black dark:text-white border-b-2 border-emerald-700 dark:border-emerald-400 font-bold' : 'hover:text-black dark:hover:text-white'}`}
            >
              02 / Key Metrics & Impact
            </button>
            <button
              id="tab-architecture"
              role="tab"
              type="button"
              aria-selected={activeTab === 'architecture'}
              aria-controls="tabpanel-architecture"
              onClick={() => setActiveTab('architecture')}
              className={`pb-3 ${activeTab === 'architecture' ? 'text-black dark:text-white border-b-2 border-emerald-700 dark:border-emerald-400 font-bold' : 'hover:text-black dark:hover:text-white'}`}
            >
              03 / System Architecture
            </button>
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div id="tabpanel-overview" role="tabpanel" aria-labelledby="tab-overview" className="space-y-8 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h3 className="font-label-caps text-xs text-emerald-800 dark:text-emerald-400 uppercase tracking-widest mb-2">Project Overview</h3>
                    <p className="text-base text-zinc-900 dark:text-[#e5e2e1] leading-relaxed">{caseStudy.overview}</p>
                  </div>

                  <div>
                    <h3 className="font-label-caps text-xs text-red-700 dark:text-red-400 uppercase tracking-widest mb-2">The Core Challenge</h3>
                    <p className="text-base text-zinc-900 dark:text-zinc-200 leading-relaxed">{caseStudy.challenge}</p>
                  </div>

                  <div>
                    <h3 className="font-label-caps text-xs text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-2">Architectural Solution</h3>
                    <p className="text-base text-zinc-900 dark:text-[#e5e2e1] leading-relaxed">{caseStudy.solution}</p>
                  </div>
                </div>

                {/* Sidebar Info */}
                <div className="bg-zinc-50 border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-6 rounded-xl space-y-6 h-fit">
                  <div>
                    <span className="font-label-caps text-[10px] text-zinc-700 dark:text-zinc-300 uppercase tracking-wider block mb-1">Tags & Domain</span>
                    <div className="flex flex-wrap gap-1.5">
                      {caseStudy.tags.map((tag, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-zinc-200/80 text-zinc-950 dark:bg-[#27272A] dark:text-white rounded text-xs font-label-caps">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {caseStudy.architecture && (
                    <div>
                      <span className="font-label-caps text-[10px] text-zinc-700 dark:text-zinc-300 uppercase tracking-wider block mb-2">Tech Stack</span>
                      <div className="flex flex-wrap gap-1.5">
                        {caseStudy.architecture.frameworks.map((fw, idx) => (
                          <span key={idx} className="px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-800 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400 rounded text-xs font-label-caps">
                            {fw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:text-black dark:hover:bg-emerald-400 font-label-caps text-xs uppercase tracking-widest font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Book Strategy Call
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Metrics */}
          {activeTab === 'impact' && (
            <div id="tabpanel-impact" role="tabpanel" aria-labelledby="tab-impact" className="space-y-8 animate-fadeIn">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {caseStudy.metrics.map((metric, idx) => (
                  <div key={idx} className="bg-zinc-50 border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-6 rounded-xl text-center">
                    <div className="font-display text-3xl sm:text-4xl font-bold text-emerald-800 dark:text-emerald-400 mb-2">
                      {metric.value}
                    </div>
                    <div className="font-label-caps text-xs text-zinc-800 dark:text-zinc-300 uppercase tracking-wider">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-50 border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-6 rounded-xl">
                <h3 className="font-label-caps text-xs text-emerald-800 dark:text-emerald-400 uppercase tracking-widest mb-4">Measured Business Outcomes</h3>
                <ul className="space-y-3">
                  {caseStudy.impact.map((imp, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base text-zinc-900 dark:text-[#e5e2e1]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Tab 3: Architecture */}
          {activeTab === 'architecture' && (
            <div id="tabpanel-architecture" role="tabpanel" aria-labelledby="tab-architecture" className="space-y-8 animate-fadeIn">
              {caseStudy.architecture ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-zinc-50 border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-6 rounded-xl text-center">
                    <div className="font-display text-4xl font-bold text-black dark:text-white mb-1">
                      {caseStudy.architecture.componentsCount}
                    </div>
                    <div className="font-label-caps text-xs text-zinc-800 dark:text-zinc-300 uppercase">Figma Components</div>
                  </div>

                  <div className="bg-zinc-50 border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-6 rounded-xl text-center">
                    <div className="font-display text-4xl font-bold text-emerald-800 dark:text-emerald-400 mb-1">
                      {caseStudy.architecture.tokensCount}
                    </div>
                    <div className="font-label-caps text-xs text-zinc-800 dark:text-zinc-300 uppercase">Design Tokens</div>
                  </div>

                  <div className="bg-zinc-50 border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-6 rounded-xl text-center">
                    <div className="font-display text-4xl font-bold text-blue-700 dark:text-blue-400 mb-1">
                      {caseStudy.architecture.figmaVariants}
                    </div>
                    <div className="font-label-caps text-xs text-zinc-800 dark:text-zinc-300 uppercase">Component Variants</div>
                  </div>
                </div>
              ) : null}

              <div className="bg-zinc-50 border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-6 rounded-xl space-y-4">
                <h3 className="font-label-caps text-xs text-black dark:text-white uppercase tracking-widest">System Diagram & Token Pipeline</h3>
                <p className="text-sm text-zinc-800 dark:text-zinc-300">
                  Single source of truth architecture synchronized from Figma variables down to React component libraries with automated CI/CD style dictionary transformations.
                </p>

                <div className="p-4 bg-zinc-100 border border-zinc-200 text-emerald-800 dark:bg-[#0D0D0E] dark:border-[#27272A] dark:text-emerald-400 rounded-lg font-label-caps text-xs space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span>Figma Variables (Brand Tokens)</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>Token Transformer</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>Style Dictionary</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>Tailwind CSS &amp; React Tokens</span>
                  </div>
                  <div className="text-zinc-800 dark:text-zinc-400">Status: Automated Sync Pipeline Active (100% WCAG AAA Compliant)</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
