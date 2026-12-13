import React, { useState, useEffect } from 'react';
import { StarrySky } from './StarrySky';

export const Hero: React.FC = () => {
  const titles = ["Product Designer", "UI/UX Designer", "B2B SaaS Architect", "FinTech Specialist"];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        setIsFading(false);
      }, 300);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-12 sm:py-16 md:py-20 flex items-center justify-center overflow-hidden border-b border-zinc-200 dark:border-[#27272A] bg-[#eaeef1] dark:bg-[#0D0D0E] transition-colors duration-300">
      {/* Desert Daylight Sky (Light) / Starry Night Sky (Dark) */}
      <StarrySky />

      {/* Architect Dot / Line Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none grid-bg opacity-30 dark:opacity-80" aria-hidden="true" />

      {/* Structural Vertical Grid Guidelines (Architect Enterprise style matching About page) */}
      <div className="absolute inset-0 pointer-events-none z-0 hidden lg:block" aria-hidden="true">
        <div className="absolute top-0 bottom-0 left-[25%] w-[1px] bg-zinc-900/[0.05] dark:bg-[#27272A]/40" />
        <div className="absolute top-0 bottom-0 left-[50%] w-[1px] bg-zinc-900/[0.05] dark:bg-[#27272A]/40" />
        <div className="absolute top-0 bottom-0 left-[75%] w-[1px] bg-zinc-900/[0.05] dark:bg-[#27272A]/40" />
      </div>

      {/* Ambient Radial Lighting Glow (Dark Mode Cosmos Accent) */}
      <div className="hidden dark:flex absolute inset-0 z-0 pointer-events-none items-center justify-center" aria-hidden="true">
        <div className="w-[600px] sm:w-[850px] h-[450px] sm:h-[600px] bg-emerald-500/10 rounded-full blur-[140px] opacity-60" />
      </div>

      {/* Soft Vignette Masking (Dark Mode) */}
      <div className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0D0D0E_85%)] z-0 pointer-events-none" aria-hidden="true" />

      {/* Floating Animated Metric Cards */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden lg:block overflow-hidden max-w-[1400px] mx-auto" aria-hidden="true">
        {/* Stat 1: 5+ Years */}
        <div className="absolute top-[8%] left-[5%] rotate-[-3deg] animate-float bg-white/90 dark:bg-[#0D0D0E]/80 backdrop-blur-xl border border-zinc-200/90 dark:border-white/15 p-4 rounded-xl flex flex-col items-center pointer-events-auto hover:border-zinc-300 dark:hover:border-white/30 transition-all shadow-[0_8px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
          <span className="font-display text-3xl font-bold text-[#c92a10] dark:text-[#ff4d2d] mb-1">5+</span>
          <span className="font-label-caps text-[10px] uppercase tracking-widest text-zinc-800 dark:text-[#e2e3e7]">Years of Experience</span>
        </div>

        {/* Stat 2: 10+ Projects */}
        <div className="absolute bottom-[8%] left-[5%] rotate-[4deg] animate-float-delayed bg-white/90 dark:bg-[#0D0D0E]/80 backdrop-blur-xl border border-zinc-200/90 dark:border-white/15 p-4 rounded-xl flex flex-col items-center pointer-events-auto hover:border-zinc-300 dark:hover:border-white/30 transition-all shadow-[0_8px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
          <span className="font-display text-3xl font-bold text-[#1e40af] dark:text-[#2d5bff] mb-1">10+</span>
          <span className="font-label-caps text-[10px] uppercase tracking-widest text-zinc-800 dark:text-[#e2e3e7]">Projects Completed</span>
        </div>

        {/* Stat 3: 9+ Domains */}
        <div className="absolute top-[8%] right-[5%] rotate-[-2deg] animate-float-slow bg-white/90 dark:bg-[#0D0D0E]/80 backdrop-blur-xl border border-zinc-200/90 dark:border-white/15 p-4 rounded-xl flex flex-col items-center pointer-events-auto hover:border-zinc-300 dark:hover:border-white/30 transition-all shadow-[0_8px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
          <span className="font-display text-3xl font-bold text-emerald-700 dark:text-[#10b981] mb-1">9+</span>
          <span className="font-label-caps text-[10px] uppercase tracking-widest text-zinc-800 dark:text-[#e2e3e7]">DOMAINS</span>
        </div>

        {/* Stat 4: 0 Escalations */}
        <div className="absolute bottom-[8%] right-[5%] rotate-[5deg] animate-float bg-white/90 dark:bg-[#0D0D0E]/80 backdrop-blur-xl border border-zinc-200/90 dark:border-white/15 p-4 rounded-xl flex flex-col items-center pointer-events-auto hover:border-zinc-300 dark:hover:border-white/30 transition-all shadow-[0_8px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
          <span className="font-display text-3xl font-bold text-black dark:text-white mb-1">0</span>
          <span className="font-label-caps text-[10px] uppercase tracking-widest text-zinc-800 dark:text-[#e2e3e7]">Escalations</span>
        </div>
      </div>

      {/* Main Center Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-4 sm:gap-5 pt-4 sm:pt-6">
        <h1 className="font-display text-[52px] sm:text-[80px] md:text-[110px] font-bold text-black dark:text-white tracking-tighter leading-[0.92] mb-2 dark:drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
          Hi, I'm <span className="text-emerald-900 dark:text-emerald-400">Balaram!</span>
        </h1>

        <p className="font-body-md text-lg sm:text-xl md:text-2xl text-zinc-900 dark:text-zinc-100 max-w-2xl leading-relaxed dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          I'm a{' '}
          <span className="inline-block min-w-[190px] text-center align-middle" aria-live="polite" aria-atomic="true">
            <span
              className={`inline-block font-display font-bold px-3 py-1 rounded-lg transform -skew-x-3 transition-opacity duration-300 ease-in-out text-amber-950 bg-amber-300/75 border border-amber-500/60 dark:text-[#ffff04] dark:bg-[#ffff04]/15 dark:border-[#ffff04]/40 shadow-sm dark:shadow-md ${
                isFading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              {titles[currentTitleIndex]}
            </span>
          </span>{' '}
          building end-to-end digital experiences from scratch for any industry or screen. When I close Figma, you'll find me producing music.
        </p>

        {/* Mobile Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-lg mt-4 lg:hidden" aria-label="Career statistics">
          <div className="bg-white border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-3 rounded-lg text-center shadow-xs">
            <div className="text-2xl font-bold text-[#c92a10] dark:text-[#ff4d2d]">5+</div>
            <div className="text-[10px] font-label-caps text-zinc-800 dark:text-zinc-300 uppercase">Years Exp</div>
          </div>
          <div className="bg-white border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-3 rounded-lg text-center shadow-xs">
            <div className="text-2xl font-bold text-[#1e40af] dark:text-[#2d5bff]">10+</div>
            <div className="text-[10px] font-label-caps text-zinc-800 dark:text-zinc-300 uppercase">Projects</div>
          </div>
          <div className="bg-white border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-3 rounded-lg text-center shadow-xs">
            <div className="text-2xl font-bold text-emerald-700 dark:text-[#10b981]">9+</div>
            <div className="text-[10px] font-label-caps text-zinc-800 dark:text-zinc-300 uppercase">Domains</div>
          </div>
          <div className="bg-white border border-zinc-200 dark:bg-[#1A1A1C] dark:border-[#27272A] p-3 rounded-lg text-center shadow-xs">
            <div className="text-2xl font-bold text-black dark:text-white">0</div>
            <div className="text-[10px] font-label-caps text-zinc-800 dark:text-zinc-300 uppercase">Escalations</div>
          </div>
        </div>

        {/* Company Logos */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-8 sm:gap-14 opacity-95 dark:opacity-75 grayscale hover:grayscale-0 transition-all duration-500" aria-label="Previous companies and employers">
          <span className="font-display font-bold tracking-tighter text-2xl sm:text-3xl text-zinc-950 dark:text-white/90">NeoSOFT</span>
          <span className="font-display font-bold tracking-tighter text-2xl sm:text-3xl text-zinc-950 dark:text-white/90">Qentelli</span>
          <span className="font-display font-bold tracking-tighter text-2xl sm:text-3xl text-zinc-950 dark:text-white/90">Get Infy Solutions</span>
        </div>
      </div>
    </section>
  );
};
