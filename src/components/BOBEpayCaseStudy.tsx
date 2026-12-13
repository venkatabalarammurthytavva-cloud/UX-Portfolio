import React, { useState, useEffect } from 'react';
import researchSession1 from '../assets/images/bob_research_session_1.png';
import researchSession2 from '../assets/images/bob_research_session_2.png';
import userSurveyHardik from '../assets/images/bob_user_survey_hardik.png';
import userSurveyAnkita from '../assets/images/bob_user_survey_ankita.png';
import affinitySession1 from '../assets/images/bob_affinity_session_1.png';
import affinitySession2 from '../assets/images/bob_affinity_session_2.png';
import affinitySession3 from '../assets/images/bob_affinity_session_3.png';
import affinityBoardCloseup from '../assets/images/bob_affinity_board_closeup.png';
import empathyMapTasks from '../assets/images/bob_empathy_map_tasks.png';
import bobEpayUserFlow from '../assets/images/bob_epay_user_flow_ia.png';
import bobWorldUserFlow from '../assets/images/bob_world_user_flow_ia.png';
import wcHomeMenu from '../assets/images/bob_wc_home_menu.png';
import wcFundTransfer from '../assets/images/bob_wc_fund_transfer.png';
import wcFixedDeposit from '../assets/images/bob_wc_fixed_deposit.png';
import wcInvestmentsProfile from '../assets/images/bob_wc_investments_profile.png';
import wcChequeServices from '../assets/images/bob_wc_cheque_services.png';
import wcStatementsBanking from '../assets/images/bob_wc_statements_banking.png';

interface BOBEpayCaseStudyProps {
  onBack: () => void;
  onNextCaseStudy?: () => void;
}

