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
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
        {/* Signature Interactive Logo */}
        <Magnetic strength={18}>
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="group relative flex items-center text-sm font-mono tracking-tight text-zinc-300 hover:text-white cursor-pointer py-2 focus:outline-none"
          >
            {/* Spinning © symbol */}
            <span className="inline-block mr-1.5 transition-transform duration-500 ease-out group-hover:rotate-[360deg] text-[#ff6a2b]">
              ©
            </span>

            {/* Collapsing "Code by" text */}
            <span className="inline-block overflow-hidden whitespace-pre transition-all duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] max-w-[4.8em] opacity-100 group-hover:max-w-0 group-hover:opacity-0 group-hover:-translate-x-2">
              Code by{" "}
            </span>

            {/* Author First Name */}
            <span className="font-semibold text-white group-hover:text-[#ff6a2b] transition-colors">
              Anirudh
            </span>

            {/* Expanding "Kanwat" Last Name */}
            <span className="inline-block overflow-hidden whitespace-pre transition-all duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] max-w-0 opacity-0 translate-x-1.5 group-hover:max-w-[4.5em] group-hover:opacity-100 group-hover:translate-x-0 font-semibold text-[#ff6a2b]">
              {" "}Kanwat
            </span>
          </button>
        </Magnetic>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4 text-sm font-mono">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <Magnetic key={item.id} strength={22}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-2 group cursor-pointer focus:outline-none ${
                    isActive
                      ? "text-white bg-white/10 border border-[#ff6a2b]/60 shadow-[0_0_20px_rgba(255,106,43,0.25)]"
                      : "text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {/* Active glowing indicator dot */}
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-[#ff6a2b] shadow-[0_0_8px_#ff6a2b] scale-100"
                        : "bg-transparent scale-0 group-hover:scale-100 group-hover:bg-zinc-500"
                    }`}
                  />
                  <span className="relative z-10 transition-transform duration-200 group-hover:-translate-y-0.5">
                    {item.label}
                  </span>
                </button>
              </Magnetic>
            );
          })}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <Magnetic strength={15}>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:border-[#ff6a2b]/50 transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between items-end">
                <span
                  className={`h-0.5 bg-current rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "w-5 rotate-45 translate-y-1.5 bg-[#ff6a2b]" : "w-5"
                  }`}
                />
                <span
                  className={`h-0.5 bg-current rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "opacity-0" : "w-3.5"
                  }`}
                />
                <span
                  className={`h-0.5 bg-current rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "w-5 -rotate-45 -translate-y-2 bg-[#ff6a2b]" : "w-4"
                  }`}
                />
              </div>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-x-0 top-[70px] bg-[#0b0b0d]/95 backdrop-blur-xl border-b border-white/10 p-6 z-50 shadow-2xl"
          >
            <div className="flex flex-col gap-4 font-mono">
              <button
                type="button"
                onClick={() => handleNavClick("home")}
                className={`text-left text-lg py-2 px-3 rounded-lg flex items-center justify-between ${
                  activeTab === "home"
                    ? "text-[#ff6a2b] bg-white/5 font-semibold"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                <span>00 / Home</span>
                {activeTab === "home" && <span className="w-2 h-2 rounded-full bg-[#ff6a2b]" />}
              </button>

              {navItems.map((item, index) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left text-lg py-2 px-3 rounded-lg flex items-center justify-between ${
                      isActive
                        ? "text-[#ff6a2b] bg-white/5 font-semibold"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    <span>
                      0{index + 1} / {item.label}
                    </span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#ff6a2b]" />}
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
