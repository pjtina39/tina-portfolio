// The list of every project in the gallery.
// To add a project: create src/data/projects/<slug>.ts, then add it to `all`.
import type { PortfolioProject, ProjectStatus } from "@/lib/types";
import { findMyNextJob } from "@/data/projects/find-my-next-job";

const all: PortfolioProject[] = [findMyNextJob];

/** Display text for each status, shared by the gallery and the case study reader. */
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

