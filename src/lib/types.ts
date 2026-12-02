// Shape of the career knowledge base (src/data/profile.json),
// which the home page reads.

export type SkillId = string;

export interface Profile {
  name: string;
  headline: string;
  tagline?: string;
  intro?: string;
  /** skills grouped into a few named categories */
  toolkit?: { group: string; items: string[] }[];
  location: string;
  /** CV version of the profile summary */
  summary: string;
  /** summary shown in the website's About me section; leave empty to show none */
  webSummary?: string;
  links: { label: string; url: string }[];
  /** public contact address for the Contact section; leave out to hide the link */
  email?: string;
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
  /** CV version of the role description */
  summary: string;
  /** short description shown on the website; leave empty to show none */
  webSummary?: string;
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
// Projects and case studies (/#projects). One file per project in src/data/projects/.
// Separate from `Project` above, which is CV evidence inside profile.json.

export type ProjectStatus = "in-progress" | "complete";

export interface PortfolioProject {
  /** unique id for the project */
  slug: string;
  title: string;
  /** one or two sentences shown on the closed card */
  intro: string;
  status: ProjectStatus;
  /** where the work was done, e.g. "Professional work" or "Personal project" */
  context: string;
  /** public repo link; leave out for private repos */
  github?: string;
  /** live demo link, when there is one */
  demo?: string;
  tags: string[];
  /** false = draft: hidden from the page */
  published: boolean;
  caseStudy: {
    problem: string;
    approach: string;
    contribution: string;
    /** leave out when the project has no evaluation to report */
    evaluation?: string;
    outcomes: string;
  };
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
