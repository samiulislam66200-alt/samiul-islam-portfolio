"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Layers,
  X,
} from "lucide-react";
import { projectsData, type ProjectItem } from "@/data";
import { GlowCard, Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        projectsData
          .map((p) => p.category)
          .filter((c): c is NonNullable<typeof c> => Boolean(c))
      )
    );
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Projects"
        />

        {/* Category Filter Tabs */}
        {categories.length > 2 ? (
          <Reveal className="mb-12 flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? "text-white"
                      : "border border-slate-800/80 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-blue-500/40 bg-gradient-to-r from-blue-600/30 to-purple-600/30"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </Reveal>
        ) : null}
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className={`grid gap-6 ${
          filteredProjects.length <= 1
            ? "grid-cols-1"
            : filteredProjects.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const hasDetails = Boolean(
              project.tagline ||
                project.description ||
                project.highlights.length > 0 ||
                project.techStack.length > 0
            );

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
              <GlowCard
                accent={idx % 2 === 0 ? "blue" : "purple"}
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  {(project.category || project.status) ? (
                    <div className="mb-4 flex items-center justify-between gap-2">
                      {project.category ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[11px] text-purple-200">
                          <Layers className="h-3 w-3" />
                          {project.category}
                        </span>
                      ) : (
                        <span />
                      )}
                      {project.status ? (
                        <span className="font-mono text-[11px] text-slate-400">
                          {project.status}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  <h3 className="text-xl font-semibold text-slate-50 transition-colors group-hover:text-blue-300">
                    {project.title}
                  </h3>
                  {project.tagline ? (
                    <p className="mt-1 text-xs font-medium text-blue-300/80">
                      {project.tagline}
                    </p>
                  ) : null}

                  {project.description ? (
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>
                  ) : null}

                  {project.techStack.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-[#050814] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                  {hasDetails ? (
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-semibold text-blue-300 transition hover:text-blue-200"
                    >
                      View Details &rarr;
                    </button>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-2">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} repository`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-blue-500/40 hover:text-white"
                      >
                        <FolderGit2 className="h-4 w-4" />
                      </a>
                    ) : null}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live site`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-purple-500/40 hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </GlowCard>
            </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-xl rounded-2xl border border-blue-500/30 bg-[#090f20] p-6 shadow-2xl shadow-blue-950/40 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-slate-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {(activeProject.category || activeProject.status) ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 font-mono text-xs text-purple-200">
                  {[activeProject.category, activeProject.status]
                    .filter(Boolean)
                    .join(" • ")}
                </span>
              ) : null}

              <h3
                id="project-modal-title"
                className="mt-4 text-2xl font-bold text-white"
              >
                {activeProject.title}
              </h3>
              {activeProject.tagline ? (
                <p className="mt-1 text-sm text-blue-300">
                  {activeProject.tagline}
                </p>
              ) : null}

              {activeProject.description ? (
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {activeProject.description}
                </p>
              ) : null}

              {activeProject.highlights.length > 0 && (
                <div className="mt-6">
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProject.techStack.length > 0 ? (
                <div className="mt-6 flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#050814] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
                {activeProject.repoUrl ? (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-500/50 hover:text-white"
                  >
                    <FolderGit2 className="h-4 w-4 text-blue-400" />
                    <span>Source Repository</span>
                  </a>
                ) : null}

                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:from-blue-500 hover:to-purple-500"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
