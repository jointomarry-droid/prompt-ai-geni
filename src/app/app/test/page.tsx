"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Clock,
  FlaskConical,
  Gauge,
  Play,
  Trash2,
  Zap,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getModel, testableModels } from "@/lib/models";
import type { TestResult } from "@/lib/types";
import { countWords, estimateTokens, timeAgo, truncate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";

const MAX_MODELS = 4;

function TestInner() {
  const searchParams = useSearchParams();
  const toast = useToast();
  const { prompts, settings, addTestRun, testRuns, deleteTestRun, incrementUse } =
    useAppStore();

  const promptId = searchParams.get("prompt");
  const libraryPrompt = prompts.find((p) => p.id === promptId);

  const [source, setSource] = useState<"library" | "custom">(libraryPrompt ? "library" : "custom");
  const [selectedPromptId, setSelectedPromptId] = useState(promptId ?? "");
  const [customContent, setCustomContent] = useState("");
  const [selectedModels, setSelectedModels] = useState<string[]>([
    "openai/gpt-4o-mini",
    "anthropic/claude-3.7-sonnet",
  ]);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);
  const [ranTitle, setRanTitle] = useState("");

  const testable = testableModels();

  const toggleModel = (modelId: string) => {
    setSelectedModels((prev) => {
      if (prev.includes(modelId)) {
        return prev.filter((m) => m !== modelId);
      }
      if (prev.length >= MAX_MODELS) {
        toast("error", `You can compare up to ${MAX_MODELS} models at once.`);
        return prev;
      }
      return [...prev, modelId];
    });
  };

  const activeContent =
    source === "library"
      ? prompts.find((p) => p.id === selectedPromptId)?.content ?? ""
      : customContent;

  const runTest = async () => {
    const content = activeContent.trim();
    if (!content) {
      toast("error", "Choose or paste a prompt to test.");
      return;
    }
    if (selectedModels.length === 0) {
      toast("error", "Select at least one model.");
      return;
    }
    setRunning(true);
    setResults([]);
    const title =
      source === "library"
        ? prompts.find((p) => p.id === selectedPromptId)?.title ?? "Untitled"
        : "Custom prompt";
    try {
      const res = await fetch("/api/ai/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: content,
          models: selectedModels.map((m) => ({ modelId: m, model: m })),
          apiKey: settings.apiKey || undefined,
          baseUrl: settings.baseUrl,
          temperature: settings.temperature,
          maxTokens: 1024,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast("error", data.error || "Test run failed.");
        return;
      }
      const mapped: TestResult[] = data.results.map((r: Record<string, unknown>) => {
        const model = getModel(r.modelId as string);
        return {
          modelId: r.modelId as string,
          modelName: model?.name ?? (r.modelId as string),
          providerName: model?.providerName ?? "Unknown",
          response: (r.content as string) || "",
          tokens: (r.tokens as number) || 0,
          latencyMs: (r.latencyMs as number) || 0,
          error: (r.error as string) || undefined,
          ok: r.ok as boolean,
        };
      });
      setResults(mapped);
      setRanTitle(title);
      addTestRun({
        promptId: source === "library" ? selectedPromptId : null,
        promptTitle: title,
        promptContent: content,
        results: mapped,
      });
      if (source === "library") incrementUse(selectedPromptId);
      toast("success", `Compared ${mapped.length} model${mapped.length === 1 ? "" : "s"}.`);
    } catch {
      toast("error", "Could not reach the AI provider.");
    } finally {
      setRunning(false);
    }
  };

  const sortedResults = useMemo(() => {
    const list = [...results];
    const successful = list.filter((r) => !r.error);
    const winner = successful.length
      ? successful.reduce((best, r) => (r.tokens > best.tokens ? r : best)).modelId
      : null;
    return list
      .sort((a, b) => Number(Boolean(a.error)) - Number(Boolean(b.error)) || b.tokens - a.tokens)
      .map((r) => ({ ...r, winner: !r.error && r.modelId === winner }));
  }, [results]);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <FlaskConical className="h-6 w-6 text-indigo-500" />
          Prompt testing
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Run one prompt against multiple models and compare the real responses.
          Requires an API key in Settings.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-semibold text-slate-900 dark:text-white">1 · Prompt</h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={() => setSource("library")}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  source === "library"
                    ? "border-indigo-400 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-500/10 dark:text-indigo-300"
                    : "border-slate-200 text-slate-500 dark:border-slate-700"
                }`}
              >
                From library
              </button>
              <button
                onClick={() => setSource("custom")}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  source === "custom"
                    ? "border-indigo-400 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-500/10 dark:text-indigo-300"
                    : "border-slate-200 text-slate-500 dark:border-slate-700"
                }`}
              >
                Paste custom
              </button>
            </div>
            {source === "library" ? (
              <div className="mt-4">
                <Field label="Select prompt">
                  <Select value={selectedPromptId} onChange={(e) => setSelectedPromptId(e.target.value)}>
                    <option value="">Choose a prompt...</option>
                    {prompts.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
            ) : null}
            <div className="mt-4">
              <Textarea
                value={source === "library" ? "" : customContent}
                onChange={(e) => setCustomContent(e.target.value)}
                placeholder={source === "library" ? "" : "Paste the prompt to test..."}
                rows={8}
                disabled={source === "library"}
              />
            </div>
            {source === "library" && activeContent ? (
              <p className="mt-2 text-xs text-slate-400">
                {countWords(activeContent)} words · ~{estimateTokens(activeContent)} tokens
              </p>
            ) : null}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-semibold text-slate-900 dark:text-white">2 · Models ({selectedModels.length}/{MAX_MODELS})</h2>
            <div className="mt-4 max-h-72 space-y-1.5 overflow-y-auto scrollbar-thin pr-1">
              {testable.map((model) => {
                const active = selectedModels.includes(model.id);
                return (
                  <button
                    key={model.id}
                    onClick={() => toggleModel(model.id)}
                    className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      active
                        ? "border-indigo-400 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-500/10"
                        : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: model.color }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                        {model.name}
                      </p>
                      <p className="text-xs text-slate-400">{model.providerName}</p>
                    </div>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors ${
                        active
                          ? "border-indigo-500 bg-indigo-500 text-white"
                          : "border-slate-300 dark:border-slate-600"
                      }`}
                    >
                      {active ? <Check className="h-3.5 w-3.5" /> : null}
                    </span>
                  </button>
                );
              })}
            </div>
            <Button className="mt-4 w-full" onClick={runTest} loading={running} disabled={!activeContent.trim()}>
              <Play className="h-4 w-4" />
              {running ? "Running..." : "Run test"}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-3">
          {sortedResults.length > 0 ? (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-slate-900 dark:text-white">Results</h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Prompt: {truncate(ranTitle, 50)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {timeAgo(new Date().toISOString())}
                </div>
              </div>
              <div className={`grid gap-4 ${sortedResults.length > 1 ? "sm:grid-cols-2" : "sm:grid-cols-1"}`}>
                {sortedResults.map((result) => {
                  const model = getModel(result.modelId);
                  return (
                    <div
                      key={result.modelId}
                      className={`flex flex-col rounded-2xl border bg-white dark:bg-slate-900 ${
                        result.winner
                          ? "border-emerald-300 dark:border-emerald-500/50"
                          : "border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: model?.color }}
                          />
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {result.modelName}
                          </span>
                          {result.winner ? (
                            <Badge color="emerald">
                              <Gauge className="h-3 w-3" />
                              Winner
                            </Badge>
                          ) : null}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            <Zap className="h-3 w-3" />
                            {result.latencyMs}ms
                          </span>
                          <span>·</span>
                          <span>{result.tokens} tok</span>
                        </div>
                      </div>
                      <div className="max-h-80 flex-1 overflow-y-auto scrollbar-thin px-4 py-3">
                        {result.error ? (
                          <p className="rounded-lg bg-rose-50 p-3 text-xs text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">
                            {result.error}
                          </p>
                        ) : (
                          <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            {result.response || "(empty response)"}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-24 text-center dark:border-slate-700">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
                <FlaskConical className="h-7 w-7 text-slate-400" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                Results will appear here
              </h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                Pick a prompt, select up to four models, and run a test to see
                side-by-side responses.
              </p>
            </div>
          )}

          {testRuns.length > 0 ? (
            <div className="mt-8">
              <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
                Recent test runs
              </h2>
              <div className="space-y-2">
                {testRuns.slice(0, 5).map((run) => (
                  <div
                    key={run.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                        {run.promptTitle}
                      </p>
                      <p className="text-xs text-slate-400">
                        {run.results.length} models · {timeAgo(run.createdAt)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <div className="flex -space-x-1">
                        {run.results.slice(0, 4).map((r) => {
                          const model = getModel(r.modelId);
                          return (
                            <span
                              key={r.modelId}
                              className="h-5 w-5 rounded-full border-2 border-white dark:border-slate-900"
                              style={{ backgroundColor: model?.color ?? "#8b5cf6" }}
                              title={r.modelName}
                            />
                          );
                        })}
                      </div>
                      <button
                        onClick={() => {
                          deleteTestRun(run.id);
                          toast("success", "Test run removed.");
                        }}
                        className="rounded-lg p-1.5 text-slate-400 hover:text-rose-500"
                        aria-label="Delete test run"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function TestPage() {
  return (
    <Suspense fallback={null}>
      <TestInner />
    </Suspense>
  );
}
