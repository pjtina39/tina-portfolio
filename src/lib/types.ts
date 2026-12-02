// Shape of the career knowledge base (src/data/profile.json),
// which the home page reads.

export type SkillId = string;

export interface Profile {
  name: string;
  headline: string;
  tagline?: string;
  intro?: string;
  metrics?: { value: string; to?: string; label: string }[];
  /** Short personal story told on the home page, one string per paragraph. */
  story?: { title: string; paragraphs: string[] };
  /** Timeline. `place` marks where each step happened (shown as a small label). */
  journey?: { year: string; title: string; text: string; place?: string }[];
  featured?: { title: string; blurb: string; tags: string[]; url?: string }[];
  toolkit?: string[];
  location: string;
  summary: string;
  links: { label: string; url: string }[];
  /** true while the profile still contains placeholder text */
  placeholder?: boolean;
  skills: { id: SkillId; level: "expert" | "strong" | "working" }[];
  roles: Role[];
  projects: Project[];
  education?: { school: string; degree: string; years: string }[];
  certifications?: string[];
  languages?: string[];
}

export interface Role {
  id: string;
  title: string;
  org: string;
  start: string;
  end: string;
  summary: string;
  highlights: Highlight[];
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  highlights: Highlight[];
  url?: string;
}

/** One piece of evidence: a concrete thing done, tagged with the skills it proves. */
export interface Highlight {
  text: string;
  skills: SkillId[];
}

// ---------------------------------------------------------------------------
// Project gallery (/projects). One file per project in src/data/projects/.
// Separate from `Project` above, which is CV evidence inside profile.json.

export type ProjectStatus = "in-progress" | "complete" | "paused" | "planned";

export interface PortfolioProject {
  /** URL name: /projects/<slug> */
  slug: string;
  title: string;
  /** one or two sentences for the gallery card */
  intro: string;
  status: ProjectStatus;
  /** public repo link; leave out for private repos */
  github?: string;
  tags: string[];
  /** false = draft: hidden from the gallery and its page returns 404 */
  published: boolean;
  /** leave out to show the "coming soon" placeholder */
  caseStudy?: { problem: string; approach: string; results: string; learned: string };
  /** oldest first; can be empty */
  versions: ProjectVersion[];
}

export interface ProjectVersion {
  version: string;
  date: string;
  title: string;
  summary: string;
  /** what changed since the previous version */
  changes: string[];
  experiments: { question: string; result: string; conclusion: string }[];
  decisions: { decision: string; why: string }[];
}
