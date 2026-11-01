import React from "react";

const Header = () => {
  return (
    <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
      <a
        href="#hero"
        className="text-sm font-mono tracking-wider text-zinc-300 hover:text-white transition-colors"
      >
        @Code by <span className="text-[#ff6a2b] font-semibold">Anirudh</span>
      </a>

      <div className="flex items-center gap-6 md:gap-8 text-sm font-mono">
        <a
          href="#work"
          className="text-zinc-400 hover:text-white transition-colors"
        >
          Work
        </a>
        <a
          href="#about"
          className="text-zinc-400 hover:text-white transition-colors"
        >
          About
        </a>
        <a
          href="#contact"
          className="px-3.5 py-1.5 rounded-full border border-[#ff6a2b]/50 text-white bg-[#ff6a2b]/10 hover:bg-[#ff6a2b] transition-all shadow-[0_0_15px_rgba(255,106,43,0.2)]"
        >
          Contact
        </a>
      </div>
    </div>
  );
};

export default Header;
