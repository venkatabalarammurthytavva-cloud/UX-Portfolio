import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import qfundUserPersona from '../assets/images/qfund_user_persona_korina.png';
import qfundFlowchart from '../assets/images/qfund_loan_decision_flowchart.png';
import qfundBorrowerHistory from '../assets/images/qfund_dp_borrower_history.png';
import qfundBorrowerSearch from '../assets/images/qfund_dp_borrower_search.png';
import qfundVoidLoan from '../assets/images/qfund_dp_void_loan.png';
import qfundCustomerDetails from '../assets/images/qfund_dp_fincomp_customer_details.png';
import qfundNewLoan from '../assets/images/qfund_dp_fincomp_new_loan.png';
import qfundCashIn from '../assets/images/qfund_dp_fincomp_cash_in.png';
import qfundLoanDetailsQA from '../assets/images/qfund_dp_loan_details_qa.png';
import qfundUnderwritingReview from '../assets/images/qfund_dp_underwriting_review.png';
import qfundAuthModal from '../assets/images/qfund_dp_auth_confirmation_modal.png';
import qfundSolNewLoan from '../assets/images/qfund_sol_new_loan_decisioning.png';
import qfundSolLoansOverview from '../assets/images/qfund_sol_loans_overview.png';
import qfundSolAppMgmt from '../assets/images/qfund_sol_application_mgmt.png';
import qfundSolCourtesyCalls from '../assets/images/qfund_sol_courtesy_calls.png';
import qfundSolBorrowerHistory from '../assets/images/qfund_sol_borrower_history.png';
import qfundSolExecutiveDashboard from '../assets/images/qfund_sol_executive_dashboard.png';
import qfundSolDesignSystemCanvas from '../assets/images/qfund_sol_design_system_canvas.png';

interface QFundCaseStudyProps {
  onBack: () => void;
  onNextCaseStudy?: () => void;
  onOpenContact?: () => void;
}

