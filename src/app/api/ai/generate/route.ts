import { NextResponse } from "next/server";
import { AIError, chatCompletion } from "@/lib/ai";
import { buildGenerateSystemPrompt } from "@/lib/optimizer";
import type { PromptCategory } from "@/lib/types";

export const runtime = "nodejs";

interface GenerateRequest {
  idea: string;
  category: PromptCategory;
  modelName: string;
  tone: string;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
}

export async function POST(request: Request) {
  let body: GenerateRequest;
  try {
    body = (await request.json()) as GenerateRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.idea || !body.idea.trim()) {
    return NextResponse.json({ error: "A prompt idea is required." }, { status: 400 });
  }

  const { idea, category, modelName, tone, apiKey, baseUrl, model } = body;
  const modelId = model || "openai/gpt-4o-mini";

  try {
    const result = await chatCompletion({
      apiKey,
      baseUrl,
      model: modelId,
      temperature: 0.8,
      maxTokens: 2048,
      messages: [
        {
          role: "system",
          content: buildGenerateSystemPrompt(idea, category, modelName, tone),
        },
        {
          role: "user",
          content: `Idea: ${idea}\n\nCategory: ${category}\nTone: ${tone}`,
        },
      ],
    });
    return NextResponse.json({ output: result.content.trim(), ...result });
  } catch (err) {
    if (err instanceof AIError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    const message = err instanceof Error ? err.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
