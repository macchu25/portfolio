"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { projectsData, Project, translations } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import ProjectModal from "./ProjectModal";
import { ArrowRight } from "lucide-react";

export default function Projects() {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.categoryId === selectedCategory);

  const filterCategories = [
    { id: "all", label: translations.projects.categories.all[lang] },
    { id: "fullstack", label: translations.projects.categories.fullstack[lang] },
    { id: "gamedev", label: translations.projects.categories.gamedev[lang] },
    { id: "aiservices", label: translations.projects.categories.aiservices[lang] },
  ];

  return (
    <section id="projects" className="py-20 bg-[#09090b] relative">
      {/* Top Header */}
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12 mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-wider text-white uppercase">
              {translations.projects.heading[lang]}
            </h2>
            <div className="h-px w-20 bg-[#ff1e27]" />
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-extrabold tracking-wider transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-[#ff1e27] text-white shadow-lg red-glow"
                    : "bg-zinc-900/80 text-zinc-400 border border-white/10 hover:text-white hover:border-white/30"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-400 hover:text-[#ff1e27] uppercase transition-colors"
          >
            {translations.projects.viewAll[lang]} <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => setActiveProject(project)}
              className="group cursor-pointer flex flex-col justify-between bg-[#121216] rounded-2xl overflow-hidden border border-white/10 hover:border-[#ff1e27]/80 transition-all duration-300 shadow-xl"
            >
              {/* Image Preview Box */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>

              {/* Card Footer Info */}
              <div className="p-6 flex items-end justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="font-display text-4xl font-extrabold text-[#ff1e27] group-hover:scale-110 transition-transform">
                    {project.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-wide text-white group-hover:text-[#ff1e27] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase mt-0.5">
                      {project.category[lang]}
                    </p>
                  </div>
                </div>

                <div className="h-10 w-10 rounded-full bg-zinc-900 border border-white/10 group-hover:border-[#ff1e27] group-hover:bg-[#ff1e27] flex items-center justify-center text-zinc-400 group-hover:text-white transition-all shrink-0">
                  <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