export const QFundCaseStudy: React.FC<QFundCaseStudyProps> = ({
  onBack,
  onNextCaseStudy,
}) => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; caption: string } | null>(null);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    if (selectedImage) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  const designProcessSteps = [
    'User Flows',
    'Information Architecture',
    'Axure RP Wireframes',
    'Figma UI Design',
    'Stakeholder Feedback & Iteration',
  ];

  const designPriorities = [
    {
      title: 'Single workspace',
      desc: 'Keep major activities accessible without switching between multiple tabs.',
    },
    {
      title: 'Quick Actions',
      desc: 'Prioritise frequently used tasks, stakeholder priorities and multitasking needs.',
    },
    {
      title: 'Loan processing',
      desc: 'Make borrower onboarding and loan-related operations easier to complete.',
    },
    {
      title: 'Brand consistency',
      desc: "Modernise the interface while retaining Q-Fund's established brand colours.",
    },
  ];

  const platformCoveredItems = [
    {
      label: 'Borrower onboarding & loan decisioning',
      text: 'Registration, loan details, collateral, disbursements and consents.',
    },
    {
      label: 'Loan operations',
      text: 'Loan servicing, payments, early payoff, voids and fee management.',
    },
    {
      label: 'PDL operations',
      text: 'Payments, collections, refinancing, recovery and payment plans.',
    },
    {
      label: 'Title loan operations',
      text: 'Authorisations, title tracking, repossession, refinancing and collections.',
    },
    {
      label: 'Line of credit',
      text: 'Loan creation, draws, credit-limit changes and closure.',
    },
    {
      label: 'Operational management',
      text: 'Courtesy calls, borrower profiles, documents, loan history, application management, deposits, dashboards and reports.',
    },
  ];

  const scaleMetrics = [
    { value: '20M+', label: 'borrowers' },
    { value: '80M+', label: 'loans' },
    { value: '$28B+', label: 'disbursements' },
    { value: '$42B+', label: 'payments' },
    { value: '400M+', label: 'transactions' },
  ];

  return (
    <article className="relative w-full bg-white text-zinc-950 dark:bg-[#09090b] dark:text-[#e4e4e7] min-h-screen selection:bg-amber-500/25 selection:text-amber-900 dark:selection:text-amber-200">
      
      {/* Top Header Navigation */}
      <header className="sticky top-20 z-30 w-full bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-lg border-b border-zinc-200 dark:border-white/10 px-6 sm:px-12 py-4">
        <div className="max-w-[1080px] mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-800 hover:text-amber-800 dark:text-zinc-400 dark:hover:text-amber-300 transition-colors cursor-pointer group"
            aria-label="Return to Selected Work"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Back to Selected Work</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 dark:bg-amber-500/10 dark:border-amber-500/30 dark:text-amber-300 text-[11px] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 animate-pulse" />
              FinTech · Lending · Enterprise SaaS
            </span>
          </div>
        </div>
      </header>

      {/* Main Editorial Reading Column */}
      <div className="max-w-[1080px] mx-auto px-6 sm:px-10 md:px-12 py-16 sm:py-24 flex flex-col gap-24 sm:gap-32">

        {/* =========================================================================
            HEADER & HERO SECTION
        ========================================================================= */}
        <section id="hero-section" className="flex flex-col gap-10">
          <div className="space-y-6 max-w-[900px]">
            <h1 className="text-3xl sm:text-5xl md:text-[56px] font-extrabold text-black dark:text-white tracking-tight leading-[1.12]">
              Q-Fund — Lending Platform Modernisation
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl text-zinc-900 dark:text-zinc-200 font-light leading-relaxed">
              Simplifying complex lending operations through a single workspace
            </h2>
          </div>

          {/* Project Metadata — Company, Role, Team, Read (Horizontal) */}
          <div className="py-5 border-y border-zinc-200 dark:border-white/10 max-w-[900px]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs sm:text-sm">
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Company
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  Q-Fund · Virinchi
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Role
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  UI/UX Designer
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Team
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  Lending & Credit Operations · Designers, Business Analysts & Engineers
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Read
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  9 min
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            01. BACKGROUND
        ========================================================================= */}
        <section id="section-01-background" className="flex flex-col gap-6 max-w-[900px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            01. Background — A lending platform ready for a revamp
          </h2>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              Q-Fund is a lending management platform supporting multiple loan products and financial operations. After 15 years of evolution, its application had become difficult to navigate and operate, particularly for employees handling everyday activities at storefront locations.
            </p>
          </div>
        </section>

        {/* =========================================================================
            02. THE USERS AND THEIR CHALLENGES
        ========================================================================= */}
        <section id="section-02-users-challenges" className="flex flex-col gap-6 max-w-[900px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            02. The users and their challenges
          </h2>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              Storefront employees were struggling with an outdated interface, frequent errors and complicated navigation. Borrower onboarding and manager approvals took time, customers were left waiting, and employees found it difficult to manage customer calls alongside ongoing transactions.
            </p>
            <div className="pt-2">
              <p className="text-lg sm:text-xl text-black dark:text-white font-medium leading-relaxed border-l-2 border-amber-500 dark:border-amber-400 pl-5">
                <strong>The Q-Fund team recognised that these operational difficulties were putting customer experience and retention at risk.</strong>
              </p>
            </div>
          </div>

          {/* User Persona Image without container */}
          <div className="pt-4 w-full">
            <img
              src={qfundUserPersona}
              alt="User Persona — Korina Sibil, Customer Service Representative"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundUserPersona,
                caption: 'User Persona — Korina Sibil, Customer Service Representative'
              })}
              loading="lazy"
            />
          </div>
        </section>

        {/* =========================================================================
            03. IDEATION
        ========================================================================= */}
        <section id="section-03-ideation" className="flex flex-col gap-6 max-w-[900px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            03. Ideation — One workspace, everything within reach
          </h2>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              Stakeholders had one clear requirement: all major tasks and actions should be accessible from a single page.
            </p>
            <p>
              Rather than treating this as a limitation, I saw an opportunity to rethink how employees accessed and managed their daily activities.
            </p>
          </div>

          {/* Loan Decision User Flowchart — Containerless layout */}
          <div className="pt-4 w-full">
            <img
              src={qfundFlowchart}
              alt="Q-Fund Loan Decision and Origination Flow Diagram"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundFlowchart,
                caption: 'Q-Fund — Loan Decision & Origination Flow Diagram'
              })}
              loading="lazy"
            />
          </div>
        </section>

        {/* =========================================================================
            04. MY APPROACH
        ========================================================================= */}
        <section id="section-04-approach" className="flex flex-col gap-6 max-w-[900px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            04. My approach — Understanding before designing
          </h2>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              I reviewed the existing application screen by screen and spoke with Q-Fund stakeholders and storefront employees.
            </p>
            <p>
              I identified the need to group related activities into meaningful task categories.
            </p>
            
            <div className="pt-2 space-y-3">
              <p className="font-semibold text-black dark:text-white">
                My design process:
              </p>

              {/* Design Process Flow Visual */}
              <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-zinc-950 dark:text-zinc-200">
                  {designProcessSteps.map((step, idx) => (
                    <React.Fragment key={step}>
                      <span className="px-3.5 py-2 rounded-lg bg-white border border-zinc-200 text-zinc-950 dark:bg-white/5 dark:border-white/10 dark:text-white font-medium">
                        {step}
                      </span>
                      {idx < designProcessSteps.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-amber-800 dark:text-amber-400 shrink-0" strokeWidth={2} aria-hidden="true" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            05. DESIGN PRIORITIES
        ========================================================================= */}
        <section id="section-05-priorities" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              05. Design priorities — Balancing business and user needs
            </h2>
            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              I focused on four priorities:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px]">
            {designPriorities.map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 flex flex-col justify-between space-y-4 hover:border-amber-500/40 dark:hover:border-amber-400/30 transition-colors"
              >
                <div className="space-y-3">
                  <div className="text-xs uppercase tracking-widest text-amber-900 dark:text-amber-400 font-semibold">
                    <h3><strong>{item.title}</strong></h3>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Design Priorities & Workspace Iterations — 3x3 Matrix balanced by height */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-4 w-full items-center justify-items-center">
            {/* Row 1: Balanced ~16:9 desktop management screens (~177-180px) */}
            <img
              src={qfundBorrowerSearch}
              alt="Q-Fund Borrower Search and results list"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundBorrowerSearch,
                caption: 'Borrower Search — Applied filters, contact details & active loan status'
              })}
              loading="lazy"
            />
            <img
              src={qfundVoidLoan}
              alt="Q-Fund Void Loan operation and payment summary"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundVoidLoan,
                caption: 'Void Loan Operation — Single-screen loan details and tender payment verification'
              })}
              loading="lazy"
            />
            <img
              src={qfundUnderwritingReview}
              alt="Underwriting responses review and approval status during testing"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundUnderwritingReview,
                caption: 'Underwriting Review — Live workflow testing, approval criteria & fee calculation'
              })}
              loading="lazy"
            />

            {/* Row 2: Balanced wide origination & operational flows (~143-160px) */}
            <img
              src={qfundCustomerDetails}
              alt="FINCOMP Customer and Income Details view"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundCustomerDetails,
                caption: 'Customer & Income Details — Unified borrower profile & employer verification'
              })}
              loading="lazy"
            />
            <img
              src={qfundNewLoan}
              alt="FINCOMP New Loan origination and preferences"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundNewLoan,
                caption: 'New Loan Origination — Multi-step preferences, co-borrower & collateral setup'
              })}
              loading="lazy"
            />
            <img
              src={qfundCashIn}
              alt="FINCOMP Cash Management and denomination count"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundCashIn,
                caption: 'Store Cash Management — Count by denomination & cash drawer balancing'
              })}
              loading="lazy"
            />

            {/* Row 3: Symmetrical height pairing — 4:3 modals on flanks with QA details in center */}
            <img
              src={qfundBorrowerHistory}
              alt="Q-Fund Borrower History and account overview screen"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundBorrowerHistory,
                caption: 'Borrower History — Account overview, loan breakdown & communication preferences'
              })}
              loading="lazy"
            />
            <img
              src={qfundLoanDetailsQA}
              alt="QA Testing and validation feedback on loan calculation frequency"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundLoanDetailsQA,
                caption: 'QA & Calculation Validation — Payment frequency alignment & promotional discount review'
              })}
              loading="lazy"
            />
            <img
              src={qfundAuthModal}
              alt="Authorization and Confirmation modal during testing"
              className="w-full h-auto max-h-[220px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundAuthModal,
                caption: 'Authorization & Confirmation Modal — In-flow manager override & credential prompt'
              })}
              loading="lazy"
            />
          </div>
        </section>

        {/* =========================================================================
            06. THE SOLUTION
        ========================================================================= */}
        <section id="section-06-solution" className="flex flex-col gap-10 max-w-[1080px]">
          <div className="space-y-6 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              06. The solution — A unified lending workspace
            </h2>

            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              I introduced a single workspace with Quick Actions. Selecting an action opened its task in a popup modal, allowing employees to complete activities without leaving the main workspace.
            </p>
          </div>

          {/* Solution Redesign Screens — 3x3 Matrix balanced by height */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-2 w-full items-center justify-items-center">
            {/* Row 1: Balanced product decisioning & operational screens (~340-385px) */}
            <img
              src={qfundSolNewLoan}
              alt="New Loan Decisioning — Installment, Payday, Line of Credit, and Title Loan selection matrix"
              className="w-full h-auto max-h-[380px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundSolNewLoan,
                caption: 'New Loan Decisioning — Product selection (Installment, Payday, LOC, Title) with real-time term parameters'
              })}
              loading="lazy"
            />
            <img
              src={qfundSolLoansOverview}
              alt="Loans & Applications Portfolio — Tabular breakdown by product type"
              className="w-full h-auto max-h-[380px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundSolLoansOverview,
                caption: 'Loans & Applications Portfolio — Tabular breakdown by product type (ILP, PDL, TLP, SLOC, ULOC)'
              })}
              loading="lazy"
            />
            <img
              src={qfundSolCourtesyCalls}
              alt="Courtesy Calls & Collections Management — Follow-up logs and collector assignment"
              className="w-full h-auto max-h-[380px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundSolCourtesyCalls,
                caption: 'Courtesy Calls Management — Call logs, follow-up scheduling and collector assignment ledger'
              })}
              loading="lazy"
            />

            {/* Row 2: Symmetrical dashboard & profile metrics with centered application management */}
            <img
              src={qfundSolBorrowerHistory}
              alt="Borrower 360 History — Circular loan metrics, contact preferences and payment logs"
              className="w-full h-auto max-h-[380px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundSolBorrowerHistory,
                caption: 'Borrower 360 Profile — Loan distribution gauge, status metrics and communication preferences'
              })}
              loading="lazy"
            />
            <img
              src={qfundSolAppMgmt}
              alt="Application Management & MicroBilt Underwriting — Real-time verification workflow"
              className="w-full h-auto max-h-[380px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundSolAppMgmt,
                caption: 'Application Management — Verification checks, MicroBilt integration and Underwriting status'
              })}
              loading="lazy"
            />
            <img
              src={qfundSolExecutiveDashboard}
              alt="Executive Lending Dashboard — Volume metrics, default trends and geographic portfolio distribution"
              className="w-full h-auto max-h-[380px] object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundSolExecutiveDashboard,
                caption: 'Executive Lending Dashboard — Volume metrics, default trends and geographic portfolio distribution'
              })}
              loading="lazy"
            />
          </div>

          <div className="space-y-6 max-w-[900px]">
            <p className="text-base sm:text-lg text-black dark:text-white font-semibold">
              The platform covered:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {platformCoveredItems.map((item) => (
                <div
                  key={item.label}
                  className="p-6 rounded-xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 hover:border-amber-500/30 dark:hover:border-amber-400/20 transition-colors space-y-2"
                >
                  <div className="text-sm sm:text-base font-bold text-black dark:text-white">
                    <strong>{item.label}:</strong>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                I also created a new design system covering colour and typography tokens, buttons, forms, tables, modals, navigation, status indicators, alerts and notifications.
              </p>
            </div>
          </div>

          {/* 7th Image: Virinchi Design System & Component Library — Edge to Edge without containers */}
          <div className="w-full sm:-mx-6 md:-mx-10 lg:-mx-12 sm:w-[calc(100%+3rem)] md:w-[calc(100%+5rem)] lg:w-[calc(100%+6rem)] max-w-none pt-2">
            <img
              src={qfundSolDesignSystemCanvas}
              alt="Virinchi Unified Design System — Design tokens, typography hierarchy, iconography and modular component library"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({
                src: qfundSolDesignSystemCanvas,
                caption: 'Virinchi Unified Design System — Design tokens, typography hierarchy, iconography & modular component library'
              })}
              loading="lazy"
            />
          </div>
        </section>

        {/* =========================================================================
            07. WHAT I LEARNED
        ========================================================================= */}
        <section id="section-07-learned" className="flex flex-col gap-6 max-w-[860px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            07. What I learned
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              Q-Fund taught me how to handle real-world challenges beyond interface design.
            </p>
            <ul className="space-y-3 pt-2">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 mt-2.5 flex-shrink-0" />
                <span>
                  <strong className="text-black dark:text-white font-semibold">Working under pressure:</strong> Managing tight deadlines and staying focused in a demanding environment.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 mt-2.5 flex-shrink-0" />
                <span>
                  <strong className="text-black dark:text-white font-semibold">Stakeholder communication:</strong> Understanding requirements, discussing expectations and incorporating feedback.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 mt-2.5 flex-shrink-0" />
                <span>
                  <strong className="text-black dark:text-white font-semibold">Design judgement:</strong> Avoiding assumptions, staying aligned with actual requirements and contributing my own ideas when appropriate.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 mt-2.5 flex-shrink-0" />
                <span>
                  <strong className="text-black dark:text-white font-semibold">Managing multiple projects:</strong> Balancing priorities and responsibilities across different projects.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 mt-2.5 flex-shrink-0" />
                <span>
                  <strong className="text-black dark:text-white font-semibold">Startup experience:</strong> Learning to adapt, take ownership and work efficiently with limited time and resources.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* =========================================================================
            08. IMPACT
        ========================================================================= */}
        <section id="section-08-impact" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              08. Impact — A platform operating at scale
            </h2>

            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              Q-Fund's published track record highlights:
            </p>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {scaleMetrics.map((metric) => (
              <div
                key={metric.label}
                className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 text-center flex flex-col justify-center gap-1 shadow-sm dark:shadow-lg hover:border-amber-500/40 dark:hover:border-amber-400/30 transition-colors"
              >
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-amber-800 dark:text-amber-400 tracking-tight">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-400 capitalize">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 max-w-[900px] pt-2">
            <p className="text-sm sm:text-base text-zinc-800 dark:text-zinc-400 font-normal leading-relaxed border-l-2 border-zinc-400 dark:border-white/15 pl-4">
              The redesigned platform was implemented and launched. These figures represent Q-Fund's published platform-level scale, not independently measured outcomes attributable to my redesign.
            </p>
          </div>
        </section>

        {/* Footer Navigation */}
        <div className="pt-8 border-t border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-800 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Return to Selected Work</span>
          </button>

          {onNextCaseStudy && (
            <button
              type="button"
              onClick={onNextCaseStudy}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-800 hover:text-amber-950 dark:text-amber-400 dark:hover:text-amber-300 font-semibold transition-colors cursor-pointer group"
            >
              <span>Next Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

      </div>

      {/* Lightbox Modal for Full View */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 dark:bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[92vh] bg-white dark:bg-[#141417] border border-zinc-200 dark:border-white/15 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#1a1a1e]">
              <span className="text-xs sm:text-sm font-medium text-zinc-950 dark:text-zinc-200">
                {selectedImage.caption}
              </span>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="p-1.5 rounded-lg text-zinc-800 hover:text-black hover:bg-black/5 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-3 sm:p-5 overflow-auto max-h-[calc(92vh-60px)] flex items-center justify-center bg-zinc-100 dark:bg-black/70">
              <img
                src={selectedImage.src}
                alt={selectedImage.caption}
                className="w-auto h-auto max-w-full max-h-[82vh] object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
