"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Bot,
  Folder,
  Layers,
  Sparkles,
  Tag,
  Wand2,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { AI_MODELS, CATEGORIES } from "@/lib/models";
import { getTemplate } from "@/lib/templates";
import type { PromptCategory } from "@/lib/types";
import { countWords, estimateTokens } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { CATEGORY_KEYS } from "@/lib/models";

function CreatePromptInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const { folders, settings, addPrompt } = useAppStore();

  const templateId = searchParams.get("template");
  const categoryParam = searchParams.get("category") as PromptCategory | null;

  const tpl = templateId ? getTemplate(templateId) : undefined;
  const [title, setTitle] = useState(() => tpl?.name ?? "");
  const [category, setCategory] = useState<PromptCategory>(
    tpl?.category ?? categoryParam ?? "general"
  );
  const [modelId, setModelId] = useState(
    () => tpl?.modelId ?? settings.model ?? "openai/gpt-4o-mini"
  );
  const [content, setContent] = useState(() => tpl?.content ?? "");
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState<string[]>(
    tpl ? ["template"] : []
  );
  const [folderId, setFolderId] = useState<string>("none");
  const [idea, setIdea] = useState("");
  const [generating, setGenerating] = useState(false);
  const [isTemplate, setIsTemplate] = useState(Boolean(templateId));

  const model = AI_MODELS.find((m) => m.id === modelId);

  const handleTagsKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const value = (e.target as HTMLInputElement).value.trim();
      if (value && !tagsInput.includes(value)) {
        setTagsInput((prev) => [...prev, value]);
      }
      (e.target as HTMLInputElement).value = "";
    }
  };

  const generatePrompt = async () => {
    if (!idea.trim()) {
      toast("error", "Describe your prompt idea first.");
      return;
    }
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: idea.trim(),
          category,
          modelName: model?.name ?? modelId,
          tone: "professional",
          apiKey: settings.apiKey || undefined,
          baseUrl: settings.baseUrl,
          model: settings.model,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast("error", data.error || "Generation failed.");
        return;
      }
      setContent(data.output);
      if (!title) setTitle(idea.trim().slice(0, 60));
      toast("success", "Prompt generated. Review and save it.");
    } catch {
      toast("error", "Could not reach the AI provider.");
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = () => {
    if (!title.trim()) {
      toast("error", "Give your prompt a title.");
      return;
    }
    if (!content.trim()) {
      toast("error", "The prompt content cannot be empty.");
      return;
    }
    const prompt = addPrompt({
      title: title.trim(),
      content: content.trim(),
      description: description.trim(),
      category,
      tags: tagsInput,
      folderId: folderId === "none" ? null : folderId,
      modelId,
      providerId: model?.provider ?? "openrouter",
      isTemplate,
      isFavorite: false,
      versions: [],
      versionIndex: 0,
    });
    toast("success", "Prompt saved to your library.");
    router.push(`/app/prompt/${prompt.id}`);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={() => router.push("/app")}
        className="mb-5 flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to library
      </button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {templateId ? "Customize template" : "Create a prompt"}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {templateId
            ? "This template is pre-filled. Tweak it and save."
            : "Start from an idea, a template, or write from scratch."}
        </p>
      </div>

      {!templateId ? (
        <div className="mb-6 rounded-xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-500/30 dark:bg-indigo-500/10">
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
            <Wand2 className="h-4 w-4" />
            Generate from an idea
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. A persuasive pitch for a productivity app"
            />
            <Button onClick={generatePrompt} loading={generating} className="sm:w-auto">
              <Sparkles className="h-4 w-4" />
              Generate
            </Button>
          </div>
          <p className="mt-2 text-xs text-indigo-500/80 dark:text-indigo-300/60">
            Uses your AI provider from Settings. Works best with an API key
            configured.
          </p>
        </div>
      ) : null}

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <Field label="Title" hint={`${countWords(content)} words · ~${estimateTokens(content)} tokens`}>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="My awesome prompt"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category">
            <Select value={category} onChange={(e) => setCategory(e.target.value as PromptCategory)}>
              {CATEGORY_KEYS.map((key) => (
                <option key={key} value={key}>
                  {CATEGORIES[key].label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Target model">
            <Select value={modelId} onChange={(e) => setModelId(e.target.value)}>
              {AI_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.providerName})
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field label="Prompt content">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste or write your prompt here..."
            rows={14}
          />
        </Field>

        <Field label="Description" hint="Optional short summary">
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this prompt for?"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Tags" hint="Press Enter to add">
            <div className="rounded-lg border border-slate-300 bg-white px-3 py-2 focus-within:border-indigo-500 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex flex-wrap gap-1.5">
                {tagsInput.map((tag) => (
                  <Badge key={tag} color="violet">
                    {tag}
                    <button
                      onClick={() => setTagsInput((prev) => prev.filter((t) => t !== tag))}
                      className="ml-1 hover:text-rose-400"
                      aria-label={`Remove tag ${tag}`}
                    >
                      ×
                    </button>
                  </Badge>
                ))}
                <input
                  onKeyDown={handleTagsKeyDown}
                  className="min-w-[100px] flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
                  placeholder={tagsInput.length === 0 ? "Add tags..." : ""}
                />
              </div>
            </div>
          </Field>
          <Field label="Folder">
            <Select value={folderId} onChange={(e) => setFolderId(e.target.value)}>
              <option value="none">No folder</option>
              {folders.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            onClick={() => setIsTemplate((v) => !v)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
              isTemplate
                ? "border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-500/50 dark:bg-indigo-500/15 dark:text-indigo-300"
                : "border-slate-300 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
            }`}
          >
            <Layers className="h-4 w-4" />
            Use as reusable template
          </button>
          <Badge color="slate" className="ml-auto">
            <Tag className="h-3 w-3" />
            {tagsInput.length} tag{tagsInput.length === 1 ? "" : "s"}
          </Badge>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Bot className="h-4 w-4" />
          {model ? `${model.name} · ${model.providerName}` : ""}
          {model?.kind === "image" ? " · image model" : ""}
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => router.push("/app")}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Folder className="h-4 w-4" />
            Save to library
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function CreatePromptPage() {
  return (
    <Suspense fallback={null}>
      <CreatePromptInner />
    </Suspense>
  );
}
