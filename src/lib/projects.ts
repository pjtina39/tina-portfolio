// The list of every project in the gallery.
// To add a project: create src/data/projects/<slug>.ts, then add it to `all`.
import type { PortfolioProject, ProjectStatus } from "@/lib/types";
import { findMyNextJob } from "@/data/projects/find-my-next-job";

const all: PortfolioProject[] = [findMyNextJob];

/** Display text for each status, shared by the gallery and project pages. */
export const statusLabel: Record<ProjectStatus, string> = {
  "in-progress": "In progress",
  complete: "Complete",
  paused: "Paused",
  planned: "Planned",
};

/** Published projects, in the order listed above. */
export function getProjects(): PortfolioProject[] {
  return all.filter((p) => p.published);
}

/** One published project by slug, or undefined (the page then shows a 404). */
export function getProject(slug: string): PortfolioProject | undefined {
  return getProjects().find((p) => p.slug === slug);
}
