import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import axisVisual from '../assets/images/axis_amc_wealth_1788106472766.jpg';
import { AxisAMCLogo } from './BrandLogos';
import {
  ArtifactPlaceholder,
  AxisEcosystemDiagram,
  AxisOwnershipVisual,
  AxisInvestorJourneyDiagram,
  AxisTrustComplianceDiagram,
} from './axis/AxisDiagrams';

interface AxisAMCCaseStudyProps {
  onBack: () => void;
  onNextCaseStudy?: () => void;
  onOpenContact?: () => void;
}

const RESPONSIBILITIES = [
  'UX research and existing experience audits.',
  'Stakeholder discussions and requirements analysis.',
  'User journey mapping and pain-point identification.',
  'Information architecture and user flows.',
  'Wireframing and interaction design.',
  'UI design and responsive experiences.',
  'Design system and component creation.',
  'Developer handoff and design reviews.',
];

const COLLABORATORS = [
  'Product Managers and Product Owners.',
  'Business stakeholders and Business Analysts.',
  'Designers.',
  'Developers and engineering teams.',
  'QA teams.',
  'Leadership stakeholders.',
];

const JOURNEY_APPROACH = [
  'Breaking complex processes into manageable steps.',
  'Improving information hierarchy and navigation.',
  'Designing clear forms, validation and error patterns.',
  'Accommodating different investor requirements.',
  'Maintaining consistency across web and mobile.',
];

const DESIGN_LANGUAGE_FOCUS = [
  {
    title: 'Brand-aligned typography and colours',
    desc: 'Rooted visual decisions in Axis AMC brand expression for immediate recognition and readability.',
  },
  {
    title: 'Visual hierarchy',
    desc: 'Structured type scale, spacing and emphasis so financial details scan cleanly on dense screens.',
  },
  {
    title: 'Reusable UI components',
    desc: 'Established shared inputs, selectors, navigation elements and feedback patterns to reduce duplication.',
  },
  {
    title: 'Consistent interaction patterns',
    desc: 'Standardised states for hover, focus, validation and confirmation across user-facing flows.',
  },
  {
    title: 'Responsive design foundations',
    desc: 'Aligned grids and layout rules so experiences adapt gracefully between desktop web and mobile screens.',
  },
  {
    title: 'Consistency across product experiences',
    desc: 'Created recognisable design patterns while allowing individual products to meet their own functional requirements.',
  },
];

const IMPACT_POINTS = [
  {
    title: 'Digital adoption',
    desc: "Supported adoption of Axis AMC's own digital investment channels.",
  },
  {
    title: 'Investor accessibility',
    desc: 'Brought essential investor journeys online.',
  },
  {
    title: 'Business expansion',
    desc: 'Enabled access to an expanding portfolio of financial products.',
  },
  {
    title: 'Operational digitisation',
    desc: 'Supported digital operations and a growing investor base.',
  },
];

