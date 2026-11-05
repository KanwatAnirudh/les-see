import React, { useState, useEffect } from "react";
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";
import Magnetic from "@/components/ui/magnetic";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  User,
  Mail,
  Sparkles,
  Trophy,
  GraduationCap,
  Code2,
} from "lucide-react";

const Home = ({ onNavigate, isLoading = false }) => {
  const [boardText, setBoardText] = useState(
    isLoading ? "" : "WELCOME\nAAPKA SWAGAT HAI"
  );

  useEffect(() => {
    if (!isLoading) {
      // Delay slightly so the curtain lifts and user sees the board actively flipping in real time
      const timer = setTimeout(() => {
        setBoardText("WELCOME\nAAPKA SWAGAT HAI");
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const scrollToOverview = () => {
    const el = document.getElementById("home-overview");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const featuredProjects = [
    {
      id: "mediksha",
      title: "MedIksha",
      role: "Full Stack Developer",
      subtitle: "Patient-Centric Healthcare Information Management Platform",
      status: "Working Prototype",
      year: "2026",
      githubUrl: "https://github.com/KanwatAnirudh/AESIX",
      liveUrl: null,
      summary:
        "Centralized healthcare platform featuring AI-assisted case taking using the Socrates framework, OCR medical record extraction, and clinical terminology mapping across NAMASTE/AYUSH and ICD-11 standards.",
      techs: ["React.js", "Node.js", "Express.js", "MongoDB", "OCR", "Gemini AI"],
      accent: "#ff6a2b",
    },
    {
      id: "weeaver",
      title: "WEEAVER",
      role: "Full Stack Developer",
      subtitle: "Volunteer Coordination & Social Initiative Platform",
      status: "Completed Prototype",
      year: "2025 - 2026",
      githubUrl: "https://github.com/KanwatAnirudh/weaver",
      liveUrl: "https://weaver-black.vercel.app/",
      summary:
        "A volunteer management platform enabling NGOs to broadcast tasks, automate skill-based volunteer assignments, and detect duplicate community initiatives for optimized resource sharing.",
      techs: ["React (Vite)", "Node.js", "MongoDB Atlas", "Tailwind CSS", "Gemini AI"],
      accent: "#ff8548",
    },
  ];

  const highlights = [
    {
      icon: Trophy,
      title: "Smart India Hackathon",
      detail: "Cleared internal & external rounds in both SIH 2026 & SIH 2025.",
    },
    {
      icon: GraduationCap,
      title: "B.Tech CSE @ BPIT",
      detail: "Bhagwan Parshuram Institute of Technology • 3rd Year, Class of 2028.",
    },
    {
      icon: Code2,
      title: "Full-Stack & Systems",
      detail: "Proficient in Java, C++, React.js, Node.js, Express, MongoDB, & DSA.",
    },
  ];

  return (
    <div className="relative w-full">
      {/* 1. Hero Section - Sized with safe padding so elements never collide */}
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center pt-24 pb-16 px-4">
        {/* Text Flipping Board */}
        <div className="relative z-10 flex w-full max-w-4xl items-center justify-center p-4">
          <TextFlippingBoard
            text={boardText}
            duration={3.5}
            sound={false}
            className="w-full"
          />
        </div>

        {/* Clean Vertical Stack for Actions & Scroll Prompt (Zero Overlap) */}
        <div className="relative z-10 mt-10 flex flex-col items-center gap-8 w-full max-w-2xl">
          {/* Quick Action Magnetic Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={22}>
              <button
                type="button"
                onClick={() => onNavigate("work")}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0b0b0d]/70 backdrop-blur-md border border-white/15 hover:border-[#ff6a2b] hover:bg-[#ff6a2b]/20 text-white font-mono text-xs tracking-wider transition-all duration-300 shadow-xl cursor-pointer"
              >
                <Briefcase className="w-4 h-4 text-[#ff783e]" />
                <span>EXPLORE WORK</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Magnetic>

            <Magnetic strength={22}>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0b0b0d]/70 backdrop-blur-md border border-white/15 hover:border-amber-400/60 hover:bg-amber-400/15 text-zinc-100 hover:text-white font-mono text-xs tracking-wider transition-all duration-300 shadow-xl cursor-pointer"
              >
                <User className="w-4 h-4 text-amber-400 group-hover:text-amber-300 transition-colors" />
                <span>ABOUT ANIRUDH</span>
              </button>
            </Magnetic>

            <Magnetic strength={22}>
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#ff6a2b] via-[#ff783e] to-[#ff8548] text-white font-mono text-xs tracking-wider font-semibold shadow-[0_0_25px_rgba(255,106,43,0.5)] hover:shadow-[0_0_40px_rgba(255,106,43,0.75)] transition-all duration-300 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>GET IN TOUCH</span>
              </button>
            </Magnetic>
          </div>

          {/* Scroll To Explore Indicator - Nested cleanly below with ample spacing */}
          <button
            type="button"
            onClick={scrollToOverview}
            className="flex flex-col items-center gap-2.5 font-mono text-xs text-zinc-300 hover:text-[#ff783e] transition-colors cursor-pointer group focus:outline-none pt-4"
          >
            <span className="tracking-widest uppercase text-[11px] font-semibold text-zinc-300 group-hover:text-white transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Scroll to explore
            </span>
            <div className="w-5 h-9 rounded-full border border-white/30 bg-[#0b0b0d]/60 backdrop-blur-sm group-hover:border-[#ff783e] flex items-start justify-center p-1 transition-all shadow-md">
              <div className="w-1.5 h-2 rounded-full bg-[#ff783e] animate-bounce" />
            </div>
          </button>
        </div>
      </section>

      {/* 2. Overview / Introduction Section (Blended with cube background) */}
      <section
        id="home-overview"
        className="relative z-10 w-full py-24 px-6 md:px-12 lg:px-20 border-t border-white/[0.08] bg-[#0b0b0d]/40 backdrop-blur-[2px]"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Subtitle */}
          <div className="flex items-center gap-2 mb-6 text-xs font-mono tracking-widest text-[#ff783e] uppercase">
            <Sparkles className="w-4 h-4" />
            <span>01 / Engineering Philosophy</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
            {/* Main Headline */}
            <div className="lg:col-span-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                Turning complex system requirements into{" "}
                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ff783e]">
                  intuitive, scalable, and practical digital solutions.
                </span>
              </h2>

              <p className="text-lg md:text-xl text-zinc-200 font-light leading-relaxed mb-6">
                Computer Science Engineering student at Bhagwan Parshuram Institute of
                Technology with deep experience building full-stack web prototypes and
                collaborating on national hackathon challenges.
              </p>

              <p className="text-zinc-300 leading-relaxed text-base">
                Passionate about patient-centric healthcare information architectures,
                volunteer coordination systems, AI integrations, and responsive high-performance
                frontends.
              </p>
            </div>

            {/* Quick Stats / Bio Box */}
            <div className="lg:col-span-4 rounded-3xl border border-white/15 bg-[#0b0b0d]/70 p-8 backdrop-blur-md shadow-2xl space-y-6">
              <div>
                <p className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-1">
                  Education & Status
                </p>
                <p className="text-white font-medium text-base">
                  B.Tech CSE • 3rd Year (5th Sem)
                </p>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">
                  Bhagwan Parshuram Institute of Technology
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-1">
                  Availability
                </p>
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Available for Internships & Projects</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <Magnetic strength={15}>
                  <button
                    type="button"
                    onClick={() => onNavigate("about")}
                    className="inline-flex items-center gap-2 text-sm font-mono text-[#ff783e] hover:text-white transition-colors"
                  >
                    <span>Read Full Profile</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Highlights Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-white/15 bg-[#0b0b0d]/70 p-6 hover:border-[#ff783e]/60 hover:bg-[#0b0b0d]/85 transition-all duration-300 backdrop-blur-md shadow-xl"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#ff6a2b]/15 border border-[#ff6a2b]/35 flex items-center justify-center text-[#ff783e] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">{h.title}</h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">{h.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Works Preview (Blended with cube background) */}
      <section className="relative z-10 w-full py-24 px-6 md:px-12 lg:px-20 border-t border-white/[0.08] bg-[#0b0b0d]/40 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-3 text-xs font-mono tracking-widest text-[#ff783e] uppercase">
                <Briefcase className="w-4 h-4" />
                <span>02 / Featured Works</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                Selected Engineering Work
              </h2>
            </div>

            <Magnetic strength={18}>
              <button
                type="button"
                onClick={() => onNavigate("work")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-[#0b0b0d]/70 backdrop-blur-md hover:border-[#ff783e] hover:bg-[#ff783e]/20 text-white font-mono text-xs tracking-wider transition-all shadow-md"
              >
                <span>VIEW ALL PROJECTS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </Magnetic>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <div
                key={project.id}
                className="group rounded-3xl border border-white/15 bg-[#0b0b0d]/70 p-8 md:p-10 hover:border-[#ff783e]/60 hover:bg-[#0b0b0d]/85 transition-all duration-500 relative flex flex-col justify-between backdrop-blur-md shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-mono text-xs text-[#ff783e] tracking-widest uppercase">
                      0{idx + 1} • {project.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-medium text-white group-hover:text-[#ff783e] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm font-light mb-4">
                    {project.subtitle}
                  </p>
                  <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {project.techs.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-zinc-200 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-6 mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff6a2b] hover:bg-[#ff7a38] text-white font-mono text-xs font-medium shadow-[0_0_15px_rgba(255,106,43,0.3)] transition-all"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-[#ff6a2b]/15 border border-white/10 hover:border-[#ff6a2b]/60 text-zinc-300 hover:text-white font-mono text-xs transition-all"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate("work")}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ff783e] hover:text-white transition-colors ml-auto"
                    >
                      <span>Explore details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Skills & Technologies Bar (Blended with cube background) */}
      <section className="relative z-10 w-full py-20 px-6 md:px-12 lg:px-20 border-t border-white/[0.08] bg-[#0b0b0d]/40 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <span className="font-mono text-xs uppercase tracking-widest text-[#ff783e]">
              03 / Core Competencies
            </span>
            <span className="font-mono text-xs text-zinc-400 hidden sm:inline">
              Languages, Frameworks & Core CS
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              "Java",
              "C / C++",
              "JavaScript (ES6+)",
              "React.js",
              "Tailwind CSS",
              "Node.js",
              "Express.js",
              "MongoDB",
              "REST APIs",
              "Data Structures & Algorithms",
              "OOPs",
              "Git & GitHub",
              "Vercel & Render",
              "Gemini AI",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-xl bg-[#0b0b0d]/70 backdrop-blur-md border border-white/15 text-zinc-100 font-mono text-sm hover:border-[#ff783e] hover:text-white hover:bg-[#ff783e]/20 transition-all duration-300 shadow-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom Call-To-Action Teaser (Blended with cube background) */}
      <section className="relative z-10 w-full py-28 px-6 md:px-12 lg:px-20 border-t border-white/[0.08] bg-[#0b0b0d]/50 backdrop-blur-[3px]">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          <span className="text-xs font-mono tracking-widest text-[#ff783e] uppercase mb-4">
            04 / Collaboration
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-white mb-6 tracking-tight max-w-3xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            Have a project in mind or looking for a{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ff783e]">
              full-stack engineer?
            </span>
          </h2>
          <p className="text-zinc-300 text-base md:text-lg max-w-xl mb-10 font-light">
            I am always open to discussing web applications, hackathon collaborations,
            and software engineering opportunities.
          </p>

          <Magnetic strength={25}>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-3 px-8 py-5 rounded-full bg-gradient-to-r from-[#ff6a2b] via-[#ff783e] to-[#ff8548] text-white font-mono text-base font-semibold shadow-[0_0_35px_rgba(255,106,43,0.5)] hover:shadow-[0_0_55px_rgba(255,106,43,0.75)] hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <span>LET'S TALK</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </Magnetic>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-xs font-mono text-zinc-300">
            <a
              href="mailto:kanwatanirudh@gmail.com"
              className="hover:text-[#ff783e] transition-colors"
            >
              kanwatanirudh@gmail.com
            </a>
            <span className="w-1 h-1 rounded-full bg-zinc-600" />
            <a
              href="https://www.linkedin.com/in/anirudh-kanwat-12822832a"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ff783e] transition-colors"
            >
              LinkedIn
            </a>
            <span className="w-1 h-1 rounded-full bg-zinc-600" />
            <a
              href="https://github.com/KanwatAnirudh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ff783e] transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
