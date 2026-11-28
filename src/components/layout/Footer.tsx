import React from "react";
import { ArrowUp, Terminal } from "lucide-react";
import { achievementsData, navigationData, profileData } from "@/data";

export function Footer() {
  const visibleNavItems = navigationData.filter(
    (item) => item.href !== "#achievements" || achievementsData.length > 0
  );

  return (
    <footer className="border-t border-slate-800/80 bg-[#03050b]/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
            <Terminal className="h-4 w-4 text-blue-400" />
            <span className="font-mono">{profileData.name}</span>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">{profileData.role}</span>
          </div>
          <p className="text-xs text-slate-500">
            Built with Next.js, TypeScript, Tailwind CSS, Framer Motion &amp; Lucide React.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {visibleNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-slate-400 transition hover:text-blue-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition hover:border-blue-500/40 hover:text-blue-300"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
