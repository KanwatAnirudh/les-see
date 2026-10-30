import React from "react";
import Header from "./competition/header";
// Import both cleanly from your project's components/ui alias using forward slashes
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import Contact from "./competition/contact";

export default function CustomBoard() {
  return (
    <main className="relative min-h-screen w-full bg-[#0b0b0d] flex items-center justify-center overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 w-full z-20 text-white p-6">
        <Header />
      </div>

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
      <div className="absolute  w-full z-20 text-white p-6">
        <Contact />
      </div>

    </main>
  );
}