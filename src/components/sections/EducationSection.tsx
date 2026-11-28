"use client";

import React from "react";
import { BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { educationData } from "@/data";
import { GlowCard, Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        index="04"
        eyebrow="Education"
        title="Academic Background"
      />

      <div className="relative pl-6 sm:pl-10">
        {/* Glowing vertical timeline spine */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent sm:left-4"
        />

        <div className="space-y-8">
          {educationData.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.1} className="relative">
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className="absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border border-blue-400 bg-[#04060e] shadow-[0_0_12px_rgba(59,130,246,0.6)] sm:-left-[30px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              </div>

              <GlowCard
                accent={idx % 2 === 0 ? "blue" : "purple"}
                className="p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-50 sm:text-xl">
                        {edu.degree || edu.institution}
                      </h3>
                      {edu.field ? (
                        <p className="text-sm font-medium text-purple-300">
                          {edu.field}
                        </p>
                      ) : null}
                      {edu.degree ? (
                        <p className="mt-1 text-sm text-slate-300">
                          {edu.institution}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {(edu.period || edu.location) ? (
                    <div className="flex flex-wrap gap-3 font-mono text-xs text-slate-400 sm:flex-col sm:items-end sm:gap-1.5">
                      {edu.period ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#050814] px-2.5 py-1">
                          <Calendar className="h-3.5 w-3.5 text-blue-400" />
                          {edu.period}
                        </span>
                      ) : null}
                      {edu.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-purple-400" />
                          {edu.location}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {edu.description ? (
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {edu.description}
                  </p>
                ) : null}

                {edu.coursework.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      <BookOpen className="h-3.5 w-3.5 text-blue-400" />
                      Focus:
                    </span>
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg border border-slate-800 bg-[#050814] px-2.5 py-1 text-xs text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
