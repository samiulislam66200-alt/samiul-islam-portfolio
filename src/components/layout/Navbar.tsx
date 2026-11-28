"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Terminal, X } from "lucide-react";
import { achievementsData, navigationData, profileData } from "@/data";

const visibleNavItems = navigationData.filter(
  (item) => item.href !== "#achievements" || achievementsData.length > 0
);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom && visibleNavItems.length > 0) {
        setActiveSection(visibleNavItems[visibleNavItems.length - 1].href);
        return;
      }

      const offsets = visibleNavItems
        .map((item) => {
          const id = item.href.replace("#", "");
          const el = document.getElementById(id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { href: item.href, top: rect.top };
        })
        .filter((v): v is { href: string; top: number } => v !== null);

      const current = offsets.findLast((item) => item.top <= 180);
      setActiveSection(current ? current.href : "");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/80 bg-[#04060e]/85 backdrop-blur-xl shadow-lg shadow-blue-950/10"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-wider text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/40 bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 transition-transform duration-300 group-hover:scale-105">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-xs sm:text-sm bg-gradient-to-r from-slate-100 via-blue-200 to-purple-300 bg-clip-text text-transparent">
            {profileData.brandMark}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {visibleNavItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-blue-500/30 bg-gradient-to-r from-blue-500/15 to-purple-500/15"
                  />
                )}
                {item.label}
              </a>
            );
          })}

          {profileData.resumeUrl ? (
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-500/10 px-3.5 py-1.5 text-sm font-medium text-purple-200 transition hover:bg-purple-500/20"
            >
              <span>{profileData.resumeLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 transition hover:border-blue-500/40 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-slate-800/80 bg-[#060914]/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {visibleNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-blue-500/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              {profileData.resumeUrl ? (
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-500/15 px-3 py-2.5 text-sm font-medium text-purple-200"
                >
                  <span>{profileData.resumeLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
