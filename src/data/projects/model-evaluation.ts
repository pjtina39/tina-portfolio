import type { PortfolioProject } from "@/lib/types";

// Public content only: the same facts as the CV, with no client or internal tool names.
export const modelEvaluation: PortfolioProject = {
  slug: "model-evaluation",
  title: "Model evaluation at scale",
  intro: "Reproducible LLM benchmarks on AWS Bedrock that informed the choice of production model and found a potential 25% cost saving.",
  status: "complete",
  context: "Professional work · Signal AI",
  tags: ["Benchmarking", "AWS Bedrock", "DVC", "Classification"],
  published: true,
  caseStudy: {
    problem:
      "The team needed evidence on quality, consistency and cost to choose a production LLM and to decide how documents should be classified.",
    approach:
      "Reproducible evaluation workflows on AWS Bedrock with DVC-versioned datasets. Comparative evaluations of LLMs and an emerging decision model covered classification performance, model agreement, run-to-run consistency, prompt sensitivity and inference cost. A separate study compared chunk-level with full-document LLM classification on a large dataset.",
    contribution: "I co-developed the evaluation workflows, and I ran the comparative evaluations and the chunking study.",
    evaluation: "The chunking study reached a Cohen's kappa of 0.90.",
    outcomes:
      "The benchmarks informed the choice of production LLM. The chunking study identified a potential 25% cut in processing costs.",
  },
  versions: [],
};
