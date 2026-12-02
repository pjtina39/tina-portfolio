import type { PortfolioProject } from "@/lib/types";

// Public content only: the same facts as the CV, with no client or internal tool names.
export const entityResolution: PortfolioProject = {
  slug: "entity-resolution",
  title: "Entity resolution with LLMs",
  intro: "Matches client company lists to a company database at 94–97% agreement with human annotators. Days of manual work, now minutes.",
  status: "complete",
  context: "Professional work · Signal AI",
  tags: ["LLMs", "NLP", "Evaluation", "Data pipelines"],
  published: true,
  caseStudy: {
    problem:
      "Client company lists had to be matched to an internal database by hand. Matching 1,000 companies took about 6.5 days.",
    approach:
      "An LLM-based entity resolution pipeline that matches each company on a client list to its record in the internal database, and runs in batches of thousands.",
    contribution: "I led the pipeline, from design to evaluation against human annotators.",
    evaluation: "Results were compared with human annotators and reached 94–97% agreement.",
    outcomes:
      "Matching went from 6.5 days per 1,000 companies to minutes. 5,000 entities run in under 30 minutes, at about $0.0005 per entity.",
  },
  versions: [],
};
