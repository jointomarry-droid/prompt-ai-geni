export interface SkillEntry {
  _id?: unknown;
  title: string;
  description: string;
  content: string;
  source: SkillSource;
  category: string;
  tags: string[];
  author?: string;
  repository?: string;
  stars?: number;
  language?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  createdAt: string;
  updatedAt: string;
}

export type SkillSource =
  | "superpowers"
  | "anthropic-skills"
  | "matt-pocock-skills"
  | "awesome-claude-code"
  | "wshobson-agents";

export interface SkillSourceInfo {
  id: SkillSource;
  name: string;
  description: string;
  icon: string;
  color: string;
  repository: string;
}

export const SKILL_SOURCES: SkillSourceInfo[] = [
  {
    id: "superpowers",
    name: "Superpowers",
    description: "Enhanced AI capabilities and power-user techniques for maximum productivity.",
    icon: "Zap",
    color: "#f59e0b",
    repository: "superpowers",
  },
  {
    id: "anthropic-skills",
    name: "Anthropic Skills",
    description: "Official Anthropic prompt engineering patterns and Claude-optimized workflows.",
    icon: "Bot",
    color: "#d97757",
    repository: "anthropic",
  },
  {
    id: "matt-pocock-skills",
    name: "Matt Pocock Skills",
    description: "TypeScript, testing, and full-stack development skills by Matt Pocock.",
    icon: "Code",
    color: "#3b82f6",
    repository: "matt-pocock",
  },
  {
    id: "awesome-claude-code",
    name: "Awesome Claude Code",
    description: "Curated collection of Claude Code prompts, tools, and best practices.",
    icon: "Star",
    color: "#8b5cf6",
    repository: "awesome-claude-code",
  },
  {
    id: "wshobson-agents",
    name: "Wshobson Agents",
    description: "Multi-agent orchestration patterns and autonomous AI agent workflows.",
    icon: "Network",
    color: "#10b981",
    repository: "wshobson/agents",
  },
];
