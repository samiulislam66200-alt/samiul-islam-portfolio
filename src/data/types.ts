export type AccentTone = "blue" | "purple" | "cyan";

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "x"
  | "website"
  | "email";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface ProfileData {
  /** Displayed in the navbar brand and hero badge */
  brandMark: string;
  /** Your full name */
  name: string;
  /** Primary role or specialization */
  role: string;
  /** Short hero headline */
  headline: string;
  /** Supporting hero summary */
  subheadline: string;
  /** Status pill text (e.g. "Open to opportunities") */
  availabilityText: string;
  showAvailability: boolean;
  /** Optional resume / CV link */
  resumeUrl: string;
  resumeLabel: string;
  /** Hero call-to-action labels */
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  /** Terminal / telemetry card lines shown in the hero visual */
  heroFocusTags: string[];
  socialLinks: SocialLink[];
}

export interface AboutPrinciple {
  title: string;
  description: string;
  icon: "layers" | "cpu" | "shield" | "sparkles";
}

export interface AboutData {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  currentFocusLabel: string;
  currentFocusItems: string[];
  principles: AboutPrinciple[];
}

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: AccentTone;
  icon: "layout" | "server" | "wrench" | "cpu";
  skills: SkillItem[];
}

export type ProjectCategory =
  | "Full-Stack"
  | "Frontend"
  | "Backend / Systems"
  | "Tooling";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category?: ProjectCategory;
  status: string;
  techStack: string[];
  highlights: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  description: string;
  coursework: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "Certification" | "Recognition" | "Competition" | "Milestone";
  description: string;
  credentialUrl?: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: "mail" | "github" | "linkedin" | "globe";
  copyable?: boolean;
}

export interface ContactData {
  eyebrow: string;
  title: string;
  description: string;
  email: string;
  location: string;
  responseNote: string;
  channels: ContactChannel[];
}
