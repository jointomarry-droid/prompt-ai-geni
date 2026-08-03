"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CloudDownload,
  FileJson,
  FileText,
  KeyRound,
  Save,
  Shield,
  Trash2,
  User,
  Zap,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { AI_MODELS } from "@/lib/models";
import { useAuthedUser } from "@/lib/use-auth";
import type { ProviderId } from "@/lib/types";
import { downloadFile, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";

function buildMarkdown(
  prompts: ReturnType<typeof useAppStore.getState>["prompts"],
  folders: ReturnType<typeof useAppStore.getState>["folders"]
): string {
  const folderName = (id: string | null) =>
    folders.find((f) => f.id === id)?.name ?? null;
  const lines: string[] = ["# PromptGenie Export"];
  lines.push(`Exported: ${new Date().toLocaleString()}`);
  lines.push("");
  prompts.forEach((p) => {
    lines.push(`## ${p.title}`);
    lines.push("");
    if (p.description) lines.push(`> ${p.description}`);
    lines.push("");
    lines.push(`- Category: ${p.category}`);
    lines.push(`- Model: ${p.modelId}`);
    lines.push(`- Tags: ${p.tags.join(", ") || "-"}`);
    lines.push(`- Folder: ${folderName(p.folderId) ?? "-"}`);
    lines.push(`- Created: ${formatDate(p.createdAt)}`);
    lines.push("");
    lines.push("```text");
    lines.push(p.content);
    lines.push("```");
    lines.push("");
  });
  return lines.join("\n");
}

function buildText(
  prompts: ReturnType<typeof useAppStore.getState>["prompts"]
): string {
  return prompts
    .map((p) => `=== ${p.title} ===\n\n${p.content}`)
    .join("\n\n\n");
}

function SettingsInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const user = useAuthedUser();
  const { settings, updateSettings, prompts, folders, testRuns } = useAppStore();

  const [saved, setSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  useEffect(() => {
    if (searchParams.get("plan") === "upgraded") {
      toast("success", "Plan updated. Thanks for upgrading!");
    }
  }, [searchParams, toast]);

  const saveSettings = () => {
    updateSettings({ ...settings });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
    toast("success", "Settings saved.");
  };

  const handleExport = (format: "markdown" | "json" | "text") => {
    const timestamp = new Date().toISOString().slice(0, 10);
    if (format === "markdown") {
      downloadFile(`promptgenie-${timestamp}.md`, buildMarkdown(prompts, folders), "text/markdown");
    } else if (format === "json") {
      downloadFile(
        `promptgenie-${timestamp}.json`,
        JSON.stringify(
          { prompts, folders, testRuns, exportedAt: new Date().toISOString() },
          null,
          2
        ),
        "application/json"
      );
    } else {
      downloadFile(`promptgenie-${timestamp}.txt`, buildText(prompts), "text/plain");
    }
    toast("success", `${format} export downloaded (${prompts.length} prompts).`);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your profile, AI provider, and data.
        </p>
      </div>

      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <User className="h-4 w-4 text-indigo-500" />
            Profile
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Name">
              <Input value={user?.name ?? ""} readOnly />
            </Field>
            <Field label="Email">
              <Input value={user?.email ?? ""} readOnly />
            </Field>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Current plan:{" "}
                {user?.plan === "free" ? "Free" : user?.plan === "pro" ? "Pro" : "Team"}
              </p>
              <p className="text-xs text-slate-400">
                {user?.plan === "free"
                  ? "Upgrade for unlimited testing and AI optimization."
                  : "Enjoy your enhanced limits."}
              </p>
            </div>
            <Button size="sm" variant="secondary" onClick={() => router.push("/pricing")}>
              {user?.plan === "free" ? "Upgrade" : "Manage plan"}
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <KeyRound className="h-4 w-4 text-indigo-500" />
            AI provider
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Used for AI optimization and prompt testing. Your key is stored only
            on this device.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Provider">
              <Select
                value={settings.provider}
                onChange={(e) => updateSettings({ provider: e.target.value as ProviderId })}
              >
                <option value="openrouter">OpenRouter (all models)</option>
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="google">Google AI</option>
                <option value="deepseek">DeepSeek</option>
              </Select>
            </Field>
            <Field label="Default model">
              <Select
                value={settings.model}
                onChange={(e) => updateSettings({ model: e.target.value })}
              >
                {AI_MODELS.filter((m) => m.kind === "chat").map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.providerName})
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <div className="mt-4">
            <Field label="API base URL" hint="OpenAI-compatible endpoint">
              <Input
                value={settings.baseUrl}
                onChange={(e) => updateSettings({ baseUrl: e.target.value })}
                placeholder="https://openrouter.ai/api/v1"
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label="API key" hint="Optional - kept in your browser only">
              <Input
                type="password"
                value={settings.apiKey}
                onChange={(e) => updateSettings({ apiKey: e.target.value })}
                placeholder="sk-..."
              />
            </Field>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Temperature" hint={`${settings.temperature}`}>
              <input
                type="range"
                min={0}
                max={1}
                step={0.1}
                value={settings.temperature}
                onChange={(e) => updateSettings({ temperature: Number(e.target.value) })}
                className="w-full accent-indigo-600"
              />
            </Field>
            <Field label="Max tokens" hint="Output limit">
              <Select
                value={settings.maxTokens}
                onChange={(e) => updateSettings({ maxTokens: Number(e.target.value) })}
              >
                {[512, 1024, 2048, 4096, 8192].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-3 dark:border-slate-800">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Auto-save prompts</p>
              <p className="text-xs text-slate-400">Save edits to your library automatically</p>
            </div>
            <Toggle
              checked={settings.autoSave}
              onChange={(v) => updateSettings({ autoSave: v })}
              label="Auto-save"
            />
          </div>
          <div className="mt-5 flex items-center justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <Badge color={settings.apiKey ? "emerald" : "amber"}>
              <Zap className="h-3 w-3" />
              {settings.apiKey ? "API key configured" : "No API key - rule mode only"}
            </Badge>
            <Button onClick={saveSettings}>
              {saved ? "Saved" : "Save settings"}
              <Save className="h-4 w-4" />
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <CloudDownload className="h-4 w-4 text-indigo-500" />
            Export data
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Download all {prompts.length} prompt{prompts.length === 1 ? "" : "s"} in
            your preferred format.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => handleExport("markdown")}>
              <FileText className="h-4 w-4" />
              Markdown
            </Button>
            <Button variant="outline" onClick={() => handleExport("json")}>
              <FileJson className="h-4 w-4" />
              JSON
            </Button>
            <Button variant="outline" onClick={() => handleExport("text")}>
              <FileText className="h-4 w-4" />
              Plain text
            </Button>
          </div>
        </Card>

        <Card className="border-rose-200 p-6 dark:border-rose-500/30">
          <h2 className="flex items-center gap-2 font-semibold text-rose-600 dark:text-rose-400">
            <Trash2 className="h-4 w-4" />
            Danger zone
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Permanently remove all prompts, folders, and test runs from this device.
          </p>
          <Button
            variant="danger"
            className="mt-4"
            onClick={() => setConfirmClear(true)}
            disabled={prompts.length === 0 && testRuns.length === 0}
          >
            <AlertTriangle className="h-4 w-4" />
            Clear all data
          </Button>
        </Card>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
        <Shield className="h-3.5 w-3.5" />
        PromptGenie stores everything locally in your browser. Nothing leaves
        this device except calls you make to your own AI provider.
      </div>

      <Modal open={confirmClear} onClose={() => setConfirmClear(false)} title="Clear all data?">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This will permanently delete {prompts.length} prompts and {testRuns.length} test
          runs. Export anything you need first.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirmClear(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              useAppStore.setState({ prompts: [], folders: [], testRuns: [] });
              setConfirmClear(false);
              toast("success", "All data cleared.");
            }}
          >
            Clear everything
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={null}>
      <SettingsInner />
    </Suspense>
  );
}
