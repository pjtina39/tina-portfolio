import type { PortfolioProject } from "@/lib/types";

// Public content only. Employer and company names stay out, matching the
// privacy rule in the find-my-next-job repo itself.
export const findMyNextJob: PortfolioProject = {
  slug: "find-my-next-job",
  title: "Find My Next Job",
  intro:
    "A career agent that checks a job description against my career evidence and drafts a tailored CV and cover letter. A human makes every decision.",
  status: "in-progress",
  context: "Personal project",
  github: "https://github.com/pjtina39/find-my-next-job",
  tags: ["Python", "Embeddings", "LLM evaluation", "Human in the loop"],
  published: true,
  caseStudy: {
    problem:
      "Tailoring a CV and cover letter to each job is slow, and a generated document is only useful if every claim in it is true.",
    approach:
      "A command-line pipeline with one step per command: ingest the job description, label it, match it against my career evidence, decide, generate documents, review. Matching uses SBERT sentence embeddings, with a separate job-level score from an LLM judge. Every generated CV line cites the evidence it uses, and a claim check flags numbers and claims the evidence doesn't support.",
    contribution:
      "A personal project. I design the pipeline, set the evaluation rules and label every job myself. A human makes every decision and approves every document.",
    evaluation:
      "My apply or skip label is saved before any model runs, so the model can't anchor my judgement. On the first baseline job the embedding fit score was 0.397, which meant skip, while my label was apply. The LLM judge scored 0.83 and agreed with my label. Cosine similarity measured topic, not whether evidence meets a requirement.",
    outcomes:
      "Work in progress. v0.1 runs one real job end to end and v0.2 finds jobs from approved searches. The first run is frozen as a baseline, so every later change is measured against the same job.",
  },
  versions: [
    {
      version: "v0.1",
      date: "Nov 2026",
      title: "One job, end to end",
      summary:
        "A command-line pipeline for one real job: ingest the job description, label it, match it against my career evidence, decide, generate documents, review.",
      changes: [
        "Pipeline: ingest → label → match → decide → generate → review, one command per step.",
        "Matching with SBERT sentence embeddings (all-MiniLM-L6-v2) instead of keyword lists.",
        "A second, job-level score from an LLM shortlist model (Jev), kept separate from the embedding score.",
        "Every generated CV line cites the evidence it uses; a claim check flags numbers and claims the evidence doesn't support.",
      ],
      experiments: [
        {
          question: "Can cosine similarity tell evidence that meets a requirement from evidence that is only related to it?",
          result:
            "Fit 0.397 → skip, but my label was apply. All 20 scored requirements landed between 0.20 and 0.48, so none could reach “matched” (0.6). The top three candidates were often within 0.01–0.07 of each other, and 10 of 20 requirements picked one of the same 3 generic evidence records. Jev gave 0.83 and agreed with my label.",
          conclusion:
            "Low scores were not missing evidence: the knowledge base has the coverage. Cosine measures topic, not whether evidence meets a requirement. Next: test retrieval, evidence wording, models and context one variable at a time, and tune thresholds only after about 5 apply and 5 skip labels.",
        },
      ],
      decisions: [
        {
          decision: "Save my apply/skip label before any model runs",
          why: "So the model can't anchor my judgement. The match step refuses to run without a label, and a test checks model code never reads it.",
        },
        {
          decision: "A missing required item caps the result at “consider”, never “skip”",
          why: "No evidence in the knowledge base is not proof the skill is missing.",
        },
        {
          decision: "Freeze the first run as a baseline",
          why: "Every later change is measured against the same job, code and knowledge-base version, so improvements are real, not noise.",
        },
      ],
    },
    {
      version: "v0.2",
      date: "Nov 2026",
      title: "Job discovery",
      summary: "From one hand-supplied job to finding jobs: approved searches, then one job page at a time.",
      changes: [
        "A boolean-search skill turns my career evidence into LinkedIn searches, saved for my approval before they run.",
        "Search and scrape commands: approved searches → new job links → one job page at a time, with a 7–10 second pause between pages.",
        "A jobs-only guard: the browser can open only job pages; messaging, feed, network and profile requests are blocked and logged.",
        "Code and data reorganised into one folder per step.",
      ],
      experiments: [
        {
          question: "Does a real search run return usable jobs?",
          result: "One search found 10 new jobs; 3 were scraped and 7 queued. LinkedIn's AI-powered search dropped the location filter and read the boolean query loosely.",
          conclusion: "Search results need filtering after the fact; the search engine can't be trusted to apply every condition.",
        },
      ],
      decisions: [
        {
          decision: "Keep runs small and slow, in my own signed-in browser",
          why: "LinkedIn has no public job-search API, so the agent behaves like a careful human rather than a crawler.",
        },
        {
          decision: "No apply/skip score before my label",
          why: "The same rule as v0.1: my labels are the future training data, so they must stay independent of the model.",
        },
      ],
    },
  ],
};
