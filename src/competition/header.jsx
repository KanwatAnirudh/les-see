import React, { useState } from "react";
import Magnetic from "@/components/ui/magnetic";
import { motion, AnimatePresence } from "motion/react";

const Header = ({ activeTab = "home", onTabChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
  };

  const navItems = [
    {
      id: "work",
      label: "Work",
      color: "from-amber-500/30 via-orange-500/25 to-rose-500/30",
      borderColor: "hover:border-orange-400",
      glowColor: "rgba(255,106,43,0.5)",
      accentDot: "#ff7a38",
    },
    {
      id: "about",
      label: "About",
      color: "from-orange-500/30 via-amber-400/25 to-yellow-500/30",
      borderColor: "hover:border-amber-400",
      glowColor: "rgba(251,191,36,0.5)",
      accentDot: "#fbbf24",
    },
    {
      id: "contact",
      label: "Contact",
      color: "from-rose-500/30 via-orange-500/30 to-amber-500/30",
      borderColor: "hover:border-rose-400",
      glowColor: "rgba(244,63,94,0.5)",
      accentDot: "#f43f5e",
    },
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
        {/* Signature Interactive Logo with Radiant Hover Glow */}
        <Magnetic strength={20}>
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="group relative flex items-center text-sm font-mono tracking-tight text-white cursor-pointer px-3.5 py-1.5 rounded-full border border-white/10 hover:border-[#ff6a2b]/70 bg-white/[0.03] hover:bg-[#ff6a2b]/10 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,106,43,0.45)] focus:outline-none"
          >
            {/* Spinning © symbol with glowing neon drop-shadow */}
            <span className="inline-block mr-1.5 transition-transform duration-500 ease-out group-hover:rotate-[360deg] text-[#ff783e] font-bold drop-shadow-[0_0_10px_rgba(255,120,62,0.8)]">
              ©
            </span>

            {/* Collapsing "Code by" text */}
            <span className="inline-block overflow-hidden whitespace-pre transition-all duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] max-w-[4.8em] opacity-100 text-zinc-200 group-hover:max-w-0 group-hover:opacity-0 group-hover:-translate-x-2">
              Code by{" "}
            </span>

            {/* Author First Name */}
            <span className="font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-amber-200 group-hover:to-[#ff6a2b] transition-all drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
              Anirudh
            </span>

            {/* Expanding "Kanwat" Last Name in vibrant neon orange */}
            <span className="inline-block overflow-hidden whitespace-pre transition-all duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] max-w-0 opacity-0 translate-x-1.5 group-hover:max-w-[4.8em] group-hover:opacity-100 group-hover:translate-x-0 font-bold text-[#ff7a38] drop-shadow-[0_0_12px_rgba(255,122,56,0.9)]">
              {" "}Kanwat
            </span>
          </button>
        </Magnetic>

        {/* Desktop Navigation with Bright Colorful Hover Effects */}
        <div className="hidden md:flex items-center gap-3 text-sm font-mono">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <Magnetic key={item.id} strength={24}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    boxShadow: isActive
                      ? `0 0 25px ${item.glowColor}, inset 0 0 15px rgba(255,106,43,0.2)`
                      : undefined,
                  }}
                  className={`relative px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2.5 group cursor-pointer focus:outline-none overflow-hidden border ${
                    isActive
                      ? "text-white bg-gradient-to-r from-[#ff6a2b]/35 via-[#ff8548]/30 to-[#ff6a2b]/35 border-[#ff6a2b] font-semibold"
                      : `text-zinc-100 bg-white/[0.04] border-white/15 hover:text-white ${item.borderColor} hover:bg-gradient-to-r ${item.color} hover:shadow-[0_0_25px_rgba(255,106,43,0.4)]`
                  }`}
                >
                  {/* Subtle luminous ambient background pulse on hover */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />

                  {/* Active / Hover glowing beacon dot */}
                  <span
                    style={{ backgroundColor: item.accentDot }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "scale-100 shadow-[0_0_10px_#ff6a2b,0_0_20px_#ff6a2b]"
                        : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 shadow-[0_0_8px_currentColor]"
                    }`}
                  />

                  {/* Nav Item Label with bright glow */}
                  <span className="relative z-10 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.7)] font-medium">
                    {item.label}
                  </span>
                </button>
              </Magnetic>
            );
          })}
        </div>

        {/* Mobile Hamburger Button with Bright Glowing Outline */}
        <div className="md:hidden">
          <Magnetic strength={18}>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-3 rounded-full bg-white/[0.06] border border-white/20 text-white hover:text-[#ff783e] hover:border-[#ff6a2b] hover:bg-[#ff6a2b]/15 hover:shadow-[0_0_25px_rgba(255,106,43,0.5)] transition-all duration-300 focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between items-end">
                <span
                  className={`h-0.5 rounded-full transition-all duration-300 ${
                    mobileMenuOpen
                      ? "w-5 rotate-45 translate-y-1.5 bg-[#ff783e] shadow-[0_0_8px_#ff783e]"
                      : "w-5 bg-white"
                  }`}
                />
                <span
                  className={`h-0.5 rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "opacity-0" : "w-3.5 bg-white"
                  }`}
                />
                <span
                  className={`h-0.5 rounded-full transition-all duration-300 ${
                    mobileMenuOpen
                      ? "w-5 -rotate-45 -translate-y-2 bg-[#ff783e] shadow-[0_0_8px_#ff783e]"
                      : "w-4 bg-white"
                  }`}
                />
              </div>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Mobile Drawer Menu with Glowing Border & Neon Accents */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-x-0 top-[75px] bg-[#0b0b0d]/98 backdrop-blur-2xl border-b border-[#ff6a2b]/40 p-6 z-50 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <div className="flex flex-col gap-3 font-mono">
              <button
                type="button"
                onClick={() => handleNavClick("home")}
                className={`text-left text-lg py-3 px-4 rounded-xl flex items-center justify-between border transition-all ${
                  activeTab === "home"
                    ? "text-white bg-gradient-to-r from-[#ff6a2b]/25 to-transparent border-[#ff6a2b] font-semibold shadow-[0_0_20px_rgba(255,106,43,0.3)]"
                    : "text-zinc-200 border-white/5 hover:text-white hover:border-[#ff6a2b]/40 hover:bg-white/5"
                }`}
              >
                <span>00 / Home</span>
                {activeTab === "home" && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff783e] shadow-[0_0_10px_#ff783e]" />
                )}
              </button>

              {navItems.map((item, index) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left text-lg py-3 px-4 rounded-xl flex items-center justify-between border transition-all ${
                      isActive
                        ? "text-white bg-gradient-to-r from-[#ff6a2b]/25 to-transparent border-[#ff6a2b] font-semibold shadow-[0_0_20px_rgba(255,106,43,0.3)]"
                        : "text-zinc-200 border-white/5 hover:text-white hover:border-[#ff6a2b]/40 hover:bg-white/5"
                    }`}
                  >
                    <span>
                      0{index + 1} / {item.label}
                    </span>
                    {isActive && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff783e] shadow-[0_0_10px_#ff783e]" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