export const BOBEpayCaseStudy: React.FC<BOBEpayCaseStudyProps> = ({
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

  return (
    <article className="relative w-full bg-white text-zinc-950 dark:bg-[#09090b] dark:text-[#e4e4e7] min-h-screen selection:bg-orange-500/25 selection:text-orange-900 dark:selection:text-orange-200">
      
      {/* Top Header Navigation */}
      <header className="sticky top-20 z-30 w-full bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-lg border-b border-zinc-200 dark:border-white/10 px-6 sm:px-12 py-4">
        <div className="max-w-[1080px] mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-800 hover:text-orange-800 dark:text-zinc-400 dark:hover:text-orange-300 transition-colors cursor-pointer group"
            aria-label="Return to Selected Work"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            <span>Back to Selected Work</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-800 dark:bg-orange-500/10 dark:border-orange-500/30 dark:text-orange-300 text-[11px] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse" />
              Mobile Banking · UX Audit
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
              BOB ePay & BOB World UX Audit
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl text-zinc-900 dark:text-zinc-200 font-light leading-relaxed">
              Making everyday banking easier to navigate
            </h2>

            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed pt-2">
              Bank of Baroda customers were finding it difficult to complete everyday banking tasks across its <strong className="font-semibold text-black dark:text-white">BOB World and BOB ePay mobile apps</strong>. Some journeys required unnecessary effort, important features weren't always easy to find, and accessibility issues made parts of the experience harder to use.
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
                  Bank of Baroda · Digital Banking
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
                  FinTech UX Audit Team · Product Managers, Designers & Banking Stakeholders
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Read
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  8 min
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION: CUSTOMERS WERE STRUGGLING
        ========================================================================= */}
        <section id="customers-struggling" className="flex flex-col gap-6 max-w-[820px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            Customers were struggling
          </h2>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              The management team was seeing increasing complaints across online channels, Play Store and App Store reviews, along with recurring customer queries and support tickets.
            </p>
            <p>
              Customers reported <strong className="font-semibold text-black dark:text-zinc-100">screens getting stuck, unnecessary steps during tasks, important features being difficult to find, and everyday tasks taking more clicks than expected.</strong>
            </p>
            <div className="pt-2">
              <p className="text-lg sm:text-xl text-black dark:text-white font-medium leading-relaxed border-l-2 border-orange-500 dark:border-orange-400 pl-5">
                <strong>So I dug into the problems at their roots, looking beyond individual screens to understand what was making the mobile apps difficult to use—and find a better way forward.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION: THE FRICTION
        ========================================================================= */}
        <section id="the-friction" className="flex flex-col gap-6 max-w-[820px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            The friction
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              The problems weren't isolated to one journey. They appeared across <strong className="font-semibold text-black dark:text-zinc-100">navigation, transactions, search, rewards, nominee updates, error handling, and accessibility.</strong>
            </p>
            <p>
              What looked like individual complaints pointed to broader issues with <strong className="font-semibold text-black dark:text-zinc-100">information hierarchy, interaction flow, and how the product guided users through tasks.</strong>
            </p>
          </div>
        </section>

        {/* =========================================================================
            SECTION: WHAT USERS TOLD US
        ========================================================================= */}
        <section id="what-users-told-us" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              What users told us
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              <p>
                We spoke with <strong className="font-bold text-orange-800 dark:text-orange-400">30+ customers</strong> to understand how they used the apps, where they struggled, and what they expected from their banking experience.
              </p>
              <p>
                Their feedback helped reveal recurring patterns and gave us a clearer picture of where the experience was falling short.
              </p>
            </div>
          </div>

          {/* 2x2 Matrix of User Research & Testing Images without containers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
            <img
              src={researchSession1}
              alt="Bank of Baroda in-person usability testing and user interview session"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: researchSession1, caption: 'In-person usability testing and user interview session' })}
              loading="lazy"
            />
            <img
              src={researchSession2}
              alt="1-on-1 mobile banking walkthrough and user feedback"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: researchSession2, caption: '1-on-1 mobile banking walkthrough and user feedback' })}
              loading="lazy"
            />
            <img
              src={userSurveyHardik}
              alt="Customer Survey Sheet - Hardik Mody (Age 35) feedback on Bank of Baroda"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: userSurveyHardik, caption: 'Customer Survey Sheet - Hardik Mody (Age 35, BOB ePay navigation & feature feedback)' })}
              loading="lazy"
            />
            <img
              src={userSurveyAnkita}
              alt="Customer Survey Sheet - Ankita Singh (Age 27) feedback on Bank of Baroda"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: userSurveyAnkita, caption: 'Customer Survey Sheet - Ankita Singh (Age 27, Redesign & Server/Communication feedback)' })}
              loading="lazy"
            />
          </div>
        </section>

        {/* =========================================================================
            SECTION: THE CONSTRAINTS
        ========================================================================= */}
        <section id="the-constraints" className="flex flex-col gap-6 max-w-[820px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            The constraints
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              I wasn't redesigning the apps from scratch.
            </p>
            <p>
              There were existing journeys, business requirements, technical dependencies, and a large number of features to consider.
            </p>
            <div className="pt-2">
              <p className="text-lg text-black dark:text-zinc-100 font-medium">
                <strong>The goal was to improve the areas causing the most friction without redesigning everything.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION: COMPETITIVE ANALYSIS
        ========================================================================= */}
        <section id="competitive-analysis" className="flex flex-col gap-6 max-w-[820px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            Competitive Analysis
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              I looked at how other banking experiences handled navigation, information hierarchy, search, and common interactions.
            </p>
            <p>
              This helped me identify familiar patterns and opportunities that could make the existing experience easier to use.
            </p>
          </div>
        </section>

        {/* =========================================================================
            SECTION: FINDING THE PATTERNS
        ========================================================================= */}
        <section id="finding-the-patterns" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              Finding the patterns
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              <p>
                I brought together <strong className="font-semibold text-black dark:text-zinc-100">User Interviews, Affinity Mapping, SWOT Analysis, UX Audit, Competitive Analysis, User Flows, Information Architecture, and Wireframing</strong>.
              </p>
              <p>
                This helped me move from individual complaints to <strong className="font-semibold text-orange-800 dark:text-orange-400">specific UX problems and opportunities.</strong>
              </p>
            </div>
          </div>

          {/* Research Synthesis & Pattern Mapping Images without containers */}
          <div className="flex flex-col gap-6 pt-2">
            {/* Row 1: 3-Column Collaborative Affinity Mapping Sessions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <img
                src={affinitySession1}
                alt="Affinity Mapping workshop clustering user pain points and expectations"
                className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage({ src: affinitySession1, caption: 'Affinity Mapping workshop — clustering user pain points and expectations' })}
                loading="lazy"
              />
              <img
                src={affinitySession2}
                alt="Collaborative analysis linking physical survey forms to friction themes"
                className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage({ src: affinitySession2, caption: 'Collaborative analysis linking physical survey forms to friction themes' })}
                loading="lazy"
              />
              <img
                src={affinitySession3}
                alt="Structuring customer expectations and transaction pain points on whiteboard"
                className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage({ src: affinitySession3, caption: 'Structuring customer expectations and transaction pain points on whiteboard' })}
                loading="lazy"
              />
            </div>

            {/* Row 2: 2-Column Wide Synthesis Artifacts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <img
                src={affinityBoardCloseup}
                alt="Whiteboard Affinity Mapping showing categorized customer feedback clusters"
                className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage({ src: affinityBoardCloseup, caption: 'Whiteboard Affinity Mapping — Expectations, Pain Points, Usage, Branding, and Frustrations' })}
                loading="lazy"
              />
              <img
                src={empathyMapTasks}
                alt="Empathy Mapping diagram based on banking user tasks"
                className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage({ src: empathyMapTasks, caption: 'Empathy Mapping based on user tasks — Thoughts, Feelings, Behaviours, and Needs' })}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION: THE RECOMMENDATIONS
        ========================================================================= */}
        <section id="the-recommendations" className="flex flex-col gap-10">
          <div className="space-y-3 max-w-[860px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              The recommendations
            </h2>
            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              I turned the audit findings into <strong className="font-semibold text-black dark:text-white">practical UX recommendations</strong> across the key journeys.
            </p>
          </div>

          <div className="flex flex-col gap-8 border-l border-zinc-200 dark:border-white/10 pl-6 sm:pl-8 max-w-[860px]">
            {/* Recommendation 1 */}
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight">
                Navigation & Information Architecture
              </h3>
              <p className="text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                Made important features easier to find and created clearer paths through the experience.
              </p>
            </div>

            {/* Recommendation 2 */}
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight">
                Transaction Journeys
              </h3>
              <p className="text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                Recommended simpler interactions and clearer presentation of information, actions, confirmations, and errors.
              </p>
            </div>

            {/* Recommendation 3 */}
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight">
                Error Handling
              </h3>
              <p className="text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                Made errors easier to understand and gave users clearer direction on what to do next.
              </p>
            </div>

            {/* Recommendation 4 */}
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight">
                Accessibility
              </h3>
              <p className="text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                Identified accessibility issues and recommended improvements to make important interactions easier to use.
              </p>
            </div>

            {/* Recommendation 5 */}
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight">
                Feature Discovery
              </h3>
              <p className="text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                Improved the visibility and presentation of important banking functions such as rewards and nominee updates.
              </p>
            </div>
          </div>

          {/* Recommendations Architecture & Flow Visuals — without containers */}
          <div className="flex flex-col gap-8 pt-4 w-full">
            <img
              src={bobEpayUserFlow}
              alt="BOB e-pay Information Architecture and User Flow"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: bobEpayUserFlow, caption: 'BOB e-pay — Information Architecture & User Flow Hierarchy' })}
              loading="lazy"
            />
            <img
              src={bobWorldUserFlow}
              alt="BOB World Information Architecture and User Flow"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: bobWorldUserFlow, caption: 'BOB World — Information Architecture & User Flow Hierarchy' })}
              loading="lazy"
            />
          </div>
        </section>

        {/* =========================================================================
            SECTION: AI-ASSISTED BANKING
        ========================================================================= */}
        <section id="ai-assisted-banking" className="flex flex-col gap-6 max-w-[820px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            AI-assisted banking
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              Some tasks still required users to navigate through several screens.
            </p>
            <p>
              I proposed an <strong className="font-semibold text-black dark:text-zinc-100">AI banking assistant</strong> that could handle certain repetitive tasks on behalf of users.
            </p>
            <p>
              Instead of making users figure out where to go, the assistant could understand what they wanted and help them complete supported tasks more directly.
            </p>
            <div className="pt-2">
              <p className="text-lg sm:text-xl text-orange-800 dark:text-orange-400 font-semibold leading-relaxed">
                <strong>Let users tell the app what they need instead of making them figure out where to go.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION: WHAT CHANGED
        ========================================================================= */}
        <section id="what-changed" className="flex flex-col gap-12">
          <div className="space-y-3 max-w-[860px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              What changed
            </h2>
          </div>

          {/* Sub-block 1: From friction to clearer journeys */}
          <div className="space-y-4 max-w-[860px]">
            <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight">
              From friction to clearer journeys.
            </h3>

            <p className="text-base text-zinc-900 dark:text-zinc-300 font-normal">
              <strong>Before → After</strong>
            </p>

            <p className="text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              Show your strongest <strong>Before → After</strong> screens here.
            </p>

            <p className="text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              Focus on the areas where your recommendations made the biggest difference:
            </p>

            <p className="text-base sm:text-lg text-orange-800 dark:text-orange-400 font-medium">
              <strong>Navigation · Task Flow · Information Hierarchy · Error Handling · Feature Discovery</strong>
            </p>
          </div>

          {/* Audit & Redesign Visuals — 3x3 Matrix layout without containers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-2 w-full">
            <img
              src={wcHomeMenu}
              alt="Home and Menu screen audit and UX recommendations"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: wcHomeMenu, caption: 'Home & Menu — Screen audit & UX recommendations' })}
              loading="lazy"
            />
            <img
              src={wcFundTransfer}
              alt="Fund Transfer journey audit and step simplification recommendations"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: wcFundTransfer, caption: 'Fund Transfer — Journey audit & step simplification' })}
              loading="lazy"
            />
            <img
              src={wcFixedDeposit}
              alt="Fixed and Systematic Deposit Plan audit and clarity recommendations"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: wcFixedDeposit, caption: 'Fixed & Systematic Deposit Plan — Screen audit & recommendations' })}
              loading="lazy"
            />
            <img
              src={wcInvestmentsProfile}
              alt="Demat, GST, IPO, and Customer Profile Update audit and recommendations"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: wcInvestmentsProfile, caption: 'Demat & Trading, GST, IPO & Profile Update — Screen audit & recommendations' })}
              loading="lazy"
            />
            <img
              src={wcChequeServices}
              alt="Cheque Services management and status inquiry audit and recommendations"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: wcChequeServices, caption: 'Cheque Services — Process audit & journey recommendations' })}
              loading="lazy"
            />
            <img
              src={wcStatementsBanking}
              alt="Account Statements, Certificates, and Internet Banking registration audit and recommendations"
              className="w-full h-auto object-contain rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setSelectedImage({ src: wcStatementsBanking, caption: 'Statements, Certificates & Internet Banking — Screen audit & recommendations' })}
              loading="lazy"
            />
          </div>

          {/* Closing note for What changed */}
          <div className="max-w-[860px] pt-2">
            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              The audit turned recurring customer frustrations into a <strong className="font-semibold text-black dark:text-white">focused set of UX improvements that the product team could act on.</strong>
            </p>
          </div>
        </section>

        {/* =========================================================================
            SECTION: WHAT I LEARNED
        ========================================================================= */}
        <section id="what-i-learned" className="flex flex-col gap-6 max-w-[820px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            What I learned
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              A banking experience can feel difficult even when every feature technically works.
            </p>
            <p>
              Good banking UX is about helping users <strong className="font-semibold text-black dark:text-zinc-100">find what they need, understand what to do, complete the task, and recover when something goes wrong.</strong>
            </p>
            <p>
              This project reinforced the importance of looking beyond individual screens and understanding the complete journey.
            </p>
          </div>
        </section>

        {/* =========================================================================
            CLOSING STATEMENT
        ========================================================================= */}
        <section id="closing-statement" className="py-12 sm:py-20 border-t border-zinc-200 dark:border-white/10 max-w-[900px]">
          <h2 className="text-2xl sm:text-4xl md:text-[42px] font-bold text-black dark:text-white tracking-tight leading-[1.25] mb-6">
            The goal wasn't to redesign banking for the sake of redesigning it.
          </h2>
          <p className="text-xl sm:text-2xl md:text-3xl text-orange-800 dark:text-orange-400 font-medium leading-relaxed">
            <strong>It was to remove the friction that made everyday tasks harder than they needed to be.</strong>
          </p>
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
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-orange-800 hover:text-orange-950 dark:text-orange-400 dark:hover:text-orange-300 font-semibold transition-colors cursor-pointer group"
            >
              <span>Next Case Study</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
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
                <span className="material-symbols-outlined text-lg">close</span>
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
