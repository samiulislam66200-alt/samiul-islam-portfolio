import type { SkillCategory } from "./types";

/**
 * Centralized Skills matrix.
 */
export const skillsData: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    subtitle: "Core languages",
    accent: "blue",
    icon: "cpu",
    skills: [
      { name: "C", note: "Beginner" },
      { name: "C++", note: "Beginner" },
      { name: "Python", note: "Beginner" },
      { name: "Java", note: "Beginner" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    subtitle: "Frontend and web fundamentals",
    accent: "blue",
    icon: "layout",
    skills: [],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    subtitle: "Application frameworks",
    accent: "purple",
    icon: "layout",
    skills: [],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Data storage and querying",
    accent: "purple",
    icon: "server",
    skills: [],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    subtitle: "Development environment and utilities",
    accent: "cyan",
    icon: "wrench",
    skills: [],
  },
];
