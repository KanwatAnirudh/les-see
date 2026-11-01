import React from "react";
import Header from "./competition/header";
// Import both cleanly from your project's components/ui alias using forward slashes
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import Contact from "./competition/contact";

export default function CustomBoard() {
  return (
    <div className="relative w-full min-h-screen bg-[#0b0b0d] text-white selection:bg-[#ff6a2b] selection:text-white scroll-smooth">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-5 backdrop-blur-md bg-[#0b0b0d]/70 border-b border-white/5 transition-all">
        <Header />
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-16"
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

        {/* Scroll indicator linking to contact */}
        <a
          href="#contact"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-xs font-mono text-zinc-500 hover:text-[#ff6a2b] transition-colors"
        >
          <span>SCROLL FOR MORE</span>
          <div className="w-5 h-9 rounded-full border border-zinc-700 flex items-start justify-center p-1">
            <div className="w-1.5 h-2 rounded-full bg-[#ff6a2b] animate-bounce" />
          </div>
        </a>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative z-10 w-full min-h-screen bg-[#0b0b0d] border-t border-white/10 flex items-center justify-center py-24"
      >
        <Contact />
      </section>
    </div>
  );
}
