"use client";

import React from "react";
import { motion } from "framer-motion";
import { educationData, skillsData, processSteps, personalInfo, translations } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { Search, Lightbulb, PenTool, Code, Send } from "lucide-react";

export default function EducationSkills() {
  const { lang } = useLanguage();

  const iconMap = {
    Search: <Search size={18} className="text-[#ff1e27]" />,
    Lightbulb: <Lightbulb size={18} className="text-[#ff1e27]" />,
    PenTool: <PenTool size={18} className="text-[#ff1e27]" />,
    Code: <Code size={18} className="text-[#ff1e27]" />,
    Send: <Send size={18} className="text-[#ff1e27]" />,
  };

  return (
    <section id="education-skills" className="py-20 bg-[#09090b] relative">
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Education & Skills (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-10"
          >
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-white uppercase">
                  {translations.educationSkills.heading[lang]}
                </h2>
              </div>

              {/* Education Sub-section */}
              <div className="space-y-6 mb-10">
                <h3 className="text-xs font-extrabold tracking-[0.2em] text-[#ff1e27] uppercase">
                  {translations.educationSkills.eduTitle[lang]}
                </h3>
                <div className="space-y-4">
                  {educationData.map((edu, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-[#121216] border border-white/10 hover:border-white/20 transition-all flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">
                          {edu.degree[lang]}
                        </h4>
                        <p className="text-xs text-zinc-400">
                          {edu.institution[lang]}
                        </p>
                      </div>
                      <span className="text-xs font-extrabold text-[#ff1e27] whitespace-nowrap">
                        {edu.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Sub-section */}
              <div className="space-y-4">
                <h3 className="text-xs font-extrabold tracking-[0.2em] text-[#ff1e27] uppercase">
                  {translations.educationSkills.skillsTitle[lang]}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {skillsData.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-[#121216] border border-white/10 text-xs font-extrabold tracking-wider text-zinc-300 hover:text-white hover:border-[#ff1e27] hover:bg-zinc-900 transition-all cursor-default shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Middle Column: Work Process (4 Cols) */}
          <motion.div
            id="process"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-white uppercase">
                {translations.educationSkills.processHeading[lang]}
              </h2>
            </div>

            <div className="space-y-4">
              {processSteps.map((step) => (
                <div
                  key={step.step}
                  className="p-5 rounded-xl bg-[#121216] border border-white/10 hover:border-[#ff1e27]/60 transition-all flex items-start gap-4"
                >
                  <span className="font-display text-sm font-extrabold text-[#ff1e27] pt-0.5">
                    {step.step}
                  </span>
                  <div className="h-10 w-10 rounded-full bg-zinc-950 border border-white/10 flex items-center justify-center shrink-0">
                    {iconMap[step.iconName]}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-extrabold tracking-wider text-white uppercase">
                      {step.title[lang]}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {step.description[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Crimson Red Quote Card (3 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3 flex flex-col justify-between p-8 rounded-2xl bg-gradient-to-b from-[#8b0000] to-[#400000] border border-[#ff1e27]/30 shadow-2xl relative overflow-hidden min-h-[440px]"
          >
            {/* Background quote opacity watermark */}
            <span className="absolute -top-6 -left-4 text-9xl font-serif text-white/5 pointer-events-none select-none">
              “
            </span>

            <div className="relative z-10 space-y-6">
              <span className="text-5xl font-serif text-[#ff1e27] block leading-none">
                “
              </span>
              <p className="text-lg font-medium text-white leading-relaxed tracking-wide">
                {personalInfo.quoteCard.quote[lang]}
              </p>
              <p className="font-script text-4xl text-zinc-200">
                {personalInfo.quoteCard.signature[lang]}
              </p>
            </div>

            <div className="relative z-10 pt-8 border-t border-white/10">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-zinc-200 hover:text-white uppercase group"
              >
                <span>{personalInfo.quoteCard.cta[lang]}</span>
                <span className="text-[#ff1e27] group-hover:translate-x-1 transition-transform">
                  +
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
