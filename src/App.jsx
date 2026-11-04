import React, { useState, useEffect } from "react";
import Header from "./competition/header";
import Home from "./competition/home";
import Work from "./competition/work";
import About from "./competition/about";
import Contact from "./competition/contact";
import LoadingScreen from "@/components/ui/loading-screen";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import { motion, AnimatePresence } from "motion/react";

export default function CustomBoard() {
  const [activeTab, setActiveTab] = useState("home");
  const [isLoading, setIsLoading] = useState(true);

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
      {/* High-Tech Animated Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* 3D Isometric Interactive Cubes - Global background for entire page in seamless blend */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <BackgroundCubesGrid
          variant="isometric"
          topColor="#0b0b0d"
          leftColor="#18181f"
          rightColor="#111116"
          glowColor="#ff6a2b"
          glow={0.8}
          className="w-full h-full"
        />
      </div>

      {/* Ambient Vignette Overlay for readability & smooth blend */}
      <div
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-transparent via-[#0b0b0d]/30 to-[#0b0b0d]/70"
        aria-hidden="true"
      />

      {/* Navigation Header - Seamlessly blended with body */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 backdrop-blur-md bg-gradient-to-b from-[#0b0b0d]/95 via-[#0b0b0d]/60 to-transparent border-b border-white/[0.06] transition-all">
        <Header activeTab={activeTab} onTabChange={handleTabChange} />
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 w-full min-h-screen">
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative w-full"
            >
              <Home onNavigate={handleTabChange} isLoading={isLoading} />
            </motion.div>
          )}

          {activeTab === "work" && (
            <motion.section
              key="work"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 w-full min-h-screen pt-24 pb-16"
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
              className="relative z-10 w-full min-h-screen pt-24 pb-16"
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
              className="relative z-10 w-full min-h-screen pt-24 pb-16"
            >
              <Contact />
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
