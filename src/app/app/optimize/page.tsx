"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Save,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { CATEGORIES, CATEGORY_KEYS, AI_MODELS } from "@/lib/models";
import { ruleBasedOptimize, promptQualityScore } from "@/lib/optimizer";
import type { OptimizeOptions, PromptCategory } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Textarea, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { downloadFile } from "@/lib/utils";

const DEFAULT_OPTIONS: OptimizeOptions = {
  mode: "rules",
  enhanceClarity: true,
  enhanceContext: true,
  enhanceTone: true,
  enhanceFormat: true,
  enhanceInstructions: true,
  tone: "professional",
  targetModel: "openai/gpt-4o",
  maxTokens: 2048,
};

export default function OptimizePage() {
  const router = useRouter();
  const toast = useToast();
  const { settings, addPrompt, incrementUse } = useAppStore();

  const [input, setInput] = useState("");
  const [category, setCategory] = useState<PromptCategory>("general");
  const [options, setOptions] = useState<OptimizeOptions>(DEFAULT_OPTIONS);
  const [output, setOutput] = useState("");
  const [notes, setNotes] = useState<string[]>([]);
  const [scoreBefore, setScoreBefore] = useState(0);
  const [scoreAfter, setScoreAfter] = useState(0);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedTitle, setSavedTitle] = useState("");

  const set = (patch: Partial<OptimizeOptions>) =>
    setOptions((prev) => ({ ...prev, ...patch }));

  const toggleEnhance = (key: keyof Pick<
    OptimizeOptions,
    "enhanceClarity" | "enhanceContext" | "enhanceTone" | "enhanceFormat" | "enhanceInstructions"
  >) => set({ [key]: !options[key] });

  const runOptimize = async () => {
    if (!input.trim()) {
      toast("error", "Paste a prompt to optimize first.");
      return;
    }

    if (options.mode === "rules") {
      const result = ruleBasedOptimize(input, category, options, options.tone);
      setOutput(result.output);
      setNotes(result.notes);
      setScoreBefore(result.scoreBefore);
      setScoreAfter(result.scoreAfter);
      toast("success", "Optimized with the local engine.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/ai/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input,
          category,
          options,
          tone: options.tone,
          targetModel: options.targetModel,
          apiKey: settings.apiKey || undefined,
          baseUrl: settings.baseUrl,
          model: settings.model,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast("error", data.error || "Optimization failed.");
        return;
      }
      setOutput(data.output);
      setScoreBefore(promptQualityScore(input));
      setScoreAfter(promptQualityScore(data.output));
      setNotes([
        "AI-assisted rewrite applied.",
        "Added structure, clarity, and targeted instructions.",
      ]);
      toast("success", "AI optimization complete.");
    } catch {
      toast("error", "Could not reach the AI provider.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
    incrementUse("optimizer");
  };

  const handleSave = () => {
    if (!output.trim()) return;
    const title = savedTitle.trim() || "Optimized prompt";
    const prompt = addPrompt({
      title,
      content: output.trim(),
      description: `Optimized from a ${options.mode === "ai" ? "AI-assisted" : "rule-based"} pass. Original score ${scoreBefore}/100 → ${scoreAfter}/100.`,
      category,
      tags: ["optimized"],
      folderId: null,
      modelId: options.targetModel,
      providerId: "openrouter",
      isTemplate: false,
      isFavorite: false,
      versions: [],
      versionIndex: 0,
    });
    toast("success", "Optimized prompt saved to library.");
    router.push(`/app/prompt/${prompt.id}`);
  };

  const enhanceOptions: {
    key: keyof OptimizeOptions;
    label: string;
    description: string;
  }[] = [
    {
      key: "enhanceClarity",
      label: "Clarity",
      description: "Sharpen the objective and remove ambiguity",
    },
    {
      key: "enhanceContext",
      label: "Context",
      description: "Add audience, background, and perspective",
    },
    {
      key: "enhanceTone",
      label: "Tone",
      description: "Set an explicit tone and voice",
    },
    {
      key: "enhanceFormat",
      label: "Formatting",
      description: "Define a structured output format",
    },
    {
      key: "enhanceInstructions",
      label: "Instructions",
      description: "Add explicit step-by-step directions",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <Wand2 className="h-6 w-6 text-indigo-500" />
          Prompt Optimizer
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Turn rough drafts into structured, high-performing prompts - instantly
          with rules, or by AI when you configure an API key.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900 dark:text-white">Your prompt</h2>
              {input.trim() ? (
                <Badge color={scoreBefore >= 60 ? "emerald" : "rose"}>
                  {promptQualityScore(input)} / 100
                </Badge>
              ) : null}
            </div>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your rough prompt here... e.g. write a blog about why cats are better than dogs"
              rows={10}
            />
            <div className="mt-4">
              <Field label="Category">
                <Select value={category} onChange={(e) => setCategory(e.target.value as PromptCategory)}>
                  {CATEGORY_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {CATEGORIES[key].label}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-semibold text-slate-900 dark:text-white">Enhancements</h2>
            <div className="mt-4 space-y-3">
              {enhanceOptions.map((opt) => (
                <div key={opt.key} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {opt.label}
                    </p>
                    <p className="text-xs text-slate-400">{opt.description}</p>
                  </div>
                  <Toggle
                    checked={Boolean(options[opt.key])}
                    onChange={() => toggleEnhance(opt.key as never)}
                    label={opt.label}
                  />
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-4 border-t border-slate-100 pt-4 dark:border-slate-800 sm:grid-cols-2">
              <Field label="Tone">
                <Select value={options.tone} onChange={(e) => set({ tone: e.target.value })}>
                  {["professional", "friendly", "casual", "authoritative", "playful", "empathetic", "formal", "concise"].map(
                    (tone) => (
                      <option key={tone} value={tone}>
                        {tone}
                      </option>
                    )
                  )}
                </Select>
              </Field>
              <Field label="Target model">
                <Select value={options.targetModel} onChange={(e) => set({ targetModel: e.target.value })}>
                  {AI_MODELS.filter((m) => m.kind === "chat").map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-semibold text-slate-900 dark:text-white">Optimization mode</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => set({ mode: "rules" })}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  options.mode === "rules"
                    ? "border-indigo-400 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-500/10"
                    : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Rules</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Instant, offline, always works. Adds structure and best practices.
                </p>
              </button>
              <button
                onClick={() => set({ mode: "ai" })}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  options.mode === "ai"
                    ? "border-indigo-400 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-500/10"
                    : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-violet-500" />
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">AI</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  LLM rewrite. Requires an API key in Settings.
                </p>
              </button>
            </div>
            <Button className="mt-5 w-full" onClick={runOptimize} loading={loading}>
              <Wand2 className="h-4 w-4" />
              Optimize prompt
            </Button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
              <h2 className="font-semibold text-slate-900 dark:text-white">Optimized result</h2>
              {output ? (
                <div className="flex items-center gap-2">
                  <Badge color="slate">{scoreBefore} →</Badge>
                  <Badge color={scoreAfter >= 80 ? "emerald" : "amber"}>{scoreAfter} / 100</Badge>
                </div>
              ) : null}
            </div>
            <div className="p-5">
              {output ? (
                <>
                  <div className="mb-4 space-y-2">
                    {notes.map((note) => (
                      <p key={note} className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        {note}
                      </p>
                    ))}
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {output}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                      {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                      {copied ? "Copied" : "Copy"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadFile("optimized-prompt.md", output, "text/markdown")}
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                    <Button size="sm" className="ml-auto" onClick={handleSave}>
                      <Save className="h-4 w-4" />
                      Save to library
                    </Button>
                  </div>
                  <input
                    value={savedTitle}
                    onChange={(e) => setSavedTitle(e.target.value)}
                    placeholder="Title for saved prompt (optional)"
                    className="mt-3 h-9 w-full rounded-lg border border-slate-200 px-3 text-sm dark:border-slate-700 dark:bg-slate-900"
                  />
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
                    <ArrowRight className="h-6 w-6 text-slate-400" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                    Your optimized prompt will appear here
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Paste a prompt on the left and hit Optimize.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
