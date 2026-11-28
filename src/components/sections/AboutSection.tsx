"use client";

import React from "react";
import { CheckCircle2, Cpu, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { aboutData, type AboutPrinciple } from "@/data";
import { GlowCard, Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

function PrincipleIcon({ icon }: { icon: AboutPrinciple["icon"] }) {
  switch (icon) {
    case "layers":
      return <Layers className="h-5 w-5 text-blue-400" />;
    case "cpu":
      return <Cpu className="h-5 w-5 text-purple-400" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5 text-cyan-400" />;
    case "sparkles":
      return <Sparkles className="h-5 w-5 text-blue-300" />;
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        index="01"
        eyebrow={aboutData.eyebrow}
        title={aboutData.title}
      />

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Bio & Current Focus */}
        <Reveal
          className={`flex flex-col justify-between gap-6 ${
            aboutData.principles.length > 0 ? "lg:col-span-6" : "lg:col-span-12"
          }`}
        >
          <GlowCard accent="blue" className="p-6 sm:p-8">
            <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </GlowCard>

          {aboutData.currentFocusItems.length > 0 ? (
            <GlowCard accent="purple" className="p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-purple-300">
                {aboutData.currentFocusLabel}
              </h3>
              <ul className="space-y-3">
                {aboutData.currentFocusItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          ) : null}
        </Reveal>

        {/* Engineering Principles Grid */}
        {aboutData.principles.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {aboutData.principles.map((principle, idx) => (
              <Reveal key={principle.title} delay={idx * 0.08}>
                <GlowCard
                  accent={idx % 2 === 0 ? "blue" : "purple"}
                  className="h-full p-6"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80">
                    <PrincipleIcon icon={principle.icon} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-100">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {principle.description}
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
