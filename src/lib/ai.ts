import { PROMPT_GENIE_API_KEY, PROMPT_GENIE_BASE_URL } from "./env";

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatOptions {
  apiKey?: string;
  baseUrl?: string;
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
}

export class AIError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.name = "AIError";
    this.status = status;
  }
}

export function resolveApiKey(clientKey?: string): string {
  if (clientKey && clientKey.trim()) return clientKey.trim();
  if (PROMPT_GENIE_API_KEY) return PROMPT_GENIE_API_KEY;
  return "";
}

export function resolveBaseUrl(clientUrl?: string): string {
  if (clientUrl && clientUrl.trim()) return clientUrl.trim().replace(/\/$/, "");
  if (PROMPT_GENIE_BASE_URL) return PROMPT_GENIE_BASE_URL.replace(/\/$/, "");
  return "https://openrouter.ai/api/v1";
}

export async function chatCompletion(
  options: ChatOptions
): Promise<{ content: string; tokens: number; latencyMs: number }> {
  const apiKey = resolveApiKey(options.apiKey);
  if (!apiKey) {
    throw new AIError(
      "No API key configured. Add your key in Settings or set PROMPT_GENIE_API_KEY.",
      400
    );
  }
  const baseUrl = resolveBaseUrl(options.baseUrl);
  const endpoint = `${baseUrl}/chat/completions`;
  const started = Date.now();

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://prompt-genie.app",
      "X-Title": "PromptGenie",
    },
    body: JSON.stringify({
      model: options.model,
      messages: options.messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 2048,
    }),
  });

  const latencyMs = Date.now() - started;

  if (!res.ok) {
    const raw = await res.text().catch(() => "");
    let detail = raw;
    try {
      const parsed = JSON.parse(raw);
      detail = parsed?.error?.message ?? parsed?.message ?? raw;
    } catch {
      // keep raw text
    }
    throw new AIError(
      `AI provider error (${res.status}): ${detail.slice(0, 500)}`,
      res.status
    );
  }

  const data = await res.json();
  const content: string =
    data?.choices?.[0]?.message?.content ?? data?.content ?? "";
  const tokens: number =
    data?.usage?.total_tokens ?? Math.ceil(content.length / 4);

  return { content, tokens, latencyMs };
}
