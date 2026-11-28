"use client";

import React from "react";
import { ArrowUpRight, Award, BadgeCheck, Sparkles, Trophy } from "lucide-react";
import { achievementsData, type AchievementItem } from "@/data";
import { GlowCard, Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

function AchievementIcon({ category }: { category: AchievementItem["category"] }) {
  switch (category) {
    case "Certification":
      return <BadgeCheck className="h-5 w-5 text-cyan-400" />;
    case "Competition":
      return <Trophy className="h-5 w-5 text-purple-400" />;
    case "Milestone":
      return <Sparkles className="h-5 w-5 text-blue-300" />;
    default:
      return <Award className="h-5 w-5 text-blue-400" />;
  }
}

export function AchievementsSection() {
  if (achievementsData.length === 0) {
    return null;
  }

  return (
    <section
      id="achievements"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        index="05"
        eyebrow="Achievements"
        title="Achievements & Certifications"
      />

      {achievementsData.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievementsData.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <GlowCard
                accent={idx % 2 === 0 ? "purple" : "blue"}
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90">
                      <AchievementIcon category={item.category} />
                    </div>
                    <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-200">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-50">
                    {item.title}
                  </h3>

                  <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-medium text-purple-300">
                      {item.issuer}
                    </span>
                    <span className="font-mono">{item.date}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                {item.credentialUrl ? (
                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 transition hover:text-blue-200"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : null}
              </GlowCard>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <GlowCard accent="purple" className="p-6 sm:p-7">
            <div className="flex items-center gap-3.5 text-sm text-slate-400">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90">
                <Award className="h-5 w-5 text-blue-400" />
              </div>
              <p>
                Verified achievements, competition milestones, and certifications will be published here as they are earned.
              </p>
            </div>
          </GlowCard>
        </Reveal>
      )}
    </section>
  );
}
