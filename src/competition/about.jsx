import React from "react";
import Magnetic from "@/components/ui/magnetic";
import {
  GraduationCap,
  Code2,
  Trophy,
  Award,
  Terminal,
  Server,
  Database,
  Wrench,
  Cpu,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const About = ({ onNavigateContact }) => {
  const skillsCategories = [
    {
      title: "Programming",
      icon: Terminal,
      skills: ["Java", "C", "C++", "JavaScript (ES6+)"],
    },
    {
      title: "Frontend Development",
      icon: Code2,
      skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      icon: Server,
      skills: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      title: "Database & Storage",
      icon: Database,
      skills: ["MongoDB", "MongoDB Atlas", "DBMS Principles"],
    },
    {
      title: "Tools & Deployment",
      icon: Wrench,
      skills: ["Git", "GitHub", "Vercel", "Render", "Vite"],
    },
    {
      title: "Core CS Concepts",
      icon: Cpu,
      skills: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOPs)"],
    },
  ];

  const achievements = [
    {
      title: "Smart India Hackathon (SIH) 2026",
      detail: "Cleared both internal and external rounds with high acclaim for practical innovation.",
      badge: "National Level",
    },
    {
      title: "Smart India Hackathon (SIH) 2025",
      detail: "Cleared internal and external evaluation rounds collaborating on high-impact problem statements.",
      badge: "National Level",
    },
    {
      title: "Google H2Skill Hackathon",
      detail: "Active participant & hands-on prototype developer applying generative intelligence.",
      badge: "Participant",
    },
    {
      title: "No Code Hackathon",
      detail: "Rapid prototyping & application architecture ideation.",
      badge: "Participant",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#ff6a2b]/30 bg-[#ff6a2b]/10 text-[#ff6a2b] text-xs font-mono uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          About & Background
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight text-white">
          Building practical, <br className="hidden sm:inline" />
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ff6a2b]">
            human-centered software.
          </span>
        </h2>
      </div>

      {/* Grid Layout: Summary & Education */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
        {/* Professional Summary */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-sm flex flex-col justify-between">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#ff6a2b] mb-4">
              01 / Professional Summary
            </h3>
            <p className="text-xl sm:text-2xl text-zinc-200 font-light leading-relaxed mb-6">
              Computer Science Engineering student with skills in{" "}
              <span className="text-white font-medium">Java, C, C++, JavaScript</span>,
              and <span className="text-white font-medium">full-stack web development</span>.
            </p>
            <p className="text-zinc-400 text-base leading-relaxed">
              Experienced in developing web-based project prototypes and collaborating
              effectively in competitive hackathon teams. Focused on turning complex
              technical architectures into clean, intuitive, and practical digital solutions.
            </p>
          </div>

          <div className="pt-8 border-t border-white/10 mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono text-zinc-300">
                Available for internships & collaborations
              </span>
            </div>
            <Magnetic strength={15}>
              <button
                type="button"
                onClick={() => onNavigateContact && onNavigateContact()}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#ff6a2b] hover:text-white transition-colors"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Education Card */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#ff6a2b]/10 border border-[#ff6a2b]/30 flex items-center justify-center text-[#ff6a2b] mb-6">
              <GraduationCap className="w-6 h-6" />
            </div>

            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
              02 / Education
            </h3>
            <h4 className="text-2xl font-normal text-white mb-1">
              Bachelor of Technology (B.Tech)
            </h4>
            <p className="text-base text-[#ff6a2b] font-mono mb-4">
              Computer Science Engineering
            </p>

            <div className="space-y-3 bg-black/40 rounded-2xl p-5 border border-white/5 font-mono text-xs">
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-500">Institution</span>
                <span className="text-right text-white font-sans">
                  Bhagwan Parshuram Institute of Technology
                </span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-500">Current Standing</span>
                <span>3rd Year, 5th Semester</span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-500">Expected Graduation</span>
                <span className="text-[#ff6a2b]">2028</span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10">
            <span className="text-xs font-mono text-zinc-500">
              Affiliated with GGSIPU • Delhi, India
            </span>
          </div>
        </div>
      </div>

      {/* Technical Skills Section */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#ff6a2b]">
            03 / Technical Skills & Expertise
          </h3>
          <span className="font-mono text-xs text-zinc-500">
            Languages, Frameworks & Infrastructure
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-[#ff6a2b]/40 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#ff6a2b] group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-base font-medium text-white">{cat.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/5 group-hover:border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hackathons & Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Achievements / Hackathons */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-5 h-5 text-[#ff6a2b]" />
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#ff6a2b]">
              04 / Hackathons & Achievements
            </h3>
          </div>

          <div className="space-y-6">
            {achievements.map((ach, idx) => (
              <div
                key={idx}
                className="border-b border-white/5 last:border-b-0 pb-5 last:pb-0"
              >
                <div className="flex items-center justify-between gap-4 mb-1.5">
                  <h4 className="text-lg font-medium text-white">{ach.title}</h4>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#ff6a2b]/10 text-[#ff6a2b] border border-[#ff6a2b]/30 shrink-0">
                    {ach.badge}
                  </span>
                </div>
                <p className="text-sm text-zinc-400">{ach.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Card */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-5 h-5 text-[#ff6a2b]" />
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#ff6a2b]">
              05 / Certifications
            </h3>
          </div>

          <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-4">
            <div>
              <span className="text-xs font-mono text-[#ff6a2b] uppercase tracking-wider block mb-1">
                2026 Certification
              </span>
              <h4 className="text-xl font-medium text-white">
                Full Stack Web Development
              </h4>
              <p className="text-sm text-zinc-400 mt-1">
                Issued by <span className="text-zinc-200">Brain Mentors</span>
              </p>
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed pt-2 border-t border-white/5 font-mono">
              Comprehensive credential spanning frontend engineering, asynchronous backend
              architecture, database design, and end-to-end full-stack deployment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
