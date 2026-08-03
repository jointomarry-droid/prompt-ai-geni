import { NextResponse } from "next/server";
import { AIError, chatCompletion } from "@/lib/ai";

export const runtime = "nodejs";

interface RunRequest {
  prompt: string;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export async function POST(request: Request) {
  let body: RunRequest;
  try {
    body = (await request.json()) as RunRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.prompt || !body.prompt.trim()) {
    return NextResponse.json({ error: "A prompt is required." }, { status: 400 });
  }

  try {
    const result = await chatCompletion({
      apiKey: body.apiKey,
      baseUrl: body.baseUrl,
      model: body.model || "openai/gpt-4o-mini",
      temperature: body.temperature ?? 0.7,
      maxTokens: body.maxTokens ?? 2048,
      messages: [
        { role: "system", content: "Follow the user's prompt faithfully and completely." },
        { role: "user", content: body.prompt },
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
