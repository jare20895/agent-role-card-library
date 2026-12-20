export type RoleCard = {
  id: string;
  name: string;
  taskType: "research" | "quality" | "planning" | "testing" | "summarization" | "analysis";
  tagline: string;
  goal: string;
  strengths: string[];
  risks: string[];
  inputs: string[];
  outputs: string[];
  promptStarter: string;
};
