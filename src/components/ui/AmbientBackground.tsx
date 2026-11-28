"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
      />

      {/* Fixed futuristic backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04060e]"
      >
        <div className="bg-cyber-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_20%,#000_55%,transparent_100%)]" />

        {/* Ambient radial glows */}
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-purple-600/15 blur-[130px]" />
        <div className="absolute -bottom-48 left-1/3 h-[460px] w-[460px] rounded-full bg-indigo-600/12 blur-[140px]" />
      </div>
    </>
  );
}
