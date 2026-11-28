# Portfolio Editing Guide (`src/data/`)

Welcome! Your portfolio is designed so **all of your personal text, links, skills, projects, education, and achievements live inside one folder: `src/data/`**.

You do **not** need to touch React components, CSS, or layout files to update your website. Just edit the TypeScript data files in `src/data/`, save your changes, and refresh the site.

---

## Table of Contents

1. [Overview of `src/data/` Files](#overview-of-srcdata-files)
2. [Important Formatting Rules (Read First!)](#important-formatting-rules-read-first)
3. [File-by-File Reference](#file-by-file-reference)
   - [1. `src/data/profile.ts` — Hero, Identity & Navigation Brand](#1-srcdataprofilets--hero-identity--navigation-brand)
   - [2. `src/data/about.ts` — About Bio & Engineering Principles](#2-srcdataaboutts--about-bio--engineering-principles)
   - [3. `src/data/skills.ts` — Skills Matrix](#3-srcdataskillsts--skills-matrix)
   - [4. `src/data/projects.ts` — Projects Showcase & Modal Details](#4-srcdataprojectsts--projects-showcase--modal-details)
   - [5. `src/data/education.ts` — Academic Timeline](#5-srcdataeducationts--academic-timeline)
   - [6. `src/data/achievements.ts` — Achievements & Certifications](#6-srcdataachievementsts--achievements--certifications)
   - [7. `src/data/contact.ts` — Contact Channels & Email Form Target](#7-srcdatacontactts--contact-channels--email-form-target)
   - [8. `src/data/navigation.ts` — Header & Footer Menu Links](#8-srcdatanavigationts--header--footer-menu-links)
   - [9. `src/data/types.ts` & `src/data/index.ts` — Schema & Exports (Reference Only)](#9-srcdatatypes-ts--srcdataindexts--schema--exports-reference-only)
4. [Quick How-To Recipes](#quick-how-to-recipes)
5. [Checking Your Edits Before Publishing](#checking-your-edits-before-publishing)

---

## Overview of `src/data/` Files

| File | What It Controls | Edit Regularly? |
| :--- | :--- | :--- |
| `src/data/profile.ts` | Page `<title>`, navbar brand, resume button, Hero headline, focus tags, social links | Yes |
| `src/data/about.ts` | About section intro, bio paragraphs, current focus list, 4 principle cards | Yes |
| `src/data/skills.ts` | Skill category cards and individual technology chips | Yes |
| `src/data/projects.ts` | Project cards, category filter tabs, and "View Details" modal content | Yes |
| `src/data/education.ts` | Education vertical timeline cards and coursework tags | Yes |
| `src/data/achievements.ts` | Certifications, awards, competitions, and milestone cards | Yes |
| `src/data/contact.ts` | Contact cards, copyable email, location, and email form destination | Yes |
| `src/data/navigation.ts` | Top navigation bar links and footer quick links | Rarely |
| `src/data/types.ts` | TypeScript rules defining required/optional fields and allowed values | No (unless customizing code) |
| `src/data/index.ts` | Re-exports all data files from one place | No (unless adding new files) |

---

## Important Formatting Rules (Read First!)

Because these files are TypeScript (`.ts`), following a few simple syntax rules prevents errors:

1. **Always wrap text in quotes** (`"..."` or `'...'`):
   - Example: `name: "Samira Rahman",`
   - If your text contains double quotes (`"`), either use single quotes around the string or escape them (`\"`).
   - If your text contains an apostrophe (`'`), wrap the string in double quotes: `"Let's build something great."`
2. **Put a comma `,` after every property and every object in a list**:
   - Missing a comma between two projects or two fields will cause a syntax error.
3. **Never use duplicate `id` values inside the same file**:
   - Files like `skills.ts`, `projects.ts`, `education.ts`, `achievements.ts`, and `contact.ts` require a unique `id` on each item (for example, `"project-1"`, `"project-2"`). Use lowercase letters, numbers, and hyphens.
4. **Do not use `true`/`false` inside quotes when a boolean is expected**:
   - Correct: `showAvailability: true,`
   - Wrong: `showAvailability: "true",`
5. **Respect exact allowed option words (unions)**:
   - Some fields only accept specific exact words (like `"blue" | "purple" | "cyan"` or `"Full-Stack" | "Frontend"`). Writing `"green"` or `"fullstack"` will fail TypeScript checks. Allowed values for each field are listed below.
6. **Optional URL fields (`resumeUrl`, `repoUrl`, `liveUrl`, `credentialUrl`)**:
   - Leave them as an empty string `""` (or omit optional fields marked with `?`) to **hide** that button/link on the website.
   - When adding a web link, include `https://` (e.g., `"https://github.com/username/repo"`).
   - When adding an email link in `href`, start with `mailto:` (e.g., `"mailto:you@domain.com"`).
7. **Keep information accurate**:
   - Only enter real projects, education, and verified achievements.

---

## File-by-File Reference

### 1. `src/data/profile.ts` — Hero, Identity & Navigation Brand

**What it controls:**
- Browser tab title (`<name> — <role>`) and meta description (`subheadline`)
- Top-left brand mark in the navbar (`brandMark`)
- Optional Resume button in the navbar (`resumeUrl` and `resumeLabel`)
- The entire Hero section (`#top`): availability pill, name/role line, main headline, summary paragraph, CTA buttons, social links, and the `profile.config.ts` console card on the right.

**Fields:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `brandMark` | **Required** | `string` | `"SAMIRA.DEV"` |
| `name` | **Required** | `string` | `"Samira Rahman"` |
| `role` | **Required** | `string` | `"Full-Stack Developer"` |
| `headline` | **Required** | `string` | `"Building fast, reliable web applications with TypeScript."` |
| `subheadline` | **Required** | `string` | `"Computer Science graduate focused on Next.js, accessible UI systems, and scalable APIs."` |
| `availabilityText` | **Required** | `string` | `"Open to Software Engineer roles"` |
| `showAvailability` | **Required** | `boolean` (`true` or `false`) | `true` |
| `resumeUrl` | **Required** (can be `""`) | `string` (URL or `""` to hide Resume button) | `"https://example.com/resume.pdf"` or `""` |
| `resumeLabel` | **Required** | `string` | `"Resume"` |
| `primaryCtaLabel` | **Required** | `string` (scrolls to `#projects`) | `"View Projects"` |
| `secondaryCtaLabel` | **Required** | `string` (scrolls to `#contact`) | `"Contact Me"` |
| `heroFocusTags` | **Required** | `string[]` (array of short tags) | `["Next.js & TypeScript", "REST APIs", "UI Design"]` |
| `socialLinks` | **Required** | `SocialLink[]` (array of objects below) | See below |

**Each item inside `socialLinks`:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `platform` | **Required** | `"github"` \| `"linkedin"` \| `"x"` \| `"website"` \| `"email"` | `"github"` |
| `label` | **Required** | `string` | `"GitHub"` |
| `href` | **Required** | `string` (`https://...` or `mailto:...`) | `"https://github.com/samira-dev"` |

> **Tip:** Set `resumeUrl: "/resume.pdf"` if you place a PDF file at `public/resume.pdf`. Leave `resumeUrl: ""` to hide the Resume button in the navbar.

---

### 2. `src/data/about.ts` — About Bio & Engineering Principles

**What it controls:**
- The **01 // ABOUT** section (`#about`), including the heading, bio paragraphs on the left, the "Current Focus" card, and the 4 principle cards on the right.

**Fields:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `eyebrow` | **Required** | `string` | `"About"` |
| `title` | **Required** | `string` | `"Thoughtful engineering paired with clean, intentional design."` |
| `paragraphs` | **Required** | `string[]` (each string renders as its own paragraph) | `["I am a developer based in...", "My main focus is..."]` |
| `currentFocusLabel` | **Required** | `string` | `"Current Focus"` |
| `currentFocusItems` | **Required** | `string[]` (bullet items with checkmarks) | `["Shipping full-stack Next.js apps", "Improving web accessibility"]` |
| `principles` | **Required** | `AboutPrinciple[]` (recommended: 4 items for the 2x2 grid) | See below |

**Each item inside `principles`:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `title` | **Required** | `string` | `"Type-Safe Reliability"` |
| `description` | **Required** | `string` | `"Strict TypeScript contracts that catch bugs before runtime."` |
| `icon` | **Required** | `"layers"` \| `"cpu"` \| `"shield"` \| `"sparkles"` | `"shield"` |

---

### 3. `src/data/skills.ts` — Skills Matrix

**What it controls:**
- The **02 // SKILLS** section (`#skills`), displaying categorized cards with technology chips.

**`skillsData` is an array (`SkillCategory[]`). Each category object has:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `id` | **Required** | `string` (unique identifier) | `"cloud-devops"` |
| `title` | **Required** | `string` | `"Cloud & DevOps"` |
| `subtitle` | **Required** | `string` | `"Deployment, containers, and automation"` |
| `accent` | **Required** | `"blue"` \| `"purple"` \| `"cyan"` | `"cyan"` |
| `icon` | **Required** | `"layout"` \| `"server"` \| `"wrench"` \| `"cpu"` | `"wrench"` |
| `skills` | **Required** | `SkillItem[]` (array of skill chips) | See below |

**Each item inside `skills`:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `name` | **Required** | `string` | `"Docker"` |
| `note` | *Optional* | `string` (short sub-label next to the skill name) | `"Containers"` |

---

### 4. `src/data/projects.ts` — Projects Showcase & Modal Details

**What it controls:**
- The **03 // PROJECTS** section (`#projects`), including the automatically generated category filter tabs, the project cards grid, and the "View Details" popup modal.

**`projectsData` is an array (`ProjectItem[]`). Each project object has:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `id` | **Required** | `string` (unique identifier) | `"taskflow-api"` |
| `title` | **Required** | `string` | `"TaskFlow Workspace"` |
| `tagline` | **Required** | `string` (short 1-line subtitle under the title) | `"Collaborative Kanban app with real-time sync"` |
| `description` | **Required** | `string` (concise summary shown on card & modal) | `"A full-stack project tracker built with Next.js and PostgreSQL."` |
| `category` | **Required** | `"Full-Stack"` \| `"Frontend"` \| `"Backend / Systems"` \| `"Tooling"` | `"Full-Stack"` |
| `status` | **Required** | `string` (badge on top-right of card) | `"Live"` or `"Completed"` or `"In Progress"` |
| `techStack` | **Required** | `string[]` (tags shown on card & modal) | `["Next.js", "TypeScript", "PostgreSQL"]` |
| `highlights` | **Required** (can be `[]`) | `string[]` (bullet points shown in "View Details" modal) | `["Implemented role-based access control", "Added unit tests"]` |
| `repoUrl` | *Optional* | `string` (GitHub/source URL; omit or `""` to hide icon) | `"https://github.com/username/taskflow"` |
| `liveUrl` | *Optional* | `string` (deployed demo URL; omit or `""` to hide icon) | `"https://taskflow.example.com"` |
| `featured` | *Optional* | `boolean` (`true` or `false`) | `true` |

> **Note:** The filter buttons (`All`, `Full-Stack`, `Frontend`, etc.) are automatically generated from the `category` values present in `projectsData`.

---

### 5. `src/data/education.ts` — Academic Timeline

**What it controls:**
- The **04 // EDUCATION** section (`#education`), rendered as a glowing vertical timeline.

**`educationData` is an array (`EducationItem[]`). Each education entry has:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `id` | **Required** | `string` (unique identifier) | `"bsc-cs"` |
| `degree` | **Required** | `string` | `"Bachelor of Science"` |
| `field` | **Required** | `string` | `"Computer Science & Engineering"` |
| `institution` | **Required** | `string` | `"Example State University"` |
| `period` | **Required** | `string` | `"2021 – 2025"` |
| `location` | **Required** | `string` | `"Dhaka, Bangladesh"` |
| `description` | **Required** | `string` | `"Focused on software architecture, databases, and distributed systems."` |
| `coursework` | **Required** (can be `[]`) | `string[]` (hides "Focus:" row if `[]`) | `["Algorithms", "Operating Systems", "Databases"]` |

---

### 6. `src/data/achievements.ts` — Achievements & Certifications

**What it controls:**
- The **05 // ACHIEVEMENTS** section (`#achievements`), displayed as a grid of recognition, certification, competition, and milestone cards.

**`achievementsData` is an array (`AchievementItem[]`). Each achievement entry has:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `id` | **Required** | `string` (unique identifier) | `"aws-ccp-2025"` |
| `title` | **Required** | `string` | `"AWS Certified Cloud Practitioner"` |
| `issuer` | **Required** | `string` | `"Amazon Web Services"` |
| `date` | **Required** | `string` | `"March 2025"` |
| `category` | **Required** | `"Certification"` \| `"Recognition"` \| `"Competition"` \| `"Milestone"` | `"Certification"` |
| `description` | **Required** | `string` | `"Validated foundational knowledge of AWS cloud architecture and security."` |
| `credentialUrl` | *Optional* | `string` (omit or `""` to hide "Verify Credential" link) | `"https://www.credly.com/badges/example"` |

---

### 7. `src/data/contact.ts` — Contact Channels & Email Form Target

**What it controls:**
- The **06 // CONTACT** section (`#contact`), including direct link cards (with copy-to-clipboard support) and the "Compose Email" form recipient.

**Fields:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `eyebrow` | **Required** | `string` | `"Contact"` |
| `title` | **Required** | `string` | `"Let's build something remarkable together."` |
| `description` | **Required** | `string` | `"Feel free to reach out for collaborations or engineering roles."` |
| `email` | **Required** | `string` (recipient email used by the form) | `"samira@example.com"` |
| `location` | **Required** | `string` | `"Dhaka, Bangladesh (Open to Remote)"` |
| `responseNote` | **Required** | `string` | `"Typically responds within 24 hours"` |
| `channels` | **Required** | `ContactChannel[]` (array of contact cards) | See below |

**Each item inside `channels`:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `id` | **Required** | `string` (unique identifier) | `"email"` |
| `label` | **Required** | `string` | `"Email"` |
| `value` | **Required** | `string` (text displayed and copied if `copyable: true`) | `"samira@example.com"` |
| `href` | **Required** | `string` (`mailto:...` or `https://...`) | `"mailto:samira@example.com"` |
| `icon` | **Required** | `"mail"` \| `"github"` \| `"linkedin"` \| `"globe"` | `"mail"` |
| `copyable` | *Optional* | `boolean` (`true` shows a Copy button next to the card) | `true` |

---

### 8. `src/data/navigation.ts` — Header & Footer Menu Links

**What it controls:**
- Links shown in the top navigation bar and bottom footer.

**`navigationData` is an array (`NavItem[]`). Each item has:**

| Field | Required? | Type / Allowed Values | Example Value |
| :--- | :--- | :--- | :--- |
| `label` | **Required** | `string` | `"Projects"` |
| `href` | **Required** | `string` (section anchor `#id`) | `"#projects"` |

> Valid section anchors on the homepage are `#top`, `#about`, `#skills`, `#projects`, `#education`, `#achievements`, and `#contact`.

---

### 9. `src/data/types.ts` & `src/data/index.ts` — Schema & Exports (Reference Only)

- **`src/data/types.ts`**: Contains TypeScript `interface` and `type` definitions (`ProfileData`, `AboutData`, `SkillCategory`, `ProjectItem`, `EducationItem`, `AchievementItem`, `ContactData`, `NavItem`, etc.). TypeScript uses this file to catch typos or missing required fields automatically.
- **`src/data/index.ts`**: Exports all data constants and types from a single import path (`@/data`) so components stay clean.

You normally **do not** need to edit either of these two files.

---

## Quick How-To Recipes

### How to Add a New Project

Open `src/data/projects.ts` and paste a new object inside `projectsData: ProjectItem[] = [ ... ]`:

```ts
  {
    id: "my-new-project",
    title: "DevNotes Markdown Wiki",
    tagline: "Fast keyboard-first note organizer",
    description:
      "A clean workspace for organizing technical notes with instant search and tag filtering.",
    category: "Frontend",
    status: "Live",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Built instant client-side search across markdown notes.",
      "Added keyboard shortcuts for quick navigation.",
    ],
    repoUrl: "https://github.com/your-username/devnotes",
    liveUrl: "https://devnotes.example.com",
    featured: true,
  },
```

### How to Add a Skill (or Skill Category)

Open `src/data/skills.ts`:
- **To add a skill to an existing category**, add `{ name: "Redis", note: "Caching" },` inside that category's `skills` array.
- **To add a brand-new category card**, add a new object to `skillsData`:

```ts
  {
    id: "testing",
    title: "Testing & QA",
    subtitle: "Automated verification and reliability",
    accent: "purple",
    icon: "wrench",
    skills: [
      { name: "Vitest", note: "Unit Tests" },
      { name: "Playwright", note: "E2E" },
    ],
  },
```

### How to Add a New Education Entry

Open `src/data/education.ts` and add a new object to `educationData` (newest entry first):

```ts
  {
    id: "university-degree",
    degree: "B.Sc. in Computer Science",
    field: "Software Engineering",
    institution: "Your University Name",
    period: "2021 – 2025",
    location: "City, Country",
    description:
      "Completed core computer science curriculum and capstone software engineering project.",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Computer Networks",
    ],
  },
```

### How to Add a New Achievement

Open `src/data/achievements.ts` and add a new object to `achievementsData`:

```ts
  {
    id: "hackathon-2025",
    title: "Regional Coding Hackathon Finalist",
    issuer: "Tech Community Event",
    date: "November 2025",
    category: "Competition",
    description:
      "Built a working accessibility audit tool within 24 hours with a three-person team.",
    credentialUrl: "",
  },
```

---

## Checking Your Edits Before Publishing

After editing any file in `src/data/`, run these commands in your project folder (`d:\Portfolio`) to verify there are no typos or broken types:

```powershell
npx.cmd tsc --noEmit
npm.cmd run lint
npm.cmd run build
```

To preview your updated portfolio locally:

```powershell
npm.cmd run dev
```

Then open `http://localhost:3000` in your browser.
