"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Play,
  RefreshCw,
  Sparkles,
  Zap,
} from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import { AI_MODELS } from "@/lib/models";
import { useToast } from "@/components/ui/toast";

interface RunResult {
  output: string;
  tokens: number;
  latencyMs: number;
  model: string;
}

export function PromptRunnerModal({
  open,
  onClose,
  initialPrompt,
  initialModel,
  onUsed,
}: {
  open: boolean;
  onClose: () => void;
  initialPrompt: string;
  initialModel?: string;
  onUsed?: () => void;
}) {
  const toast = useToast();
  const { settings } = useAppStore();
  const [prompt, setPrompt] = useState(initialPrompt);
  const [model, setModel] = useState(initialModel ?? settings.model);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleRun = async () => {
    if (!prompt.trim()) {
      toast("error", "The prompt is empty.");
      return;
    }
    setRunning(true);
    setError("");
    try {
      const res = await fetch("/api/ai/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt.trim(),
          model,
          apiKey: settings.apiKey || undefined,
          baseUrl: settings.baseUrl,
          temperature: settings.temperature,
          maxTokens: settings.maxTokens,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Run failed.");
        return;
      }
      setResult({
        output: data.output,
        tokens: data.tokens,
        latencyMs: data.latencyMs,
        model: data.model ?? model,
      });
      onUsed?.();
      toast("success", "Prompt executed.");
    } catch {
      setError("Could not reach the AI provider.");
    } finally {
      setRunning(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const targetModel = AI_MODELS.find((m) => m.id === model);

  return (
    <Modal open={open} onClose={onClose} title="Run prompt" size="xl">
      <div className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Prompt to execute
            </span>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="h-8 rounded-lg border border-slate-300 bg-white px-2 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {AI_MODELS.filter((m) => m.kind === "chat").map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={6}
            placeholder="Paste a prompt to execute against the model..."
          />
        </div>

        <div className="flex items-center justify-between">
          <Badge color={settings.apiKey ? "emerald" : "amber"}>
            <Zap className="h-3 w-3" />
            {settings.apiKey ? "API key ready" : "Add API key in Settings"}
          </Badge>
          <Button onClick={handleRun} loading={running}>
            {running ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {result ? "Run again" : "Run prompt"}
          </Button>
        </div>

        {error ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
            {error}
          </div>
        ) : null}

        {result ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 dark:border-slate-700">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                <span className="font-medium">{targetModel?.name ?? model}</span>
                <span>·</span>
                <span>{result.latencyMs}ms</span>
                <span>·</span>
                <span>{result.tokens} tokens</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            <div className="max-h-80 overflow-y-auto scrollbar-thin px-4 py-3">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {result.output}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
