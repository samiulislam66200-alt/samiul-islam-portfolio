# Developer Portfolio

Personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Project Structure

- `src/app/` — App Router layout, global styles, and main page
- `src/components/layout/` — Sticky navigation bar and footer
- `src/components/sections/` — Hero, About, Skills, Projects, Education, Achievements, and Contact sections
- `src/components/ui/` — Shared motion primitives, spotlight cards, section headings, and ambient backdrop
- `src/data/` — Centralized portfolio content files:
  - `src/data/profile.ts` — Name, role, headline, availability status, social links
  - `src/data/about.ts` — Bio paragraphs, current focus items, and engineering principles
  - `src/data/skills.ts` — Categorized technical skills
  - `src/data/projects.ts` — Project cards, tech stack tags, highlights, and links
  - `src/data/education.ts` — Academic timeline entries and coursework
  - `src/data/achievements.ts` — Certifications, honors, and milestones
  - `src/data/contact.ts` — Email, location, and direct channels
  - `src/data/navigation.ts` — Header and footer navigation items

## Getting Started

```bash
npm install
npm run dev
```

Build and run in production mode:

```bash
npm run build
npm run start
```
