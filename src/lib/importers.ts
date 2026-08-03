import type { Prompt, PromptCategory } from "./types";
import { uid } from "./utils";

export interface ImportResult {
  imported: number;
  skipped: number;
  errors: string[];
}

function normalizeCategory(value: unknown): PromptCategory {
  const known: PromptCategory[] = [
    "writing",
    "seo",
    "programming",
    "marketing",
    "image",
    "video",
    "education",
    "business",
    "support",
    "software",
    "general",
  ];
  const v = String(value ?? "general");
  return known.includes(v as PromptCategory)
    ? (v as PromptCategory)
    : "general";
}

export function parseJsonImport(
  raw: string
): { title: string; content: string; description?: string; category?: PromptCategory; tags?: string[] }[] {
  const data = JSON.parse(raw);
  const source = Array.isArray(data) ? data : data?.prompts;
  if (!Array.isArray(source)) {
    throw new Error(
      "Unrecognized JSON. Expected a PromptGenie export or an array of prompts."
    );
  }
  return source
    .map((item) => ({
      title: String(item.title ?? item.name ?? "Imported prompt").trim(),
      content: String(item.content ?? item.prompt ?? "").trim(),
      description: item.description ? String(item.description) : undefined,
      category: normalizeCategory(item.category),
      tags: Array.isArray(item.tags)
        ? item.tags.map((t: unknown) => String(t))
        : [],
    }))
    .filter((p) => p.title && p.content);
}

export function parseMarkdownImport(raw: string) {
  const blocks = raw.split(/^##\s+/m).map((b) => b.trim()).filter(Boolean);
  return blocks
    .map((block) => {
      const lines = block.split("\n");
      const title = lines[0]?.trim() ?? "Imported prompt";
      const fenced = block.match(/```text\n([\s\S]*?)```/);
      const content = fenced
        ? fenced[1].trim()
        : lines.slice(1).join("\n").trim();
      return { title, content };
    })
    .filter((p) => p.content);
}

export function parseTextImport(raw: string) {
  return raw
    .split(/^===\s+(.+?)\s+===\s*$/m)
    .map((segment, i, arr) => {
      const content = segment.trim();
      if (!content) return null;
      const prev = arr[i - 1];
      const title = prev && !prev.includes("===") ? prev.trim() : "Imported prompt";
      return { title: title || "Imported prompt", content };
    })
    .filter((p): p is { title: string; content: string } => Boolean(p));
}

export function importPrompts(
  entries: { title: string; content: string; description?: string; category?: PromptCategory; tags?: string[] }[],
  addPrompt: (data: Omit<Prompt, "id" | "createdAt" | "updatedAt" | "useCount">) => unknown
): ImportResult {
  const result: ImportResult = { imported: 0, skipped: 0, errors: [] };
  entries.forEach((entry) => {
    try {
      addPrompt({
        title: entry.title.slice(0, 120),
        content: entry.content,
        description: entry.description ?? "",
        category: entry.category ?? "general",
        tags: entry.tags ?? [],
        folderId: null,
        modelId: "openai/gpt-4o-mini",
        providerId: "openrouter",
        isTemplate: false,
        isFavorite: false,
        versions: [],
        versionIndex: 0,
      });
      result.imported++;
    } catch {
      result.errors.push(entry.title);
    }
  });
  result.skipped = result.errors.length;
  return result;
}

export function makeShareId(promptId: string): string {
  return `${promptId}-${uid().slice(0, 4)}`;
}
