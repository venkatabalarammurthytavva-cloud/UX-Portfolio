import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AppIcon } from './AppIcon';
import tedVisual from '../assets/images/ted_platform_visual_1788106429517.jpg';

interface EngineeringIntelligenceCaseStudyProps {
  onBack: () => void;
  onNextCaseStudy?: () => void;
  onOpenContact?: () => void;
}

export const EngineeringIntelligenceCaseStudy: React.FC<EngineeringIntelligenceCaseStudyProps> = ({
  onBack,
  onNextCaseStudy,
}) => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const decisionMakers = [
    {
      title: 'CTOs & CIOs',
      desc: 'Gain visibility into engineering performance and business outcomes.',
      icon: 'insights',
    },
    {
      title: 'Engineering Leaders',
      desc: 'Monitor team activities, engineering performance and delivery efficiency.',
      icon: 'groups',
    },
    {
      title: 'Delivery Managers',
      desc: 'Track projects, workflows, dependencies and progress.',
      icon: 'view_timeline',
    },
    {
      title: 'Compliance Teams',
      desc: 'Manage compliance activities and maintain audit visibility.',
      icon: 'verified_user',
    },
    {
      title: 'Project Managers',
      desc: 'Oversee project execution, risks, issues and dependencies.',
      icon: 'task_alt',
    },
  ];

  const productOpportunities = [
    'Monitor engineering performance through dashboards and customised metrics.',
    'Understand delivery efficiency through Value Stream Management.',
    'Connect information across development, quality, deployment and business systems.',
    'Manage workflows, risks, issues and dependencies.',
    'Improve audit and compliance visibility.',
    'Understand team capabilities through Maturity Assessment.',
    'Bring multiple tools and data sources together through integrations.',
  ];

  const deliverySteps = [
    'Wireframes',
    'Design System',
    'UI Design',
    'Prototyping',
    'Development Handoffs',
    'Testing & Iterations',
    'Product Launch',
  ];

  const designResponsibilities = [
    'Built wireframes to establish screen structures and workflows.',
    'Created a reusable design system to maintain consistency across modules.',
    'Designed high-fidelity interfaces for different product capabilities.',
    'Collaborated with stakeholders and incorporated feedback through multiple iterations.',
    'Handed over design assets to developers regularly to support ongoing implementation.',
    'Reviewed testing-team issues in JIRA and made necessary design changes.',
    'Continued supporting development and refinements through production launch.',
  ];

  const publishedImpactMetrics = [
    {
      value: '60%',
      label: 'improvement through unified workflows.',
    },
    {
      value: '75%',
      label: 'faster issue resolution through automation.',
    },
    {
      value: '90%',
      label: 'boost in compliance confidence.',
    },
    {
      value: '98%',
      label: 'decrease in manual report creation.',
    },
  ];

  const keyLearnings = [
    {
      title: 'Strategic product thinking',
      desc: 'Understanding how to design a SaaS product around business opportunities, user needs and market differentiation.',
    },
    {
      title: 'Design systems',
      desc: 'Learning to build structured and scalable design systems for complex enterprise products.',
    },
    {
      title: 'System thinking',
      desc: 'Understanding how individual modules, workflows and capabilities connect within a larger product.',
    },
    {
      title: 'Enterprise knowledge',
      desc: 'Developing a better understanding of enterprise terminology, SDLC and product development through stakeholder discussions.',
    },
    {
      title: 'Team collaboration',
      desc: 'Learning how to work effectively in a lean environment and grow alongside cross-functional teams.',
    },
    {
      title: 'Business impact',
      desc: 'Understanding how individual contributions come together to create a product and how its performance translates into business value.',
    },
  ];

  return (
    <article className="relative w-full bg-white text-zinc-950 dark:bg-[#09090b] dark:text-[#e4e4e7] min-h-screen selection:bg-cyan-500/25 selection:text-cyan-900 dark:selection:text-cyan-200">
      
      {/* Top Header Navigation */}
      <header className="sticky top-20 z-30 w-full bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-lg border-b border-zinc-200 dark:border-white/10 px-6 sm:px-12 py-4">
        <div className="max-w-[1080px] mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-800 hover:text-cyan-800 dark:text-zinc-400 dark:hover:text-cyan-300 transition-colors cursor-pointer group"
            aria-label="Return to Selected Work"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Back to Selected Work</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-900 dark:bg-cyan-500/10 dark:border-cyan-500/30 dark:text-cyan-300 text-[11px] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400 animate-pulse" />
              Enterprise SaaS · Engineering Intelligence · DevOps
            </span>
          </div>
        </div>
      </header>

      {/* Main Reading Column */}
      <div className="max-w-[1080px] mx-auto px-6 sm:px-10 md:px-12 py-16 sm:py-24 flex flex-col gap-20 sm:gap-28">

        {/* =========================================================================
            HEADER & HERO
        ========================================================================= */}
        <section id="hero-section" className="flex flex-col gap-8">
          <div className="space-y-4 max-w-[900px]">
            <h1 className="text-3xl sm:text-5xl md:text-[54px] font-extrabold text-black dark:text-white tracking-tight leading-[1.12]">
              Engineering Intelligence Platform
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl text-zinc-900 dark:text-zinc-300 font-light leading-relaxed">
              Bringing engineering, delivery and business visibility into one platform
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
                  TED · Enterprise Value Stream Intelligence
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Role
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  Product Designer
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Team
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  Enterprise Observability · Designers, Data Scientists & Platform Engineers
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
                  Read
                </span>
                <span className="block text-sm sm:text-base font-medium text-black dark:text-white leading-snug">
                  6 min
                </span>
              </div>
            </div>
          </div>

          {/* Supplied Visual Asset without container */}
          <div className="w-full max-w-[1080px] overflow-hidden">
            <img
              src={tedVisual}
              alt="Engineering Intelligence Platform Interface"
              className="w-full h-auto object-contain max-h-[640px] rounded-2xl"
            />
          </div>
        </section>

        {/* =========================================================================
            01. BACKGROUND
        ========================================================================= */}
        <section id="section-01-background" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            01. Background — Building a product around an opportunity
          </h3>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              Engineering organisations use multiple tools to manage development, delivery, compliance and project activities. But understanding how everything connects and identifying where improvements are needed can be challenging for leadership.
            </p>
            <p>
              Recognising this opportunity, our company's Founder and CEO envisioned building an enterprise platform that could bring these activities together, solve real operational challenges and establish a differentiated product in the market.
            </p>
            <p className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 border-l-4 border-l-cyan-600 dark:bg-[#111114] dark:border-white/10 dark:border-l-cyan-400 text-zinc-950 dark:text-zinc-200 font-medium">
              This was an internally initiated product, not a client-commissioned project.
            </p>
          </div>
        </section>

        {/* =========================================================================
            02. WHO WE DESIGNED FOR
        ========================================================================= */}
        <section id="section-02-who-we-designed-for" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            02. Who we designed for — Understanding the decision-makers
          </h3>

          <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            The platform was designed primarily for people responsible for engineering performance, delivery and organisational governance.
          </p>

          <div className="grid grid-cols-1 gap-3.5 pt-2">
            {decisionMakers.map((dm) => (
              <div
                key={dm.title}
                className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 flex items-start gap-4 shadow-sm hover:border-cyan-500/40 dark:hover:border-cyan-400/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-800 dark:bg-cyan-500/10 dark:border-cyan-500/20 dark:text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                  <AppIcon name={dm.icon} className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base sm:text-lg font-bold text-black dark:text-white tracking-tight">
                    {dm.title}:
                  </h4>
                  <p className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 leading-relaxed">
                    {dm.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            03. PRODUCT OPPORTUNITIES
        ========================================================================= */}
        <section id="section-03-product-opportunities" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            03. Product opportunities — From fragmented information to connected visibility
          </h3>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              We saw an opportunity to bring different aspects of engineering operations into one connected platform.
            </p>

            <p className="text-black dark:text-white font-medium">
              The product was designed to help organisations:
            </p>

            <ul className="space-y-3.5 pl-2">
              {productOpportunities.map((opportunity) => (
                <li key={opportunity} className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400 mt-2.5 shrink-0" />
                  <span className="text-zinc-900 dark:text-zinc-300">{opportunity}</span>
                </li>
              ))}
            </ul>

            <p className="pt-2">
              The goal was to give leaders a clearer understanding of how their engineering organisations operate and where improvements are needed.
            </p>
          </div>
        </section>

        {/* =========================================================================
            04. PRODUCT DEFINITION
        ========================================================================= */}
        <section id="section-04-product-definition" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            04. Product definition — Prioritising what matters
          </h3>

          <div className="space-y-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              With the business vision established, our CEO and Founder discussed product opportunities and requirements with internal stakeholders.
            </p>
            <p>
              We worked together to identify and prioritise the capabilities that would form the product.
            </p>
            <p>
              Rather than building everything at once, feature prioritisation helped define what needed to be developed and how different capabilities would come together.
            </p>
            <p>
              This established the foundation for the product's modules, workflows and overall experience.
            </p>
          </div>
        </section>

        {/* =========================================================================
            05. FROM DESIGN TO LAUNCH
        ========================================================================= */}
        <section id="section-05-design-to-launch" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            05. From design to launch — Turning the vision into a product
          </h3>

          <div className="space-y-6 text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            <p>
              I was involved throughout the product journey, from the initial concept and wireframes to production launch.
            </p>

            <div className="space-y-3">
              <p className="text-black dark:text-white font-medium">
                My design and delivery process included:
              </p>

              {/* Step Flow Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-semibold text-black dark:text-white">
                  {deliverySteps.map((step, index) => (
                    <React.Fragment key={step}>
                      <span className="px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-950 dark:bg-white/5 dark:border-white/10 dark:text-zinc-200">
                        {step}
                      </span>
                      {index < deliverySteps.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-cyan-800 dark:text-cyan-400 shrink-0" strokeWidth={2} aria-hidden="true" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <p>
              I worked closely with stakeholders, developers and the testing team across multiple sprints.
            </p>

            <ul className="space-y-3.5 pl-2">
              {designResponsibilities.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400 mt-2.5 shrink-0" />
                  <span className="text-zinc-900 dark:text-zinc-300">{item}</span>
                </li>
              ))}
            </ul>

            <p className="pt-2">
              The process involved continuous collaboration rather than treating design as a one-time handoff.
            </p>
          </div>
        </section>

        {/* =========================================================================
            06. PRODUCT IMPACT
        ========================================================================= */}
        <section id="section-06-product-impact" className="flex flex-col gap-8 max-w-[1080px]">
          <div className="space-y-4 max-w-[900px]">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
              06. Product impact — Beyond the design screens
            </h3>

            <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
              The product's published results demonstrate the value it delivers to organisations.
            </p>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-[1080px]">
            {publishedImpactMetrics.map((metric) => (
              <div
                key={metric.value}
                className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 flex flex-col gap-2 shadow-sm dark:shadow-md hover:border-cyan-500/40 dark:hover:border-cyan-400/30 transition-colors"
              >
                <div className="text-4xl sm:text-5xl font-extrabold text-cyan-800 dark:text-cyan-400 tracking-tight">
                  {metric.value}
                </div>
                <div className="text-sm sm:text-base text-zinc-900 dark:text-zinc-300 font-medium leading-snug">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Customer Testimonial & Results Context */}
          <div className="space-y-6 max-w-[900px]">
            <div className="p-6 sm:p-7 rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-[#111114] dark:border-white/10 border-l-4 border-l-cyan-600 dark:border-l-cyan-400 space-y-2">
              <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-200 leading-relaxed">
                A customer testimonial also reported approximately <strong className="text-black dark:text-white font-semibold">400 man-hours saved</strong> and <strong className="text-black dark:text-white font-semibold">7.8% of the compliance budget saved</strong> for internal audit and uplift preparation.
              </p>
            </div>

            <p className="text-sm sm:text-base text-zinc-800 dark:text-zinc-400 leading-relaxed italic">
              These are company-published product and customer results achieved as the product evolved. They reflect the collective work behind the product, including my contribution during its development, rather than outcomes attributable solely to my design work.
            </p>
          </div>
        </section>

        {/* =========================================================================
            07. WHAT I LEARNED
        ========================================================================= */}
        <section id="section-07-what-i-learned" className="flex flex-col gap-6 max-w-[900px]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white tracking-tight">
            07. What I learned — Growing beyond interface design
          </h3>

          <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
            This project changed how I approach product design.
          </p>

          <ul className="space-y-4 pl-2">
            {keyLearnings.map((learning) => (
              <li key={learning.title} className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400 mt-2.5 shrink-0" />
                <div className="text-base sm:text-lg leading-relaxed">
                  <strong className="text-black dark:text-white font-semibold">{learning.title}:</strong>{' '}
                  <span className="text-zinc-900 dark:text-zinc-300">{learning.desc}</span>
                </div>
              </li>
            ))}
          </ul>

          <p className="text-base sm:text-lg text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed pt-2">
            For me, this was more than a UI design project. It was an opportunity to understand how an enterprise SaaS product is conceived, designed, developed and brought to market.
          </p>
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
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-800 hover:text-cyan-950 dark:text-cyan-400 dark:hover:text-cyan-300 font-semibold transition-colors cursor-pointer group"
            >
              <span>Next Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

      </div>
    </article>
  );
};
