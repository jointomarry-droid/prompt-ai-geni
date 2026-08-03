export type ProviderId =
  | "openai"
  | "anthropic"
  | "google"
  | "openrouter"
  | "xai"
  | "deepseek"
  | "alibaba"
  | "meta"
  | "stability"
  | "blackforest"
  | "midjourney";

export type ModelKind = "chat" | "image";

export interface AIModel {
  id: string;
  name: string;
  provider: ProviderId;
  providerName: string;
  kind: ModelKind;
  category: string;
  description: string;
  testable: boolean;
  color: string;
}

export type PromptCategory =
  | "writing"
  | "seo"
  | "programming"
  | "marketing"
  | "image"
  | "video"
  | "education"
  | "business"
  | "support"
  | "software"
  | "general";

export interface PromptVersion {
  id: string;
  label: string;
  content: string;
  createdAt: string;
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  description: string;
  category: PromptCategory;
  tags: string[];
  folderId: string | null;
  modelId: string;
  providerId: ProviderId;
  isTemplate: boolean;
  isFavorite: boolean;
  versions: PromptVersion[];
  versionIndex: number;
  createdAt: string;
  updatedAt: string;
  useCount: number;
}

export interface Folder {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface TestResult {
  modelId: string;
  modelName: string;
  providerName: string;
  response: string;
  tokens: number;
  latencyMs: number;
  error?: string;
  ok?: boolean;
}

export interface TestRun {
  id: string;
  promptId: string | null;
  promptTitle: string;
  promptContent: string;
  results: TestResult[];
  createdAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  plan: "free" | "pro" | "team";
  avatarColor: string;
}

export interface Settings {
  provider: ProviderId;
  baseUrl: string;
  model: string;
  apiKey: string;
  temperature: number;
  maxTokens: number;
  autoSave: boolean;
}

export interface OptimizeOptions {
  mode: "ai" | "rules";
  enhanceClarity: boolean;
  enhanceContext: boolean;
  enhanceTone: boolean;
  enhanceFormat: boolean;
  enhanceInstructions: boolean;
  tone: string;
  targetModel: string;
  maxTokens: number;
}

export interface ExportBundle {
  prompts: Prompt[];
  folders: Folder[];
  exportedAt: string;
}
