import type { AIModel, PromptCategory, ProviderId } from "./types";

export const PROVIDERS: Record<
  ProviderId,
  { name: string; color: string; kind: "chat" | "image" }
> = {
  openai: { name: "OpenAI", color: "#10a37f", kind: "chat" },
  anthropic: { name: "Anthropic", color: "#d97757", kind: "chat" },
  google: { name: "Google AI", color: "#4285f4", kind: "chat" },
  openrouter: { name: "OpenRouter", color: "#8b5cf6", kind: "chat" },
  xai: { name: "xAI", color: "#0d0d0d", kind: "chat" },
  deepseek: { name: "DeepSeek", color: "#4d6bfe", kind: "chat" },
  alibaba: { name: "Alibaba", color: "#ff6a00", kind: "chat" },
  meta: { name: "Meta", color: "#0866ff", kind: "chat" },
  stability: { name: "Stability AI", color: "#9322ff", kind: "image" },
  blackforest: { name: "Black Forest Labs", color: "#1e1e1e", kind: "image" },
  midjourney: { name: "Midjourney", color: "#000000", kind: "image" },
};

export const AI_MODELS: AIModel[] = [
  {
    id: "openai/gpt-4o",
    name: "GPT-4o",
    provider: "openai",
    providerName: "OpenAI",
    kind: "chat",
    category: "Flagship",
    description: "Omni-modal flagship model with strong reasoning and vision.",
    testable: true,
    color: "#10a37f",
  },
  {
    id: "openai/gpt-4o-mini",
    name: "GPT-4o mini",
    provider: "openai",
    providerName: "OpenAI",
    kind: "chat",
    category: "Fast",
    description: "Fast, affordable model ideal for everyday prompt testing.",
    testable: true,
    color: "#10a37f",
  },
  {
    id: "openai/gpt-4.1-mini",
    name: "GPT-4.1 mini",
    provider: "openai",
    providerName: "OpenAI",
    kind: "chat",
    category: "Fast",
    description: "Cheap, low-latency model with strong coding skills.",
    testable: true,
    color: "#10a37f",
  },
  {
    id: "anthropic/claude-3.7-sonnet",
    name: "Claude 3.7 Sonnet",
    provider: "anthropic",
    providerName: "Anthropic",
    kind: "chat",
    category: "Flagship",
    description: "Best-in-class writing and instruction following.",
    testable: true,
    color: "#d97757",
  },
  {
    id: "anthropic/claude-3.5-haiku",
    name: "Claude 3.5 Haiku",
    provider: "anthropic",
    providerName: "Anthropic",
    kind: "chat",
    category: "Fast",
    description: "Fast Anthropic model for high-volume prompt runs.",
    testable: true,
    color: "#d97757",
  },
  {
    id: "google/gemini-2.0-flash-001",
    name: "Gemini 2.0 Flash",
    provider: "google",
    providerName: "Google AI",
    kind: "chat",
    category: "Fast",
    description: "Google's low-latency multimodal workhorse.",
    testable: true,
    color: "#4285f4",
  },
  {
    id: "google/gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "google",
    providerName: "Google AI",
    kind: "chat",
    category: "Flagship",
    description: "Google's most capable reasoning model.",
    testable: true,
    color: "#4285f4",
  },
  {
    id: "x-ai/grok-2-1212",
    name: "Grok 2",
    provider: "xai",
    providerName: "xAI",
    kind: "chat",
    category: "Flagship",
    description: "xAI model with real-time knowledge and wit.",
    testable: true,
    color: "#0d0d0d",
  },
  {
    id: "deepseek/deepseek-chat-v3-0324",
    name: "DeepSeek V3",
    provider: "deepseek",
    providerName: "DeepSeek",
    kind: "chat",
    category: "Flagship",
    description: "Strong open model with a superb cost-to-quality ratio.",
    testable: true,
    color: "#4d6bfe",
  },
  {
    id: "deepseek/deepseek-r1",
    name: "DeepSeek R1",
    provider: "deepseek",
    providerName: "DeepSeek",
    kind: "chat",
    category: "Reasoning",
    description: "Reasoning model that shows chain-of-thought style work.",
    testable: true,
    color: "#4d6bfe",
  },
  {
    id: "qwen/qwen-2.5-72b-instruct",
    name: "Qwen 2.5 72B",
    provider: "alibaba",
    providerName: "Alibaba",
    kind: "chat",
    category: "Flagship",
    description: "Alibaba's open-weight 72B instruction model.",
    testable: true,
    color: "#ff6a00",
  },
  {
    id: "meta-llama/llama-3.3-70b-instruct",
    name: "Llama 3.3 70B",
    provider: "meta",
    providerName: "Meta",
    kind: "chat",
    category: "Flagship",
    description: "Meta's efficient open-weights 70B instruct model.",
    testable: true,
    color: "#0866ff",
  },
  {
    id: "black-forest-labs/flux-1.1-pro",
    name: "FLUX 1.1 Pro",
    provider: "blackforest",
    providerName: "Black Forest Labs",
    kind: "image",
    category: "Image",
    description: "State-of-the-art text-to-image generation.",
    testable: false,
    color: "#1e1e1e",
  },
  {
    id: "stabilityai/stable-diffusion-3.5-large",
    name: "Stable Diffusion 3.5",
    provider: "stability",
    providerName: "Stability AI",
    kind: "image",
    category: "Image",
    description: "Open image model great for detail-rich art prompts.",
    testable: false,
    color: "#9322ff",
  },
  {
    id: "midjourney/midjourney",
    name: "Midjourney v6",
    provider: "midjourney",
    providerName: "Midjourney",
    kind: "image",
    category: "Image",
    description: "Stylized, cinematic image generation.",
    testable: false,
    color: "#000000",
  },
  {
    id: "openai/dall-e-3",
    name: "DALL-E 3",
    provider: "openai",
    providerName: "OpenAI",
    kind: "image",
    category: "Image",
    description: "OpenAI's text-to-image model.",
    testable: false,
    color: "#10a37f",
  },
];

export const CATEGORIES: Record<
  PromptCategory,
  { label: string; description: string }
> = {
  writing: {
    label: "Content Writing",
    description: "Articles, copy, blog posts and creative writing.",
  },
  seo: {
    label: "SEO",
    description: "Keywords, meta tags, outlines and search optimization.",
  },
  programming: {
    label: "Programming",
    description: "Code generation, debugging, refactoring and docs.",
  },
  marketing: {
    label: "Marketing",
    description: "Campaigns, ads, emails and social media content.",
  },
  image: {
    label: "Image Generation",
    description: "Prompts for Midjourney, DALL-E, SD and FLUX.",
  },
  video: {
    label: "Video Creation",
    description: "Scripts, storyboards and video production prompts.",
  },
  education: {
    label: "Education",
    description: "Lesson plans, quizzes, tutors and study guides.",
  },
  business: {
    label: "Business Planning",
    description: "Plans, strategies, analysis and decision support.",
  },
  support: {
    label: "Customer Support",
    description: "Responses, escalation and support workflows.",
  },
  software: {
    label: "Software Development",
    description: "Architecture, reviews, planning and product work.",
  },
  general: {
    label: "General",
    description: "Anything else.",
  },
};

export const CATEGORY_KEYS = Object.keys(CATEGORIES) as PromptCategory[];

export function getModel(modelId: string): AIModel | undefined {
  return AI_MODELS.find((m) => m.id === modelId);
}

export function testableModels(): AIModel[] {
  return AI_MODELS.filter((m) => m.testable);
}
