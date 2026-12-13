import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedWork } from './components/FeaturedWork';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CrimeAnalyticsCaseStudy } from './components/CrimeAnalyticsCaseStudy';
import { BOBEpayCaseStudy } from './components/BOBEpayCaseStudy';
import { QFundCaseStudy } from './components/QFundCaseStudy';
import { EngineeringIntelligenceCaseStudy } from './components/EngineeringIntelligenceCaseStudy';
import { AxisAMCCaseStudy } from './components/AxisAMCCaseStudy';
import { SolutionsPage } from './components/SolutionsPage';
import { AboutSection } from './components/AboutSection';
import { ShopSection } from './components/ShopSection';
import { AIChatDrawer } from './components/AIChatDrawer';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { CaseStudy } from './types';
import { CASE_STUDIES } from './data/portfolioData';
import {
  initSmoothScroll,
  pauseSmoothScroll,
  resumeSmoothScroll,
  scrollToTop,
} from './utils/smoothScroll';

export default function App() {
  const [activeTab, setActiveTab] = useState<'work' | 'systems' | 'about' | 'shop'>('work');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [isAxisAMCOpen, setIsAxisAMCOpen] = useState<boolean>(false);
  const [isCrimeAnalyticsOpen, setIsCrimeAnalyticsOpen] = useState<boolean>(false);
  const [isBOBCaseStudyOpen, setIsBOBCaseStudyOpen] = useState<boolean>(false);
  const [isQFundCaseStudyOpen, setIsQFundCaseStudyOpen] = useState<boolean>(false);
  const [isEngineeringIntelligenceOpen, setIsEngineeringIntelligenceOpen] = useState<boolean>(false);
  const [isAIOpen, setIsAIOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);

  // Initialize Lenis smooth scroll engine
  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);

  // Pause smooth scroll when fixed overlay modals/drawers are open
  useEffect(() => {
    const isOverlayModalOpen = Boolean(selectedCaseStudy || isAIOpen || isContactOpen);
    if (isOverlayModalOpen) {
      pauseSmoothScroll();
    } else {
      resumeSmoothScroll();
    }
  }, [selectedCaseStudy, isAIOpen, isContactOpen]);

  // Check URL hash for direct links (e.g. #axis-amc, #crime-analytics, #bob-epay-ux-audit, #q-fund, #engineering-intelligence)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (
        hash === '#axis-amc' ||
        hash === '#axis-amc-wealth' ||
        hash === '#axis'
      ) {
        setIsAxisAMCOpen(true);
        setIsCrimeAnalyticsOpen(false);
        setIsBOBCaseStudyOpen(false);
        setIsQFundCaseStudyOpen(false);
        setIsEngineeringIntelligenceOpen(false);
        setSelectedCaseStudy(null);
        scrollToTop(true);
      } else if (hash === '#crime-analytics' || hash === '#crime-analytics-platform') {
        setIsCrimeAnalyticsOpen(true);
        setIsAxisAMCOpen(false);
        setIsBOBCaseStudyOpen(false);
        setIsQFundCaseStudyOpen(false);
        setIsEngineeringIntelligenceOpen(false);
        setSelectedCaseStudy(null);
        scrollToTop(true);
      } else if (
        hash === '#bob-epay-ux-audit' ||
        hash === '#bob-ux-audit' ||
        hash === '#bank-of-baroda-ux-audit' ||
        hash === '#bank-of-baroda'
      ) {
        setIsBOBCaseStudyOpen(true);
        setIsAxisAMCOpen(false);
        setIsCrimeAnalyticsOpen(false);
        setIsQFundCaseStudyOpen(false);
        setIsEngineeringIntelligenceOpen(false);
        setSelectedCaseStudy(null);
        scrollToTop(true);
      } else if (
        hash === '#q-fund' ||
        hash === '#qfund' ||
        hash === '#q-fund-lending' ||
        hash === '#q-fund-modernisation'
      ) {
        setIsQFundCaseStudyOpen(true);
        setIsAxisAMCOpen(false);
        setIsCrimeAnalyticsOpen(false);
        setIsBOBCaseStudyOpen(false);
        setIsEngineeringIntelligenceOpen(false);
        setSelectedCaseStudy(null);
        scrollToTop(true);
      } else if (
        hash === '#engineering-intelligence' ||
        hash === '#engineering-intelligence-platform' ||
        hash === '#ted-ai-platform'
      ) {
        setIsEngineeringIntelligenceOpen(true);
        setIsAxisAMCOpen(false);
        setIsCrimeAnalyticsOpen(false);
        setIsBOBCaseStudyOpen(false);
        setIsQFundCaseStudyOpen(false);
        setSelectedCaseStudy(null);
        scrollToTop(true);
      } else if (hash === '#solutions' || hash === '#systems') {
        setIsAxisAMCOpen(false);
        setIsCrimeAnalyticsOpen(false);
        setIsBOBCaseStudyOpen(false);
        setIsQFundCaseStudyOpen(false);
        setIsEngineeringIntelligenceOpen(false);
        setSelectedCaseStudy(null);
        setActiveTab('systems');
        scrollToTop(true);
      } else if (hash === '#about') {
        setIsAxisAMCOpen(false);
        setIsCrimeAnalyticsOpen(false);
        setIsBOBCaseStudyOpen(false);
        setIsQFundCaseStudyOpen(false);
        setIsEngineeringIntelligenceOpen(false);
        setSelectedCaseStudy(null);
        setActiveTab('about');
        scrollToTop(true);
      } else if (hash === '#home' || hash === '#work' || hash === '') {
        setIsAxisAMCOpen(false);
        setIsCrimeAnalyticsOpen(false);
        setIsBOBCaseStudyOpen(false);
        setIsQFundCaseStudyOpen(false);
        setIsEngineeringIntelligenceOpen(false);
        setSelectedCaseStudy(null);
        setActiveTab('work');
        scrollToTop(true);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectCaseStudy = (caseStudy: CaseStudy) => {
    if (caseStudy.id === 'axis-amc-wealth' || caseStudy.id === 'axis-amc') {
      setIsAxisAMCOpen(true);
      setIsCrimeAnalyticsOpen(false);
      setIsBOBCaseStudyOpen(false);
      setIsQFundCaseStudyOpen(false);
      setIsEngineeringIntelligenceOpen(false);
      setSelectedCaseStudy(null);
      window.history.pushState(null, '', '#axis-amc');
      scrollToTop();
    } else if (caseStudy.id === 'crime-analytics-platform') {
      setIsCrimeAnalyticsOpen(true);
      setIsAxisAMCOpen(false);
      setIsBOBCaseStudyOpen(false);
      setIsQFundCaseStudyOpen(false);
      setIsEngineeringIntelligenceOpen(false);
      setSelectedCaseStudy(null);
      window.history.pushState(null, '', '#crime-analytics');
      scrollToTop();
    } else if (caseStudy.id === 'bank-of-baroda-ux-audit') {
      setIsBOBCaseStudyOpen(true);
      setIsAxisAMCOpen(false);
      setIsCrimeAnalyticsOpen(false);
      setIsQFundCaseStudyOpen(false);
      setIsEngineeringIntelligenceOpen(false);
      setSelectedCaseStudy(null);
      window.history.pushState(null, '', '#bob-epay-ux-audit');
      scrollToTop();
    } else if (caseStudy.id === 'q-fund-lending') {
      setIsQFundCaseStudyOpen(true);
      setIsAxisAMCOpen(false);
      setIsBOBCaseStudyOpen(false);
      setIsCrimeAnalyticsOpen(false);
      setIsEngineeringIntelligenceOpen(false);
      setSelectedCaseStudy(null);
      window.history.pushState(null, '', '#q-fund');
      scrollToTop();
    } else if (caseStudy.id === 'ted-ai-platform') {
      setIsEngineeringIntelligenceOpen(true);
      setIsAxisAMCOpen(false);
      setIsCrimeAnalyticsOpen(false);
      setIsBOBCaseStudyOpen(false);
      setIsQFundCaseStudyOpen(false);
      setSelectedCaseStudy(null);
      window.history.pushState(null, '', '#engineering-intelligence');
      scrollToTop();
    } else {
      setIsAxisAMCOpen(false);
      setIsCrimeAnalyticsOpen(false);
      setIsBOBCaseStudyOpen(false);
      setIsQFundCaseStudyOpen(false);
      setIsEngineeringIntelligenceOpen(false);
      setSelectedCaseStudy(caseStudy);
    }
  };

  const handleBackToWork = () => {
    setIsAxisAMCOpen(false);
    setIsCrimeAnalyticsOpen(false);
    setIsBOBCaseStudyOpen(false);
    setIsQFundCaseStudyOpen(false);
    setIsEngineeringIntelligenceOpen(false);
    setSelectedCaseStudy(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname);
    }
    setActiveTab('work');
    scrollToTop();
  };

  const handleNextFromAxisAMC = () => {
    setIsAxisAMCOpen(false);
    setIsBOBCaseStudyOpen(true);
    window.history.pushState(null, '', '#bob-epay-ux-audit');
    scrollToTop(true);
  };

  const handleNextFromBOB = () => {
    setIsBOBCaseStudyOpen(false);
    setIsQFundCaseStudyOpen(true);
    window.history.pushState(null, '', '#q-fund');
    scrollToTop(true);
  };

  const handleNextFromCrimeAnalytics = () => {
    setIsCrimeAnalyticsOpen(false);
    setIsAxisAMCOpen(true);
    window.history.pushState(null, '', '#axis-amc');
    scrollToTop(true);
  };

  const handleNextFromQFund = () => {
    setIsQFundCaseStudyOpen(false);
    setIsEngineeringIntelligenceOpen(true);
    window.history.pushState(null, '', '#engineering-intelligence');
    scrollToTop(true);
  };

  const handleNextFromEngineeringIntelligence = () => {
    setIsEngineeringIntelligenceOpen(false);
    setIsCrimeAnalyticsOpen(true);
    window.history.pushState(null, '', '#crime-analytics');
    scrollToTop(true);
  };

  const handleTabChange = (tab: 'work' | 'systems' | 'about' | 'shop') => {
    if (
      isAxisAMCOpen ||
      isCrimeAnalyticsOpen ||
      isBOBCaseStudyOpen ||
      isQFundCaseStudyOpen ||
      isEngineeringIntelligenceOpen
    ) {
      setIsAxisAMCOpen(false);
      setIsCrimeAnalyticsOpen(false);
      setIsBOBCaseStudyOpen(false);
      setIsQFundCaseStudyOpen(false);
      setIsEngineeringIntelligenceOpen(false);
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname);
      }
    }
    setActiveTab(tab);
    scrollToTop();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-zinc-950 dark:bg-[#0D0D0E] dark:text-[#e5e2e1] transition-colors duration-300 selection:bg-emerald-500/25 selection:text-emerald-950 dark:selection:bg-emerald-500/30 dark:selection:text-emerald-300">
      {/* Skip to Main Content Link (WCAG 2.4.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-emerald-500 focus:text-black focus:font-bold focus:rounded-lg focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-black font-label-caps text-xs"
      >
        Skip to main content
      </a>

      {/* Top Fixed Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenAI={() => setIsAIOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Main View Area */}
      <main id="main-content" tabIndex={-1} className="flex-grow pt-20 flex flex-col w-full focus:outline-none">
        {isAxisAMCOpen ? (
          /* Dedicated Axis AMC Case Study Page */
          <AxisAMCCaseStudy
            onBack={handleBackToWork}
            onNextCaseStudy={handleNextFromAxisAMC}
            onOpenContact={() => setIsContactOpen(true)}
          />
        ) : isCrimeAnalyticsOpen ? (
          /* Dedicated Crime Analytics Case Study Page */
          <CrimeAnalyticsCaseStudy
            onBack={handleBackToWork}
            onNextCaseStudy={handleNextFromCrimeAnalytics}
          />
        ) : isBOBCaseStudyOpen ? (
          /* Dedicated BOB ePay & BOB World UX Audit Case Study Page */
          <BOBEpayCaseStudy
            onBack={handleBackToWork}
            onNextCaseStudy={handleNextFromBOB}
          />
        ) : isQFundCaseStudyOpen ? (
          /* Dedicated Q-Fund Lending Platform Modernisation Case Study Page */
          <QFundCaseStudy
            onBack={handleBackToWork}
            onNextCaseStudy={handleNextFromQFund}
            onOpenContact={() => setIsContactOpen(true)}
          />
        ) : isEngineeringIntelligenceOpen ? (
          /* Dedicated Engineering Intelligence Platform Case Study Page */
          <EngineeringIntelligenceCaseStudy
            onBack={handleBackToWork}
            onNextCaseStudy={handleNextFromEngineeringIntelligence}
            onOpenContact={() => setIsContactOpen(true)}
          />
        ) : (
          <>
            {activeTab === 'work' && (
              <>
                {/* Hero Section */}
                <Hero />

                {/* Featured Work Showcase */}
                <FeaturedWork
                  onSelectCaseStudy={handleSelectCaseStudy}
                />
              </>
            )}

            {/* Solutions Editorial Page */}
            {activeTab === 'systems' && (
              <SolutionsPage
                onSelectCaseStudy={handleSelectCaseStudy}
                onOpenCrimeCaseStudy={() => {
                  setIsCrimeAnalyticsOpen(true);
                  setIsBOBCaseStudyOpen(false);
                  setIsQFundCaseStudyOpen(false);
                  setSelectedCaseStudy(null);
                  window.history.pushState(null, '', '#crime-analytics');
                }}
                onOpenBOBCaseStudy={() => {
                  setIsBOBCaseStudyOpen(true);
                  setIsCrimeAnalyticsOpen(false);
                  setIsQFundCaseStudyOpen(false);
                  setSelectedCaseStudy(null);
                  window.history.pushState(null, '', '#bob-epay-ux-audit');
                }}
                onOpenQFundCaseStudy={() => {
                  setIsQFundCaseStudyOpen(true);
                  setIsCrimeAnalyticsOpen(false);
                  setIsBOBCaseStudyOpen(false);
                  setSelectedCaseStudy(null);
                  window.history.pushState(null, '', '#q-fund');
                }}
              />
            )}

            {/* About View */}
            {activeTab === 'about' && <AboutSection />}

            {/* Shop View */}
            {activeTab === 'shop' && <ShopSection />}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Modals & Drawers */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onOpenContact={() => {
          setSelectedCaseStudy(null);
          setIsContactOpen(true);
        }}
      />

      <AIChatDrawer isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
