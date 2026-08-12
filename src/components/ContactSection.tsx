"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { personalInfo, translations } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { Mail, Globe, Phone, MapPin, Copy, Check, Send } from "lucide-react";

export default function ContactSection() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Fullstack Web App",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", projectType: "Fullstack Web App", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-[#09090b] relative">
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        {/* Main Heading */}
        <div className="space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#ff1e27] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#ff1e27] animate-pulse"></span>
            {translations.contact.badge[lang]}
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white uppercase leading-none">
            {translations.contact.heading1[lang]} <br />
            <span className="text-[#ff1e27]">{translations.contact.heading2[lang]}</span>
          </h2>
          <p className="text-sm text-zinc-400 max-w-2xl">
            {translations.contact.subheading[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Contact Cards & Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Quick Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email Card with Copy Action */}
              <div
                onClick={handleCopyEmail}
                className="p-5 rounded-2xl bg-[#121216] border border-white/10 hover:border-[#ff1e27] transition-all cursor-pointer group relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-[#ff1e27] group-hover:bg-[#ff1e27] group-hover:text-white transition-colors">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block">
                        {translations.contact.emailCard[lang]}
                      </span>
                      <span className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors">
                        {personalInfo.contact.email}
                      </span>
                    </div>
                  </div>
                  <button className="text-zinc-400 group-hover:text-white p-1">
                    {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                  </button>
                </div>
                {copied && (
                  <span className="absolute bottom-1 right-3 text-[10px] font-bold text-emerald-400 animate-fade-in">
                    {translations.contact.emailCopied[lang]}
                  </span>
                )}
              </div>

              {/* Website Card */}
              <a
                href={`https://${personalInfo.contact.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#121216] border border-white/10 hover:border-[#ff1e27] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-[#ff1e27] group-hover:bg-[#ff1e27] group-hover:text-white transition-colors">
                    <Globe size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block">
                      {translations.contact.websiteCard[lang]}
                    </span>
                    <span className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors">
                      {personalInfo.contact.website}
                    </span>
                  </div>
                </div>
              </a>

              {/* Phone Card */}
              <div className="p-5 rounded-2xl bg-[#121216] border border-white/10 flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-[#ff1e27]">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block">
                    {translations.contact.phoneCard[lang]}
                  </span>
                  <span className="text-xs font-semibold text-zinc-200">
                    {personalInfo.contact.phone}
                  </span>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-5 rounded-2xl bg-[#121216] border border-white/10 flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-[#ff1e27]">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block">
                    {translations.contact.locationCard[lang]}
                  </span>
                  <span className="text-xs font-semibold text-zinc-200">
                    {personalInfo.contact.location[lang]}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Message Form */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#121216] border border-white/10 space-y-6">
              <h3 className="text-sm font-bold tracking-wider text-white uppercase">
                {translations.contact.formTitle[lang]}
              </h3>

              {submitted ? (
                <div className="p-6 rounded-xl bg-[#ff1e27]/10 border border-[#ff1e27]/40 text-center space-y-2">
                  <div className="h-10 w-10 rounded-full bg-[#ff1e27] text-white flex items-center justify-center mx-auto">
                    <Check size={20} />
                  </div>
                  <h4 className="text-sm font-bold text-white">{translations.contact.successTitle[lang]}</h4>
                  <p className="text-xs text-zinc-300">
                    {translations.contact.successSub[lang]}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase block mb-1">
                        {translations.contact.nameLabel[lang]}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={lang === "en" ? "John Doe" : "Nguyễn Văn A"}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff1e27]"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase block mb-1">
                        {translations.contact.emailLabel[lang]}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={lang === "en" ? "john@example.com" : "nguyenvana@gmail.com"}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff1e27]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase block mb-1">
                      {translations.contact.serviceLabel[lang]}
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-xs text-zinc-300 focus:outline-none focus:border-[#ff1e27]"
                    >
                      <option value="Fullstack Web App">
                        {lang === "en" ? "Fullstack Web App / Enterprise Systems" : "Fullstack Web App / Hệ Thống Enterprise"}
                      </option>
                      <option value="Game Dev">
                        {lang === "en" ? "Game Development (Unity / Unreal)" : "Lập Trình Game (Unity / Unreal Engine)"}
                      </option>
                      <option value="AI Services">
                        {lang === "en" ? "AI Services & Integrations (LLM / RAG)" : "Dịch Vụ & Tích Hợp AI (LLM / Automation)"}
                      </option>
                      <option value="Consulting">
                        {lang === "en" ? "Technical Solution Consulting" : "Tư Vấn Giải Pháp Công Nghệ"}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase block mb-1">
                      {translations.contact.messageLabel[lang]}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={lang === "en" ? "Describe your project goals, scope and timeline..." : "Mô tả ngắn gọn về dự án, mục tiêu và thời gian triển khai..."}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff1e27]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#ff1e27] hover:bg-[#d90d15] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all red-glow"
                  >
                    {translations.contact.submitBtn[lang]} <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right Column: Laptop Workspace Mockup (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-zinc-950">
              <Image
                src="/images/laptop-preview.png"
                alt="Mac Nhu Huu Studio Workspace"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-white/10 space-y-1">
                <span className="text-[10px] font-bold tracking-widest text-[#ff1e27] uppercase block">
                  MAC NHU HUU DEVELOPMENT STUDIO
                </span>
                <p className="text-xs font-semibold text-white">
                  {translations.contact.studioSub[lang]}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 {personalInfo.name[lang]}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#projects" className="hover:text-white transition-colors">
              {translations.nav.projects[lang]}
            </a>
            <a href="#education-skills" className="hover:text-white transition-colors">
              {translations.nav.skills[lang]}
            </a>
            <a href="#process" className="hover:text-white transition-colors">
              {translations.nav.process[lang]}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {translations.nav.contact[lang]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
