import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2900; // ~2.9 seconds smooth cinematic load

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progressFraction = Math.min(elapsed / duration, 1);
      
      // Easing curve for realistic loading acceleration & settle
      const easedProgress = Math.floor(
        (1 - Math.pow(1 - progressFraction, 2.2)) * 100
      );

      setProgress(easedProgress);

      if (progressFraction >= 1) {
        clearInterval(interval);
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 400);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  const getStatusText = (val) => {
    if (val < 20) return "INITIALIZING CORE SYSTEMS...";
    if (val < 45) return "COMPILING 3D ISOMETRIC ENGINE...";
    if (val < 70) return "LOADING PROJECTS & EXPERIENCES...";
    if (val < 92) return "CALIBRATING INTERACTION LAYER...";
    if (val < 100) return "FINALIZING ASSETS...";
    return "EXPERIENCE READY";
  };

  return (
    <motion.div
      variants={{
        initial: { y: 0, opacity: 1 },
        exit: {
          y: "-100%",
          transition: {
            duration: 0.85,
            ease: [0.76, 0, 0.24, 1],
          },
        },
      }}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0b0b0d] text-white p-6 sm:p-12 overflow-hidden pointer-events-auto select-none"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#ff6a2b]/10 blur-[130px] pointer-events-none" />

      {/* Top Bar Details */}
      <div className="relative z-10 flex items-center justify-between w-full font-mono text-xs tracking-wider text-zinc-400">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#ff783e] animate-ping" />
          <span className="text-white font-medium">ANIRUDH KANWAT</span>
          <span className="hidden sm:inline text-zinc-600">•</span>
          <span className="hidden sm:inline text-zinc-500">PORTFOLIO // 2026</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-zinc-300">ONLINE</span>
        </div>
      </div>

      {/* Center Percentage & High-Tech Progress Counter */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto w-full max-w-xl mx-auto text-center">
        {/* Big Monospace Progress Counter */}
        <div className="font-mono text-7xl sm:text-9xl font-light tracking-tighter text-white flex items-baseline justify-center mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-[#ff783e] font-medium drop-shadow-[0_0_35px_rgba(255,106,43,0.35)]">
            {progress < 10 ? `0${progress}` : progress}
          </span>
          <span className="text-2xl sm:text-4xl text-zinc-500 font-mono ml-2 font-normal">
            %
          </span>
        </div>

        {/* Minimalist Glowing Progress Bar */}
        <div className="w-full max-w-md h-[3px] bg-white/10 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-gradient-to-r from-[#ff6a2b] via-[#ff783e] to-[#ffaa75] transition-all duration-75 ease-out shadow-[0_0_15px_#ff783e]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Dynamic Status Text */}
        <div className="h-6 flex items-center justify-center">
          <p className="font-mono text-xs tracking-widest text-[#ff783e] uppercase">
            {getStatusText(progress)}
          </p>
        </div>
      </div>

      {/* Bottom Footer Details */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between w-full font-mono text-xs text-zinc-500 gap-2">
        <div>
          <span>BHAGWAN PARSHURAM INSTITUTE OF TECHNOLOGY</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-zinc-400">SMART INDIA HACKATHON FINALIST</span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-400">JAIPUR / DELHI</span>
        </div>
      </div>
    </motion.div>
  );
}

export default LoadingScreen;

