// The list of every project on the page, in display order.
// To add a project: create src/data/projects/<slug>.ts, then add it to `all`.
import type { PortfolioProject, ProjectStatus } from "@/lib/types";
import { entityResolution } from "@/data/projects/entity-resolution";
import { findMyNextJob } from "@/data/projects/find-my-next-job";
import { modelEvaluation } from "@/data/projects/model-evaluation";
import { researchAgents } from "@/data/projects/research-agents";

const all: PortfolioProject[] = [modelEvaluation, entityResolution, researchAgents, findMyNextJob];

/** Display text for each status. */
export const statusLabel: Record<ProjectStatus, string> = {
  "in-progress": "Work in progress",
  complete: "Completed",
};

/** Published projects, in the order listed above. */
export function getProjects(): PortfolioProject[] {
  return all.filter((p) => p.published);
}
