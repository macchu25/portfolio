"use client";

import React from "react";
import Image from "next/image";
import { Project } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { X, ExternalLink, Calendar, User, Tag, Code2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = useLanguage();
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#121216] border border-white/10 rounded-2xl overflow-hidden shadow-2xl my-8 text-zinc-100"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-zinc-950/60">
            <div className="flex items-center gap-3">
              <span className="font-display text-lg font-bold text-[#ff1e27]">
                {project.number}
              </span>
              <h3 className="font-display text-xl font-bold tracking-wide">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Image Preview */}
            <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-zinc-900">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Metadata Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-zinc-950/40 border border-white/5 text-xs">
              <div>
                <span className="text-zinc-500 block mb-1 flex items-center gap-1">
                  <User size={12} /> Client
                </span>
                <span className="font-semibold text-zinc-200">{project.client}</span>
              </div>
              <div>
                <span className="text-zinc-500 block mb-1 flex items-center gap-1">
                  <Tag size={12} /> Category
                </span>
                <span className="font-semibold text-[#ff1e27]">{project.category[lang]}</span>
              </div>
              <div>
                <span className="text-zinc-500 block mb-1 flex items-center gap-1">
                  <Calendar size={12} /> Year
                </span>
                <span className="font-semibold text-zinc-200">{project.year}</span>
              </div>
            </div>

            {/* Project Overview */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
                {lang === "en" ? "Project Overview" : "Tổng Quan Dự Án"}
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.description[lang]}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
                {lang === "en" ? "Technologies Used" : "Công Nghệ Sử Dụng"}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-900 border border-white/10 text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="pt-4 border-t border-white/10 flex items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff1e27] hover:bg-[#d90d15] text-white font-bold text-xs tracking-wider uppercase transition-colors shadow-lg"
                >
                  Live Preview <ExternalLink size={14} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-white/10 hover:border-[#ff1e27] text-zinc-300 hover:text-white font-bold text-xs tracking-wider uppercase transition-colors"
                >
                  GitHub Repository <Code2 size={14} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