export const AxisAMCCaseStudy: React.FC<AxisAMCCaseStudyProps> = ({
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
    <article className="relative w-full bg-white text-zinc-950 dark:bg-[#09090b] dark:text-[#e4e4e7] min-h-screen selection:bg-rose-500/25 selection:text-rose-900 dark:selection:text-rose-200">
      {/* Top Header Navigation — matches master reference */}
      <header className="sticky top-20 z-30 w-full bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-lg border-b border-zinc-200 dark:border-white/10 px-6 sm:px-12 py-4">
        <div className="max-w-[1080px] mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-800 hover:text-rose-800 dark:text-zinc-400 dark:hover:text-rose-300 transition-colors cursor-pointer group"
            aria-label="Return to Selected Work"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Back to Selected Work</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-900 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-300 text-[11px] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 dark:bg-rose-400 animate-pulse" />
              Wealth Management · Investment Platforms
            </span>
          </div>
        </div>
      </header>

      {/* Main Editorial Reading Column — matches master reference */}
      <div className="max-w-[1080px] mx-auto px-6 sm:px-10 md:px-12 py-16 sm:py-24 flex flex-col gap-24 sm:gap-32">
        {/* =========================================================================
            HEADER & HERO SECTION
        ========================================================================= */}
        <section id="hero-section" className="flex flex-col gap-10">
          <div className="space-y-6 max-w-[900px]">
            <div className="flex items-center gap-3">
              <AxisAMCLogo className="h-8 sm:h-9 w-auto" />
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-[56px] font-extrabold text-black dark:text-white tracking-tight leading-[1.12]">
              From Offline Investment Journeys to a Connected Digital Ecosystem
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl text-zinc-900 dark:text-zinc-200 font-light leading-relaxed">
              Designing digital investment experiences for an expanding asset management business.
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
                  Axis AMC through NeoSOFT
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
                  11 months · IC, Agile cross-functional · Web &amp; Mobile
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Read
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  4 min
                </span>
              </div>
            </div>
          </div>

          {/* Supplied Visual Asset matching master reference */}
          <figure className="w-full max-w-[1080px] space-y-2.5">
            <img
              src={axisVisual}
              alt="Axis AMC Digital Investment Ecosystem showcase visual"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain max-h-[640px] rounded-2xl cursor-pointer hover:opacity-95 transition-opacity"
              onClick={() =>
                setSelectedImage({
                  src: axisVisual,
                  caption: 'Axis AMC — Illustrative digital ecosystem showcase (selected live screens remain under NDA)',
                })
              }
            />
            <figcaption className="text-xs text-zinc-700 dark:text-zinc-400 flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
              <span>Axis AMC — Digital investment experience showcase</span>
              <span>Illustrative concept visual · Selected screens remain under NDA</span>
            </figcaption>
          </figure>
        </section>

        {/* =========================================================================
            01. THE BIGGER PICTURE
        ========================================================================= */}
        <section id="section-01-bigger-picture" className="flex flex-col gap-6 max-w-[900px]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            01. The Bigger Picture — From Offline Investment Processes to a Direct Digital Investment Ecosystem.
          </h2>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              Investors traditionally relied on offline processes and external platforms such as Groww and Zerodha for investment-related activities.
            </p>
            <p>
              Axis AMC wanted to establish its own direct digital investment channel, giving investors a secure way to access its services directly. Relationship Managers played an important role in encouraging investors to transact through Axis AMC's own digital platform.
            </p>
            <p>
              At the same time, the business was expanding into PMS, AIF, SIF, GIFT City, MSME and goal-based investment offerings—building toward a connected digital ecosystem capable of supporting evolving investor needs and a growing portfolio.
            </p>
          </div>
        </section>

        {/* =========================================================================
            02. AN ECOSYSTEM, MULTIPLE NEEDS
        ========================================================================= */}
        <section id="section-02-ecosystem" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              02. An Ecosystem, Multiple Needs — Different Customer Segments. Dedicated Experiences. Connected Operations.
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              <p>
                The central Axis AMC website acts as a product discovery and navigation layer. A common website and header navigation bring multiple business verticals together, directing users to each dedicated page or experience rather than forcing every product into a single application or shared login.
              </p>
              <p>
                Together, these customer-facing experiences connect with internal operational portals supporting Relationship Managers and operations teams.
              </p>
            </div>
          </div>

          <AxisEcosystemDiagram />
        </section>

        {/* =========================================================================
            03. WHERE I MADE AN IMPACT
        ========================================================================= */}
        <section id="section-03-impact-ownership" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-5 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              03. Where I Made an Impact — Owning Product Experiences and Shaping Critical Investor Journeys.
            </h2>

            <p className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 border-l-4 border-l-rose-600 dark:bg-[#111114] dark:border-white/10 dark:border-l-rose-400 text-base sm:text-lg text-zinc-950 dark:text-zinc-200 font-medium leading-relaxed">
              As a Senior Product Designer, I owned the GIFT City, MSME, PMS and AIF experiences, along with KYC, onboarding and folio creation journeys within Mutual Funds. I also contributed selected screens across other modules.
            </p>
          </div>

          <AxisOwnershipVisual />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px]">
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-black dark:text-white">
                End-to-end responsibilities
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-zinc-900 dark:text-zinc-300">
                {RESPONSIBILITIES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-black dark:text-white">
                Collaboration &amp; working model
              </h3>
              <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
                Individual contributor within an Agile cross-functional team collaborating with:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-zinc-900 dark:text-zinc-300">
                {COLLABORATORS.map((person) => (
                  <li key={person} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400 mt-2 shrink-0" />
                    <span>{person}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* =========================================================================
            04. CONNECTING THE INVESTOR JOURNEY
        ========================================================================= */}
        <section id="section-04-investor-journey" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-5 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              04. Connecting the Investor Journey — Making Essential Investment Journeys Easier to Navigate.
            </h2>

            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              Focusing on KYC, investor onboarding and folio creation within Mutual Funds, my design approach centred on:
            </p>

            <ul className="space-y-3.5 pl-2 text-base sm:text-lg text-zinc-900 dark:text-zinc-300">
              {JOURNEY_APPROACH.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400 mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-base sm:text-lg text-black dark:text-white font-medium pt-1">
              The objective was to make essential financial journeys accessible, understandable and reliable.
            </p>
          </div>

          <AxisInvestorJourneyDiagram />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <ArtifactPlaceholder
              label="Journey Map"
              title="KYC, Onboarding & Folio Creation Flow"
              description="Reserved for approved journey maps showing investor paths, branching requirements and friction points."
            />
            <ArtifactPlaceholder
              label="Wireframes & Screens"
              title="Web & Mobile Onboarding Comparison"
              description="Reserved for selected approved wireframes and final responsive product screens once released from NDA."
            />
          </div>
        </section>

        {/* =========================================================================
            05. CREATING A CONSISTENT EXPERIENCE
        ========================================================================= */}
        <section id="section-05-consistent-experience" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              05. Creating a Consistent Experience — One Coherent Design Language Across Multiple Digital Experiences.
            </h2>

            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              The objective was to create recognisable design patterns while allowing individual products to meet their own functional requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px]">
            {DESIGN_LANGUAGE_FOCUS.map((item) => (
              <div
                key={item.title}
                className="p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-2.5 hover:border-rose-500/40 dark:hover:border-rose-400/30 transition-colors"
              >
                <h3 className="text-base sm:text-lg font-bold text-black dark:text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <ArtifactPlaceholder
              label="Foundations & Components"
              title="Typography, Colour Tokens & Core UI Components"
              description="Reserved for approved Axis AMC foundation sheets and reusable component states."
            />
            <ArtifactPlaceholder
              label="Selected Interfaces"
              title="Consistent Patterns Across Product Experiences"
              description="Reserved for approved cross-product interface examples demonstrating shared design language."
            />
          </div>
        </section>

        {/* =========================================================================
            06. DESIGNING FOR TRUST, SECURITY & COMPLIANCE
        ========================================================================= */}
        <section id="section-06-trust-security" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              06. Designing for Trust, Security &amp; Compliance — Making Security and Privacy Integral to the Financial Experience.
            </h2>

            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              Financial product design must account for sensitive customer information, identity verification, financial transactions, privacy and regulatory requirements as core product-design considerations.
            </p>
          </div>

          <AxisTrustComplianceDiagram />

          <p className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 border-l-4 border-l-rose-600 dark:bg-[#111114] dark:border-white/10 dark:border-l-rose-400 text-base sm:text-lg text-zinc-950 dark:text-zinc-200 font-medium leading-relaxed max-w-[900px]">
            The objective was to balance usability with security, ensuring customers could understand their actions and make financial decisions with confidence.
          </p>
        </section>

        {/* =========================================================================
            07. THE IMPACT & WHAT I LEARNED
        ========================================================================= */}
        <section id="section-07-impact-learned" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              07. The Impact &amp; What I Learned — Enabling More Accessible and Connected Investment Experiences.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px]">
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-5">
              <div className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold">
                The Impact
              </div>
              <ul className="space-y-4 text-sm sm:text-base text-zinc-900 dark:text-zinc-300">
                {IMPACT_POINTS.map((item) => (
                  <li key={item.title} className="space-y-1">
                    <strong className="block text-black dark:text-white font-semibold">
                      {item.title}:
                    </strong>
                    <span className="leading-relaxed">{item.desc}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-400 italic pt-2 border-t border-zinc-200 dark:border-white/10">
                Specific performance metrics were not publicly available. Outcomes are presented qualitatively.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 space-y-4">
              <div className="text-xs uppercase tracking-widest text-rose-900 dark:text-rose-400 font-semibold">
                What I Learned
              </div>
              <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                This engagement strengthened my ability to simplify complex financial workflows, design for trust and regulatory compliance, balance business and technical requirements, and collaborate across teams to deliver end-to-end product experiences.
              </p>
            </div>
          </div>

          {/* Confidentiality Notice — subtle, matching Q-Fund/Crime */}
          <div className="p-5 sm:p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 border-l-4 border-l-zinc-400 dark:border-l-white/20 max-w-[900px]">
            <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              Some product screens and experiences remain under NDA, including work scheduled for upcoming launches. I will showcase additional work here as it becomes publicly available and I receive the necessary permission.
            </p>
          </div>
        </section>

        {/* Closing Statement — matches BOB & Crime */}
        <section id="closing-statement" className="py-12 sm:py-20 border-t border-zinc-200 dark:border-white/10 max-w-[900px]">
          <h2 className="text-2xl sm:text-4xl md:text-[42px] font-bold text-black dark:text-white tracking-tight leading-[1.25]">
            Great financial product design makes complex services accessible without compromising{' '}
            <span className="text-rose-800 dark:text-rose-400">
              trust, security or business integrity.
            </span>
          </h2>
        </section>

        {/* Footer Navigation — exact master reference */}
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
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-rose-800 hover:text-rose-950 dark:text-rose-400 dark:hover:text-rose-300 font-semibold transition-colors cursor-pointer group"
            >
              <span>Next Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Lightbox Modal — exact master reference (matches Q-Fund & BOB) */}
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
