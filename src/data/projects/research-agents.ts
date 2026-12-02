import type { PortfolioProject } from "@/lib/types";

// Public content only: the same facts as the CV, with no client or internal tool names.
export const researchAgents: PortfolioProject = {
  slug: "research-agents",
  title: "Agentic research workflows",
  intro: "LLM workflows that search the web to research entities and find their trigger words. 97% cheaper, hours to minutes.",
  status: "complete",
  context: "Professional work · Signal AI",
  tags: ["Agents", "LLMs", "Automation"],
  published: true,
  caseStudy: {
    problem: "Researching entities and finding their trigger words was manual work: about 1,350 hours a month.",
    approach: "LLM web-search workflows that research each entity, with automated trigger-word discovery.",
    contribution: "I built the workflows.",
    evaluation: "Automated trigger-word discovery covered over 90% of the keywords chosen by experts.",
    outcomes:
      "Research unit costs fell by 97% and turnaround went from hours to minutes. 1,350 hours of work a month became 3.7.",
  },
  versions: [],
};
