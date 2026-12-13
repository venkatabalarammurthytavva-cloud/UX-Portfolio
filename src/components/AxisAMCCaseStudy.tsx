import React, { useEffect } from 'react';
import axisVisual from '../assets/images/axis_amc_wealth_1788106472766.jpg';
import { AxisAMCLogo } from './BrandLogos';

interface AxisAMCCaseStudyProps {
  onBack: () => void;
  onNextCaseStudy?: () => void;
  onOpenContact?: () => void;
}

export const AxisAMCCaseStudy: React.FC<AxisAMCCaseStudyProps> = ({
  onBack,
  onNextCaseStudy,
}) => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const onboardingJourneys = [
    'Registration and customer onboarding.',
    'KYC, identity and bank verification.',
    'Document submission and verification.',
    'Investment eligibility and declarations.',
    'Payments and transaction confirmation.',
  ];

  const integrationPartners = [
    'PAN, KRA and NSDL for investor verification.',
    'DigiLocker for document retrieval.',
    'eSign for digital signing.',
    'Razorpay and payment gateways for transactions.',
  ];

  const keyLearnings = [
    'Understand complex financial products and business requirements.',
    'Balance investor needs, business goals and compliance.',
    'Design connected experiences across multiple platforms.',
    'Manage competing requirements across products and stakeholders.',
    'Take ownership from ideation through development and production.',
  ];

  return (
    <article className="relative w-full bg-white text-zinc-950 dark:bg-[#09090b] dark:text-[#e4e4e7] min-h-screen selection:bg-rose-500/25 selection:text-rose-900 dark:selection:text-rose-200">
      
      {/* Top Sticky Header Navigation */}
      <header className="sticky top-20 z-30 w-full bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-lg border-b border-zinc-200 dark:border-white/10 px-6 sm:px-12 py-4">
        <div className="max-w-[1080px] mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-800 hover:text-rose-800 dark:text-zinc-400 dark:hover:text-rose-300 transition-colors cursor-pointer group"
            aria-label="Return to Selected Work"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            <span>Back to Selected Work</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-300 text-[11px] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 dark:bg-rose-400 animate-pulse" />
              Wealth Management · Investment Platforms
            </span>
          </div>
        </div>
      </header>

      {/* Main Editorial Column */}
      <div className="max-w-[1080px] mx-auto px-6 sm:px-10 md:px-12 py-16 sm:py-24 flex flex-col gap-20 sm:gap-28">

        {/* =========================================================================
            HEADER & HERO SECTION
        ========================================================================= */}
        <section id="hero-section" className="flex flex-col gap-8">
          <div className="space-y-4 max-w-[900px]">
            <div className="flex items-center gap-3">
              <AxisAMCLogo className="h-8 sm:h-9 w-auto" />
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-[54px] font-extrabold text-black dark:text-white tracking-tight leading-[1.12]">
              Axis AMC
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl text-zinc-900 dark:text-zinc-200 font-light leading-relaxed">
              Building a Unified Digital Investment Experience
            </h2>

            <p className="text-base sm:text-lg text-rose-800 dark:text-rose-300 font-medium leading-relaxed pt-1">
              Simplifying investments across web, mobile and business platforms.
            </p>
          </div>

          {/* Project Metadata — Company, Role, Team, Read (Horizontal) */}
          <div className="py-5 border-y border-zinc-200 dark:border-white/10 max-w-[900px]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs sm:text-sm">
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Company
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  Axis Asset Management Company
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Role
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  Senior Product Designer
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Team
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  Wealth Tech Team · Product Designers, Wealth Managers & Frontend Engineers
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Read
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  7 min
                </span>
              </div>
            </div>
          </div>

          {/* Actual Supplied Visual Asset without container */}
          <div className="w-full max-w-[1080px] overflow-hidden">
            <img
              src={axisVisual}
              alt="Axis AMC Digital Investment Platform Interface"
              className="w-full h-auto object-contain max-h-[640px] rounded-2xl"
            />
          </div>
        </section>

        {/* =========================================================================
            01. BACKGROUND
        ========================================================================= */}
        <section id="section-01-background" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            01. Background
          </h3>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              Axis AMC wanted to transform its traditional mutual fund website into a connected digital platform where investors could explore products, invest and manage their portfolios easily.
            </p>
            <p>
              The goal was to improve investor experiences while simplifying internal business operations.
            </p>
          </div>
        </section>

        {/* =========================================================================
            02. GLOBAL CUSTOMERS, BUSINESS & PRODUCT EXPANSION
        ========================================================================= */}
        <section id="section-02-expansion" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            02. Global Customers, Business & Product Expansion
          </h3>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              The vision was to serve more domestic and international investors through an expanding range of financial products.
            </p>
            <p>
              This included Mutual Funds, GIFT City, SIF, MSME solutions, MFD services, Shagun Gold & Silver SIP and thematic funds.
            </p>
            <p>
              The challenge was to make these products easy to discover and understand through a consistent digital experience.
            </p>
          </div>
        </section>

        {/* =========================================================================
            03. ONBOARDING, KYC & REGISTRATION
        ========================================================================= */}
        <section id="section-03-onboarding" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            03. My Role in Digitising Onboarding, KYC & Registration
          </h3>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p className="text-black dark:text-white font-medium">
              I designed complete investor journeys, including:
            </p>

            <ul className="space-y-3.5 pl-2">
              {onboardingJourneys.map((journey) => (
                <li key={journey} className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400 mt-2.5 shrink-0" />
                  <span className="text-zinc-900 dark:text-zinc-300">{journey}</span>
                </li>
              ))}
            </ul>

            <p className="pt-2">
              I also designed the GIFT City international investor journey, covering eligibility, currency selection, KYC and investments.
            </p>
          </div>
        </section>

        {/* =========================================================================
            04. UNIFIED RESPONSIVE WEBSITE, MOBILE APP & TEAM
        ========================================================================= */}
        <section id="section-04-unified-platforms" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            04. Unified Responsive Website, Mobile App & Team
          </h3>

          <div className="space-y-6 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              I worked on the complete investor-facing website and mobile app experience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 sm:p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-semibold text-base sm:text-lg">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">laptop_mac</span>
                  <span>Website:</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
                  Fund discovery, search, filters, comparison, investment, portfolio tracking and transactions.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-semibold text-base sm:text-lg">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">smartphone</span>
                  <span>Mobile App:</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
                  Biometric login, push notifications, quick actions, investments and portfolio management.
                </p>
              </div>
            </div>

            <p>
              I collaborated with the in-house design team, product managers, business stakeholders and developers.
            </p>

            <div className="p-4 sm:p-5 rounded-xl bg-emerald-50 border border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/30 flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-700 dark:bg-emerald-400 shrink-0 animate-pulse" />
              <p className="text-sm sm:text-base text-emerald-900 dark:text-emerald-200 font-medium">
                <strong className="text-emerald-950 dark:text-emerald-300 font-semibold">Status:</strong> Website and mobile app are live.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            05. BRANDING & DESIGN SYSTEM
        ========================================================================= */}
        <section id="section-05-design-system" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            05. Branding & Design System
          </h3>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              I extended and maintained the existing Axis AMC design system to support new products and features.
            </p>
            <p>
              This included reusable components, shared Figma libraries, typography, colours, spacing and consistent patterns across web and mobile.
            </p>
          </div>
        </section>

        {/* =========================================================================
            06. B2B KYC/ONBOARDING PORTALS & AI INTELLIGENCE
        ========================================================================= */}
        <section id="section-06-b2b-portals" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            06. B2B KYC/Onboarding Portals & AI Intelligence
          </h3>

          <div className="space-y-6 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <div className="space-y-4">
              <div className="p-5 sm:p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-semibold text-base sm:text-lg">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">corporate_fare</span>
                  <span>B2B Portals:</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
                  Designed customer onboarding, KYC, document verification, approvals and request tracking for administrators and Relationship Managers.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-semibold text-base sm:text-lg">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">insights</span>
                  <span>AI Intelligence Dashboard:</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
                  Designed a business dashboard bringing together AUM, investor growth, transactions, product performance, reports and AI-generated insights.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/30 flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-700 dark:bg-amber-400 shrink-0" />
              <p className="text-sm sm:text-base text-amber-900 dark:text-amber-200 font-medium">
                <strong className="text-amber-950 dark:text-amber-300 font-semibold">Status:</strong> These platforms are awaiting launch.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            07. SEBI COMPLIANCE, DATA INTEGRATIONS & PAYMENTS
        ========================================================================= */}
        <section id="section-07-compliance" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            07. SEBI Compliance, Data Integrations & Payments
          </h3>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              I translated SEBI-related and internal compliance requirements into clear investor experiences, including disclosures, declarations, consent and KYC requirements.
            </p>

            <p className="text-black dark:text-white font-medium">
              I also designed integration journeys involving:
            </p>

            <ul className="space-y-3.5 pl-2">
              {integrationPartners.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400 mt-2.5 shrink-0" />
                  <span className="text-zinc-900 dark:text-zinc-300">{item}</span>
                </li>
              ))}
            </ul>

            <p className="pt-2">
              This included verification, success, failure and error states.
            </p>
          </div>
        </section>

        {/* =========================================================================
            08. KEY LEARNINGS
        ========================================================================= */}
        <section id="section-08-key-learnings" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            08. Key Learnings
          </h3>

          <div className="space-y-6 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p className="text-black dark:text-white font-medium">
              This engagement strengthened my ability to:
            </p>

            <ul className="space-y-3.5 pl-2">
              {keyLearnings.map((learning) => (
                <li key={learning} className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400 mt-2.5 shrink-0" />
                  <span className="text-zinc-900 dark:text-zinc-300">{learning}</span>
                </li>
              ))}
            </ul>

            {/* Highlight Callout */}
            <div className="p-6 sm:p-7 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 border-l-4 border-l-rose-600 dark:border-l-rose-500 mt-4 space-y-2">
              <p className="text-base sm:text-lg text-black dark:text-white font-medium leading-relaxed">
                <strong className="text-rose-800 dark:text-rose-300 font-semibold">My biggest learning:</strong> Good financial product design is about making complex processes simple, transparent and trustworthy.
              </p>
            </div>
          </div>
        </section>

        {/* Footer Navigation */}
        <div className="pt-8 border-t border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-800 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer group"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            <span>Return to Selected Work</span>
          </button>

          {onNextCaseStudy && (
            <button
              type="button"
              onClick={onNextCaseStudy}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-rose-800 hover:text-rose-950 dark:text-rose-400 dark:hover:text-rose-300 font-semibold transition-colors cursor-pointer group"
            >
              <span>Next Case Study: Bank of Baroda</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          )}
        </div>

      </div>
    </article>
  );
};
