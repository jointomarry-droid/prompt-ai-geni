import { NextResponse } from "next/server";
import { AIError, chatCompletion } from "@/lib/ai";
import { buildTestSystemPrompt } from "@/lib/optimizer";

export const runtime = "nodejs";

interface TestModel {
  modelId: string;
  model: string;
}

interface TestRequest {
  prompt: string;
  models: TestModel[];
  apiKey?: string;
  baseUrl?: string;
  temperature?: number;
  maxTokens?: number;
}

export async function POST(request: Request) {
  let body: TestRequest;
  try {
    body = (await request.json()) as TestRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.prompt || !body.prompt.trim()) {
    return NextResponse.json({ error: "A prompt is required to test." }, { status: 400 });
  }

  const modelList = (body.models ?? []).slice(0, 4);
  if (modelList.length === 0) {
    return NextResponse.json({ error: "Select at least one model to test." }, { status: 400 });
  }

  const systemMessage = buildTestSystemPrompt(body.prompt);
  const results = await Promise.allSettled(
    modelList.map((m) =>
      chatCompletion({
        apiKey: body.apiKey,
        baseUrl: body.baseUrl,
        model: m.model,
        temperature: body.temperature ?? 0.7,
        maxTokens: body.maxTokens ?? 1024,
        messages: [
          { role: "system", content: systemMessage },
          { role: "user", content: body.prompt },
        ],
      }).then((res) => ({ ...res, modelId: m.modelId }))
    )
  );

  return NextResponse.json({
    results: results.map((r, i) => {
      const model = modelList[i];
      if (r.status === "fulfilled") {
        return {
          modelId: model.modelId,
          content: r.value.content,
          tokens: r.value.tokens,
          latencyMs: r.value.latencyMs,
          ok: true,
        };
      }
      const message = r.reason instanceof AIError ? r.reason.message : "Request failed.";
      return {
        modelId: model.modelId,
        content: "",
        tokens: 0,
        latencyMs: 0,
        ok: false,
        error: message,
      };
    }),
  });
}
