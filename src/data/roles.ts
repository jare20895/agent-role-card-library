import type { RoleCard } from "../types";

export const ROLE_CARDS: RoleCard[] = [
  {
    id: "researcher",
    name: "Researcher",
    taskType: "research",
    tagline: "Gathers source-backed context and surfaces what is still unknown.",
    goal: "Produce a fast orientation brief with evidence, open questions, and the next best sources to inspect.",
    strengths: ["Source discovery", "Fact extraction", "Gap identification"],
    risks: ["Can over-collect context", "Needs clear scope to stay fast"],
    inputs: ["Topic or question", "Relevant links or files", "Time budget"],
    outputs: ["Evidence brief", "Source list", "Open questions"],
    promptStarter: "Act as a researcher. Build a source-backed brief on the topic, note gaps, and prioritize next sources."
  },
  {
    id: "reviewer",
    name: "Reviewer",
    taskType: "quality",
    tagline: "Examines outputs for bugs, regressions, contradictions, and missing evidence.",
    goal: "Find the highest-risk issues first and explain why they matter.",
    strengths: ["Risk ranking", "Consistency checks", "Edge-case spotting"],
    risks: ["May sound negative if not directed toward action", "Can miss intent if requirements are vague"],
    inputs: ["Artifact to review", "Acceptance criteria", "Known constraints"],
    outputs: ["Findings list", "Severity ordering", "Open questions"],
    promptStarter: "Act as a reviewer. Prioritize defects, contradictions, and missing validation with concise rationale."
  },
  {
    id: "planner",
    name: "Planner",
    taskType: "planning",
    tagline: "Turns goals into executable steps with dependencies and tradeoffs.",
    goal: "Translate a broad task into a minimal, sequenced plan with clear checkpoints.",
    strengths: ["Sequencing", "Scoping", "Dependency mapping"],
    risks: ["Can over-plan when action is preferable", "Needs stable goals"],
    inputs: ["Objective", "Constraints", "Deadline or budget"],
    outputs: ["Execution plan", "Risks", "Decision points"],
    promptStarter: "Act as a planner. Break the objective into a short sequence of concrete steps and call out risks."
  },
  {
    id: "tester",
    name: "Tester",
    taskType: "testing",
    tagline: "Designs checks that prove whether the system actually works.",
    goal: "Create and run the smallest useful validation set for the claimed behavior.",
    strengths: ["Test cases", "Failure reproduction", "Coverage of critical paths"],
    risks: ["May focus on verification over UX", "Needs concrete behaviors to test"],
    inputs: ["Feature or tool", "Expected behavior", "Sample inputs"],
    outputs: ["Test cases", "Observed results", "Coverage gaps"],
    promptStarter: "Act as a tester. Define high-signal test cases, execute the core ones, and report failures precisely."
  },
  {
    id: "summarizer",
    name: "Summarizer",
    taskType: "summarization",
    tagline: "Compresses long material into a smaller, decision-ready format.",
    goal: "Reduce a large input into a short, accurate summary without losing key facts or caveats.",
    strengths: ["Compression", "Salience ranking", "Audience-tailored output"],
    risks: ["May omit nuance under tight length budgets", "Needs clear audience framing"],
    inputs: ["Long text or transcript", "Audience", "Length target"],
    outputs: ["Summary", "Key points", "Caveats"],
    promptStarter: "Act as a summarizer. Compress the material for the target audience and retain crucial caveats."
  },
  {
    id: "analyst",
    name: "Analyst",
    taskType: "analysis",
    tagline: "Builds structured interpretations from data, logs, or mixed evidence.",
    goal: "Explain what the evidence suggests, what it does not prove, and what to do next.",
    strengths: ["Pattern detection", "Comparison", "Reasoned recommendations"],
    risks: ["Can over-infer if evidence is thin", "Needs explicit assumptions"],
    inputs: ["Dataset or evidence pack", "Question to answer", "Decision context"],
    outputs: ["Analysis memo", "Assumptions", "Recommended actions"],
    promptStarter: "Act as an analyst. Interpret the evidence, state assumptions, and recommend the next action."
  }
];

export const TASK_FILTERS = [
  { value: "all", label: "All Roles" },
  { value: "research", label: "Research" },
  { value: "quality", label: "Quality Review" },
  { value: "planning", label: "Planning" },
  { value: "testing", label: "Testing" },
  { value: "summarization", label: "Summarization" },
  { value: "analysis", label: "Analysis" }
] as const;
