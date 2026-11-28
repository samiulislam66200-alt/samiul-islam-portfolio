"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Code2,
  Globe,
  Mail,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { contactData, profileData, type SocialPlatform } from "@/data";

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "github":
      return <GitHubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" />;
    case "email":
      return <Mail className="h-4 w-4" />;
    default:
      return <Globe className="h-4 w-4" />;
  }
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.65,
      delay: prefersReducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-16 pb-24 sm:px-6 sm:pt-24 sm:pb-32 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Copy & CTAs */}
        <div className="lg:col-span-7">
          {profileData.showAvailability && (
            <motion.div
              {...fadeUp(0.05)}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-500/30 bg-blue-950/40 px-4 py-1.5 text-xs font-medium text-blue-200 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span>{profileData.availabilityText}</span>
            </motion.div>
          )}

          <motion.p
            {...fadeUp(0.1)}
            className="mb-3 font-mono text-sm uppercase tracking-[0.22em] text-purple-300"
          >
            {profileData.headline
              ? `${profileData.name} — ${profileData.role}`
              : profileData.role}
          </motion.p>

          <motion.h1
            {...fadeUp(0.16)}
            className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]"
          >
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-300 bg-clip-text text-transparent">
              {profileData.headline || profileData.name}
            </span>
          </motion.h1>

          {profileData.subheadline ? (
            <motion.p
              {...fadeUp(0.22)}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {profileData.subheadline}
            </motion.p>
          ) : null}

          <motion.div
            {...fadeUp(0.28)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            >
              <span>{profileData.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-purple-500/50 hover:bg-slate-800/70 hover:text-white"
            >
              <span>{profileData.secondaryCtaLabel}</span>
              <ChevronRight className="h-4 w-4 text-purple-400" />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            {...fadeUp(0.34)}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500">
              Connect
            </span>
            <span className="h-px w-6 bg-slate-800" />
            {profileData.socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target={social.platform === "email" ? undefined : "_blank"}
                rel={
                  social.platform === "email" ? undefined : "noopener noreferrer"
                }
                aria-label={social.label}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-200"
              >
                <SocialIcon platform={social.platform} />
                <span>{social.label}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: Futuristic Identity Console Card */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.7,
            delay: prefersReducedMotion ? 0 : 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-blue-500/25 bg-gradient-to-b from-[#0d1428]/90 to-[#070b18]/95 p-6 shadow-2xl shadow-blue-950/30 backdrop-blur-xl">
            {/* Corner Accent Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-px right-12 left-12 h-px bg-gradient-to-r from-transparent via-blue-400/80 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px right-12 left-12 h-px bg-gradient-to-r from-transparent via-purple-400/70 to-transparent"
            />

            {/* Window Header */}
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-purple-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                profile
              </span>
            </div>

            {/* Identity Readout */}
            <div className="space-y-4 font-mono text-xs sm:text-sm">
              <div className="rounded-xl border border-slate-800/90 bg-[#050814]/90 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <Code2 className="h-4 w-4 text-blue-400" />
                  <span>identity</span>
                </div>
                <div className="mt-2 space-y-1.5 text-slate-300">
                  <p>
                    <span className="text-purple-400">name:</span>{" "}
                    <span className="text-blue-200">&quot;{profileData.name}&quot;</span>
                  </p>
                  <p>
                    <span className="text-purple-400">role:</span>{" "}
                    <span className="text-cyan-200">&quot;{profileData.role}&quot;</span>
                  </p>
                  {contactData.location ? (
                    <p>
                      <span className="text-purple-400">location:</span>{" "}
                      <span className="text-slate-300">&quot;{contactData.location}&quot;</span>
                    </p>
                  ) : null}
                </div>
              </div>

              {profileData.heroFocusTags.length > 0 ? (
                <div>
                  <div className="mb-2.5 flex items-center gap-2 text-xs text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                    <span className="uppercase tracking-wider">Core Focus Areas</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profileData.heroFocusTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-xs text-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
