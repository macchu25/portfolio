"use client";

import React from "react";
import { motion } from "framer-motion";
import { personalInfo, translations } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { Plus, ArrowDownRight, Sparkles } from "lucide-react";

export default function Hero() {
  const { lang } = useLanguage();

  return (
    <section className="relative min-h-[85vh] pt-28 pb-16 flex flex-col justify-between overflow-hidden bg-[#09090b]">
      {/* Background Ambient Red Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[#ff1e27]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#8b0000]/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Giant Background PORTFOLIO Typography */}
      <div className="absolute top-12 left-0 right-0 z-0 flex justify-center pointer-events-none select-none overflow-hidden">
        <h1 className="font-display font-extrabold text-[17vw] leading-none tracking-tighter text-stroke-red uppercase opacity-80">
          PORTFOLIO
        </h1>
      </div>

      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        {/* Left Column: Greeting, Name, Subtitle, Bio, Actions (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 z-20 space-y-6"
        >
          <div className="space-y-2">
            <p className="font-script text-3xl sm:text-4xl text-zinc-200 tracking-wide">
              {translations.hero.greeting[lang]}
            </p>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-none uppercase">
              {lang === "en" ? (
                <>MAC NHU HUU</>
              ) : (
                <>MẠC NHƯ HỮU</>
              )}
            </h2>
          </div>

          <div className="inline-block pt-1">
            <p className="text-xs sm:text-sm font-extrabold tracking-[0.15em] text-[#ff1e27] uppercase border-l-2 border-[#ff1e27] pl-3">
              {personalInfo.heroSubtitle[lang]}
            </p>
          </div>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
            {personalInfo.bio[lang]}
          </p>

          {/* Location status badge */}
          <div className="pt-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-300">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff1e27] animate-pulse"></span>
            <span className="text-xs uppercase tracking-widest text-zinc-400">
              {personalInfo.locationStatus[lang]}
            </span>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#ff1e27] text-white font-bold text-xs tracking-wider uppercase hover:bg-[#d90d15] transition-all red-glow"
            >
              {translations.hero.getInTouch[lang]} <ArrowDownRight size={18} />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 font-bold text-xs tracking-wider uppercase hover:border-[#ff1e27] hover:text-white transition-all"
            >
              {translations.hero.viewProjects[lang]}
            </a>
          </div>
        </motion.div>

        {/* Right Column: Quote Badge & Statistics Counters (5 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 z-20 space-y-8"
        >
          {/* Floating Quote Badge */}
          <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-center gap-4 shadow-xl hover:border-[#ff1e27]/50 transition-colors">
            <div className="h-12 w-12 rounded-2xl bg-[#ff1e27]/20 border border-[#ff1e27]/40 flex items-center justify-center text-[#ff1e27] shrink-0">
              <Sparkles size={22} />
            </div>
            <p className="text-sm text-zinc-200 font-medium leading-snug">
              {personalInfo.quoteBadge[lang]}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 bg-zinc-950/80 p-8 rounded-3xl border border-white/10">
            {personalInfo.stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-col lg:flex-row lg:items-center justify-between border-b sm:border-b-0 lg:border-b border-white/5 pb-4 lg:pb-4 last:border-0 last:pb-0"
              >
                <h3 className="font-display text-4xl sm:text-5xl font-black text-[#ff1e27]">
                  {stat.value}
                </h3>
                <p className="text-xs font-bold tracking-widest text-zinc-400 uppercase mt-1 lg:mt-0">
                  {stat.label[lang]}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-8 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
        <span className="tracking-widest uppercase font-bold text-[10px] text-zinc-400">
          ✦ {personalInfo.tagline}
        </span>
        <span className="tracking-widest uppercase font-bold text-[10px] text-zinc-400">
          {translations.hero.estPortfolio[lang]}
        </span>
      </div>
    </section>
  );
}
