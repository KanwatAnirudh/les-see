import React, { useState, useEffect } from "react";
import Header from "./competition/header";
import Work from "./competition/work";
import About from "./competition/about";
import Contact from "./competition/contact";
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import Magnetic from "@/components/ui/magnetic";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, User, Mail, ArrowRight } from "lucide-react";

export default function CustomBoard() {
  const [activeTab, setActiveTab] = useState("home");

  // Sync with URL hash for navigation flow (e.g. #work, #about, #contact, #home)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (["home", "work", "about", "contact"].includes(hash)) {
        setActiveTab(hash);
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    window.location.hash = tab === "home" ? "" : tab;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0b0b0d] text-white selection:bg-[#ff6a2b] selection:text-white overflow-x-hidden font-sans">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-5 backdrop-blur-md bg-[#0b0b0d]/70 border-b border-white/5 transition-all">
        <Header activeTab={activeTab} onTabChange={handleTabChange} />
      </nav>

      {/* Main Content Area with Smooth Page Transition Flow */}
      <main className="relative w-full min-h-screen pt-20">
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.section
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative min-h-[calc(100vh-80px)] w-full flex flex-col items-center justify-center overflow-hidden"
            >
              {/* 1. Interactive 3D Cubes Background */}
              <BackgroundCubesGrid
                variant="isometric"
                topColor="#0b0b0d"
                leftColor="#18181f"
                rightColor="#111116"
                glowColor="#ff6a2b"
                glow={0.8}
                className="absolute inset-0 z-0"
              />

              {/* 2. Text Flipping Board Layer */}
              <div className="relative z-10 flex w-full max-w-4xl items-center justify-center p-4">
                <TextFlippingBoard
                  text={"WELCOME\nAAPKA SWAGAT HAI"}
                  duration={1.2}
                  sound={false}
                  className="w-full"
                />
              </div>

              {/* 3. Magnetic Quick Flow Actions */}
              <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4 px-4">
                <Magnetic strength={20}>
                  <button
                    type="button"
                    onClick={() => handleTabChange("work")}
                    className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:border-[#ff6a2b]/60 hover:bg-[#ff6a2b]/10 text-white font-mono text-xs tracking-wider transition-all duration-300 shadow-lg cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#ff6a2b]" />
                    <span>EXPLORE WORK</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </Magnetic>

                <Magnetic strength={20}>
                  <button
                    type="button"
                    onClick={() => handleTabChange("about")}
                    className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 text-zinc-300 hover:text-white font-mono text-xs tracking-wider transition-all duration-300 shadow-lg cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                    <span>ABOUT ANIRUDH</span>
                  </button>
                </Magnetic>

                <Magnetic strength={20}>
                  <button
                    type="button"
                    onClick={() => handleTabChange("contact")}
                    className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-gradient-to-r from-[#ff6a2b] to-[#ff8548] text-white font-mono text-xs tracking-wider font-semibold shadow-[0_0_20px_rgba(255,106,43,0.3)] hover:shadow-[0_0_35px_rgba(255,106,43,0.5)] transition-all duration-300 cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>GET IN TOUCH</span>
                  </button>
                </Magnetic>
              </div>

              {/* Status footer pill */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex items-center gap-2 font-mono text-xs text-zinc-500">
              </div>
            </motion.section>
          )}

          {activeTab === "work" && (
            <motion.section
              key="work"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 w-full min-h-[calc(100vh-80px)] py-12"
            >
              <Work onNavigateContact={() => handleTabChange("contact")} />
            </motion.section>
          )}

          {activeTab === "about" && (
            <motion.section
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 w-full min-h-[calc(100vh-80px)] py-12"
            >
              <About onNavigateContact={() => handleTabChange("contact")} />
            </motion.section>
          )}

          {activeTab === "contact" && (
            <motion.section
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 w-full min-h-[calc(100vh-80px)] py-12"
            >
              <Contact />
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
