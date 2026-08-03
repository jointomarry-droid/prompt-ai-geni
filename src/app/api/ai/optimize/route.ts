import { NextResponse } from "next/server";
import { AIError, chatCompletion } from "@/lib/ai";
import {
  buildOptimizeSystemPrompt,
  buildOptimizeUserPrompt,
} from "@/lib/optimizer";
import type { OptimizeOptions, PromptCategory } from "@/lib/types";

export const runtime = "nodejs";

interface OptimizeRequest {
  input: string;
  category: PromptCategory;
  options: OptimizeOptions;
  tone: string;
  targetModel: string;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
}

export async function POST(request: Request) {
  let body: OptimizeRequest;
  try {
    body = (await request.json()) as OptimizeRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.input || !body.input.trim()) {
    return NextResponse.json({ error: "Prompt input is required." }, { status: 400 });
  }

  const {
    input,
    category,
    options,
    tone,
    targetModel,
    apiKey,
    baseUrl,
    model,
  } = body;

  const modelId = model || "openai/gpt-4o-mini";

  try {
    const result = await chatCompletion({
      apiKey,
      baseUrl,
      model: modelId,
      temperature: 0.6,
      maxTokens: options.maxTokens || 2048,
      messages: [
        { role: "system", content: buildOptimizeSystemPrompt(input, category, options, tone) },
        { role: "user", content: buildOptimizeUserPrompt(input, targetModel) },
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
