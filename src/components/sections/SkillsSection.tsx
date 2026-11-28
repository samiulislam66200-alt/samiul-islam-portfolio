"use client";

import React from "react";
import { Cpu, Layout, Server, Wrench } from "lucide-react";
import { skillsData, type SkillCategory } from "@/data";
import { GlowCard, Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

function CategoryIcon({ icon }: { icon: SkillCategory["icon"] }) {
  switch (icon) {
    case "layout":
      return <Layout className="h-5 w-5 text-blue-400" />;
    case "server":
      return <Server className="h-5 w-5 text-purple-400" />;
    case "wrench":
      return <Wrench className="h-5 w-5 text-cyan-400" />;
    case "cpu":
      return <Cpu className="h-5 w-5 text-blue-300" />;
  }
}

export function SkillsSection() {
  const visibleCategories = skillsData.filter(
    (category) => category.skills.length > 0
  );

  const gridColsClass =
    visibleCategories.length <= 1
      ? "grid-cols-1"
      : visibleCategories.length === 3
        ? "md:grid-cols-2 lg:grid-cols-3"
        : "md:grid-cols-2";

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        index="02"
        eyebrow="Skills"
        title="Technical Skills"
      />

      <div className={`grid gap-6 ${gridColsClass}`}>
        {visibleCategories.map((category, idx) => (
          <Reveal key={category.id} delay={idx * 0.08}>
            <GlowCard accent={category.accent} className="h-full p-6 sm:p-7">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90">
                    <CategoryIcon icon={category.icon} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group/chip inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#050814]/85 px-3.5 py-2 text-sm transition hover:border-blue-500/40 hover:bg-blue-950/30"
                  >
                    <span className="font-medium text-slate-200">
                      {skill.name}
                    </span>
                    {skill.note ? (
                      <span className="border-l border-slate-800 pl-2 font-mono text-[11px] text-slate-400 group-hover/chip:text-blue-300">
                        {skill.note}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
