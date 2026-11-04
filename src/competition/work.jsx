import React, { useState } from "react";
import Magnetic from "@/components/ui/magnetic";
import { ArrowUpRight, CheckCircle2, Sparkles, Layers, ShieldCheck, HeartHandshake } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const projects = [
  {
    id: "mediksha",
    title: "MedIksha",
    subtitle: "Patient-Centric Healthcare Information Management Platform",
    role: "Full Stack Developer",
    status: "Working Prototype",
    category: "healthcare",
    categoryLabel: "Healthcare AI",
    year: "2026",
    githubUrl: "https://github.com/KanwatAnirudh/AESIX",
    liveUrl: null,
    summary:
      "A centralized health platform designed to unify patient medical records, automate clinical history taking using AI, and bridge clinical terminologies across international standards.",
    highlights: [
      "Developing a patient-centric platform concept to centralize health profiles, medical history, and patient records.",
      "Designed AI-assisted conversational case-taking to collect and structure patient history using guided questions and the Socrates clinical framework.",
      "Incorporated OCR-assisted medical data extraction with doctor verification as part of the proposed workflow.",
      "Designed consent-based access, role-based authorization, and audit logging for secure access to sensitive patient health records.",
      "Proposed clinical terminology mapping across NAMASTE/AYUSH and ICD-11 global standards.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OCR Engine",
      "AI Case-Taking (Socrates)",
      "ICD-11 / NAMASTE",
      "Tailwind CSS",
    ],
    accent: "#ff6a2b",
    icon: ShieldCheck,
  },
  {
    id: "weeaver",
    title: "WEEAVER",
    subtitle: "Volunteer Coordination & Social Initiative Platform",
    role: "Full Stack Developer",
    status: "Completed Prototype",
    category: "social",
    categoryLabel: "Social Impact",
    year: "2025 - 2026",
    githubUrl: "https://github.com/KanwatAnirudh/weaver",
    liveUrl: "https://weaver-black.vercel.app/",
    summary:
      "A smart volunteer matching platform empowering NGOs to broadcast missions, automate skill-based volunteer assignments, and eliminate duplicate community initiatives.",
    highlights: [
      "Developed a web-based platform to improve volunteer coordination for NGOs and grassroots social initiatives.",
      "Enabled NGOs to post tasks and volunteers to apply based on verified skills, geo-location, and schedule availability.",
      "Integrated smart matching and duplicate task detection to improve resource allocation and reduce redundant community efforts.",
      "Encouraged collaboration among NGOs through initiative similarity detection and cross-organization resource sharing.",
    ],
    technologies: [
      "React (Vite)",
      "Node.js",
      "MongoDB Atlas",
      "Tailwind CSS",
      "Gemini AI",
      "Antigravity",
      "Vercel",
      "Render",
    ],
    accent: "#ff8548",
    icon: HeartHandshake,
  },
];

const Work = ({ onNavigateContact }) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [expandedProject, setExpandedProject] = useState(null);

  const categories = [
    { id: "all", label: "All Projects", count: projects.length },
    {
      id: "healthcare",
      label: "Healthcare AI",
      count: projects.filter((p) => p.category === "healthcare").length,
    },
    {
      id: "social",
      label: "Social Impact",
      count: projects.filter((p) => p.category === "social").length,
    },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#ff6a2b]/30 bg-[#ff6a2b]/10 text-[#ff6a2b] text-xs font-mono uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Featured Work & Engineering Prototypes
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight text-white">
          Creating practical, <br className="hidden sm:inline" />
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ff6a2b]">
            user-focused digital systems.
          </span>
        </h2>
      </div>

      {/* Filters with Magnetic click effects */}
      <div className="flex flex-wrap items-center gap-3 mb-12 border-b border-white/10 pb-6">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <Magnetic key={cat.id} strength={15}>
              <button
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-mono transition-all duration-300 flex items-center gap-2.5 cursor-pointer focus:outline-none border ${
                  isActive
                    ? "bg-[#ff6a2b] text-white border-[#ff6a2b] shadow-[0_0_25px_rgba(255,106,43,0.35)]"
                    : "bg-white/5 text-zinc-400 border-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-white/10 text-zinc-400"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            </Magnetic>
          );
        })}
      </div>

      {/* Project Cards Grid */}
      <div className="space-y-10">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            const isExpanded = expandedProject === project.id;

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, delay: index * 0.1 }}
                className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-12 hover:border-[#ff6a2b]/50 hover:bg-white/[0.035] transition-all duration-500 relative overflow-hidden backdrop-blur-sm"
              >
                {/* Ambient glow accent in corner */}
                <div
                  className="absolute -top-24 -right-24 w-60 h-60 rounded-full blur-[90px] opacity-10 group-hover:opacity-25 transition-opacity pointer-events-none"
                  style={{ backgroundColor: project.accent }}
                />

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                  {/* Left Column: Title & Overview */}
                  <div className="lg:max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="font-mono text-xs text-[#ff6a2b] uppercase tracking-widest">
                        0{index + 1} • {project.year}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-zinc-600" />
                      <span className="font-mono text-xs text-zinc-400">
                        {project.categoryLabel}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-zinc-600" />
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {project.status}
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-normal text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#ff6a2b] transition-all">
                      {project.title}
                    </h3>
                    <p className="text-lg text-zinc-300 font-light mt-1 mb-4">
                      {project.subtitle}
                    </p>
                    <p className="text-zinc-400 text-base leading-relaxed mb-6">
                      {project.summary}
                    </p>

                    {/* Architectural Highlights */}
                    <div className="space-y-3 mb-6 bg-black/40 rounded-2xl p-5 border border-white/5">
                      <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-[#ff6a2b]" />
                        Key Engineering Highlights
                      </p>
                      <ul className="space-y-2.5">
                        {project.highlights.map((item, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 text-sm text-zinc-300 leading-normal"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#ff6a2b] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges */}
                    <div>
                      <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2.5">
                        Technologies & Tools
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:border-[#ff6a2b]/40 hover:text-white transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: CTA, Links & Role badge */}
                  <div className="lg:w-64 shrink-0 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8 justify-between">
                    <div>
                      <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-1">
                        Role
                      </p>
                      <p className="text-base text-white font-medium mb-4">
                        {project.role}
                      </p>

                      {/* External Project Links */}
                      <div className="flex flex-col gap-2.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ff6a2b] to-[#ff8548] text-white font-mono text-xs font-semibold hover:shadow-[0_0_20px_rgba(255,106,43,0.4)] transition-all group/live"
                          >
                            <span className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                              Live Demo
                            </span>
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 hover:border-[#ff6a2b] hover:bg-[#ff6a2b]/10 text-zinc-200 hover:text-white font-mono text-xs transition-all group/gh"
                          >
                            <span className="flex items-center gap-2">
                              <svg
                                className="w-4 h-4 fill-current text-zinc-400 group-hover/gh:text-[#ff6a2b] transition-colors"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                />
                              </svg>
                              Repository
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover/gh:text-[#ff6a2b] transition-transform group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5">
                      <Magnetic strength={20}>
                        <button
                          type="button"
                          onClick={() => onNavigateContact && onNavigateContact()}
                          className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#ff6a2b] hover:bg-[#ff6a2b]/10 text-white font-mono text-xs transition-all duration-300 group/btn"
                        >
                          <span>Discuss Project</span>
                          <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover/btn:text-[#ff6a2b] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                        </button>
                      </Magnetic>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Work;
