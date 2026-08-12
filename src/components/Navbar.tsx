"use client";

import React, { useState, useEffect } from "react";
import { personalInfo, translations } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X, Globe } from "lucide-react";

export default function Navbar() {
  const { lang, setLang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: translations.nav.projects[lang], href: "#projects" },
    { name: translations.nav.skills[lang], href: "#education-skills" },
    { name: translations.nav.process[lang], href: "#process" },
    { name: translations.nav.contact[lang], href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#09090b]/90 backdrop-blur-md border-b border-white/10 py-4" : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Left branding badge */}
        <div className="flex flex-col">
          <span className="text-[11px] font-extrabold tracking-[0.25em] text-[#ff1e27] uppercase">
            {personalInfo.name[lang]}
          </span>
          <span className="text-xs font-semibold tracking-wider text-zinc-400">
            {personalInfo.tagline}
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="text-xs font-bold tracking-widest text-zinc-300 hover:text-[#ff1e27] transition-colors uppercase"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right status indicator & Language Toggle */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 text-[11px] font-semibold tracking-wider text-zinc-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff1e27] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff1e27]"></span>
            </span>
            <span>{personalInfo.availability[lang]}</span>
          </div>

          {/* Language Switcher Pill */}
          <div className="flex items-center bg-zinc-900 border border-white/10 rounded-full p-1 text-[11px] font-bold tracking-wider">
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-full transition-all ${
                lang === "en"
                  ? "bg-[#ff1e27] text-white shadow-md"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("vi")}
              className={`px-2.5 py-1 rounded-full transition-all ${
                lang === "vi"
                  ? "bg-[#ff1e27] text-white shadow-md"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              VI
            </button>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Language Toggle */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs font-bold text-zinc-300"
          >
            <Globe size={14} className="text-[#ff1e27]" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#121216] border-b border-white/10 px-6 py-6 space-y-4">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold tracking-widest text-zinc-300 hover:text-[#ff1e27] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-300 font-semibold">
            <div className="flex items-center gap-2 text-[#ff1e27]">
              <span className="h-2 w-2 rounded-full bg-[#ff1e27]"></span>
              <span>{personalInfo.availability[lang]}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang("en")}
                className={`px-2 py-0.5 rounded ${lang === "en" ? "bg-[#ff1e27] text-white" : "text-zinc-500"}`}
              >
                EN
              </button>
              <span>|</span>
              <button
                onClick={() => setLang("vi")}
                className={`px-2 py-0.5 rounded ${lang === "vi" ? "bg-[#ff1e27] text-white" : "text-zinc-500"}`}
              >
                VI
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
