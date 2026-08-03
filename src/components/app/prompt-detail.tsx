"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileJson,
  FileText,
  FlaskConical,
  GitBranch,
  Pencil,
  Play,
  Save,
  Share2,
  Star,
  Trash2,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { AI_MODELS, CATEGORIES } from "@/lib/models";
import type { PromptCategory } from "@/lib/types";
import { countWords, downloadFile, estimateTokens, formatDate, plural, timeAgo, truncate } from "@/lib/utils";
import { diffLines } from "@/lib/diff";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { PromptRunnerModal } from "@/components/app/prompt-runner";
import { CATEGORY_KEYS } from "@/lib/models";

export default function PromptDetail({ id }: { id: string }) {
  const router = useRouter();
  const toast = useToast();
  const {
    prompts,
    folders,
    updatePrompt,
    trashPrompt,
    duplicatePrompt,
    toggleFavorite,
    addVersion,
    setVersionIndex,
    incrementUse,
  } = useAppStore();

  const prompt = prompts.find((p) => p.id === id);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<PromptCategory>("general");
  const [modelId, setModelId] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [folderId, setFolderId] = useState("none");
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [versionModal, setVersionModal] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [newVersionLabel, setNewVersionLabel] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [runOpen, setRunOpen] = useState(false);
  const [exportMenu, setExportMenu] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const [diffA, setDiffA] = useState<string>("current");
  const [diffB, setDiffB] = useState<string>("");

  const current = useMemo(() => {
    if (!prompt) return null;
    if (prompt.versions.length === 0) return prompt;
    const version = prompt.versions[prompt.versionIndex];
    if (!version) return prompt;
    return { ...prompt, content: version.content, versionLabel: version.label };
  }, [prompt]);

  if (!prompt) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Prompt not found</h1>
        <Link href="/app" className="mt-4 text-sm text-indigo-600 hover:text-indigo-500">
          Back to library
        </Link>
      </div>
    );
  }

  const model = AI_MODELS.find((m) => m.id === modelId || m.id === prompt.modelId);
  const folder = folders.find((f) => f.id === prompt.folderId);

  const startEdit = () => {
    setTitle(prompt.title);
    setContent(prompt.content);
    setDescription(prompt.description);
    setCategory(prompt.category);
    setModelId(prompt.modelId);
    setTags(prompt.tags);
    setFolderId(prompt.folderId ?? "none");
    setEditing(true);
  };

  const handleSaveEdit = () => {
    if (!title.trim() || !content.trim()) {
      toast("error", "Title and content are required.");
      return;
    }
    const changed =
      title.trim() !== prompt.title ||
      content.trim() !== prompt.content ||
      description.trim() !== prompt.description ||
      category !== prompt.category ||
      modelId !== prompt.modelId ||
      folderId !== (prompt.folderId ?? "none") ||
      JSON.stringify(tags) !== JSON.stringify(prompt.tags);

    if (changed) {
      addVersion(
        prompt.id,
        `v${prompt.versions.length + 1}`,
        content.trim()
      );
    }
    updatePrompt(prompt.id, {
      title: title.trim(),
      content: content.trim(),
      description: description.trim(),
      category,
      modelId,
      providerId: model?.provider ?? prompt.providerId,
      folderId: folderId === "none" ? null : folderId,
      tags,
      versionIndex: changed ? prompt.versions.length : prompt.versionIndex,
    });
    setEditing(false);
    toast("success", changed ? "Saved. Previous version kept in history." : "Saved.");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current?.content ?? prompt.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
      incrementUse(prompt.id);
    } catch {
      toast("error", "Could not copy to clipboard.");
    }
  };

  const handleAddVersion = () => {
    if (!newVersionLabel.trim()) {
      toast("error", "Name this version.");
      return;
    }
    addVersion(prompt.id, newVersionLabel.trim(), prompt.content);
    setVersionModal(false);
    setNewVersionLabel("");
    toast("success", "Version snapshot created.");
  };

  const handleDelete = () => {
    trashPrompt(prompt.id);
    toast("success", "Prompt moved to trash.");
    router.push("/app");
  };

  const handleExport = (format: "markdown" | "json" | "text") => {
    const stamp = new Date().toISOString().slice(0, 10);
    const safeTitle = prompt.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    if (format === "markdown") {
      downloadFile(`${safeTitle}-${stamp}.md`, `# ${prompt.title}\n\n${prompt.content}`, "text/markdown");
    } else if (format === "json") {
      downloadFile(
        `${safeTitle}-${stamp}.json`,
        JSON.stringify(
          { title: prompt.title, content: prompt.content, category: prompt.category, tags: prompt.tags, modelId: prompt.modelId },
          null,
          2
        ),
        "application/json"
      );
    } else {
      downloadFile(`${safeTitle}-${stamp}.txt`, prompt.content, "text/plain");
    }
    toast("success", "Prompt exported.");
    setExportMenu(false);
  };

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 1800);
    toast("success", "Share link copied.");
  };

  const diff = (() => {
    if (diffA === "" || diffB === "" || diffA === diffB) return null;
    const aContent =
      diffA === "current"
        ? prompt.content
        : prompt.versions.find((v) => v.id === diffA)?.content;
    const bContent =
      diffB === "current"
        ? prompt.content
        : prompt.versions.find((v) => v.id === diffB)?.content;
    if (aContent === undefined || bContent === undefined) return null;
    return { a: aContent, b: bContent, lines: diffLines(aContent, bContent) };
  })();

  const versionOptions = [
    { id: "current", label: "Current" },
    ...prompt.versions.map((v) => ({ id: v.id, label: v.label })),
  ];

  const currentContent = current?.content ?? prompt.content;
  const versionLabel =
    current && "versionLabel" in current ? current.versionLabel : "current";

  return (
    <div className="mx-auto max-w-4xl">
      <button
        onClick={() => router.push("/app")}
        className="mb-5 flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to library
      </button>

      {editing ? (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Edit prompt</h1>
            <Badge color="indigo">Editing</Badge>
          </div>
          <Field label="Title">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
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
            <Textarea value={content} onChange={(e) => setContent(e.target.value)} rows={14} />
          </Field>
          <Field label="Description">
            <Input value={description} onChange={(e) => setDescription(e.target.value)} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Tags" hint="Comma separated">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && tagInput.trim()) {
                    e.preventDefault();
                    setTags((prev) =>
                      prev.includes(tagInput.trim())
                        ? prev
                        : [...prev, tagInput.trim()]
                    );
                    setTagInput("");
                  }
                }}
                placeholder="Add a tag and press Enter"
              />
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
          {tags.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge key={tag} color="violet">
                  {tag}
                  <button
                    onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                    className="ml-1 hover:text-rose-400"
                    aria-label={`Remove tag ${tag}`}
                  >
                    ×
                  </button>
                </Badge>
              ))}
            </div>
          ) : null}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <Button variant="ghost" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>
              <Save className="h-4 w-4" />
              Save changes
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{prompt.title}</h1>
                <button
                  onClick={() => toggleFavorite(prompt.id)}
                  className={`rounded-lg p-1.5 transition-colors ${
                    prompt.isFavorite ? "text-amber-400" : "text-slate-300 hover:text-amber-400 dark:text-slate-600"
                  }`}
                  aria-label="Toggle favorite"
                >
                  <Star className={`h-5 w-5 ${prompt.isFavorite ? "fill-current" : ""}`} />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge color="indigo">{CATEGORIES[prompt.category].label}</Badge>
                {folder ? <Badge color="slate">{folder.name}</Badge> : null}
                {prompt.isTemplate ? <Badge color="emerald">Template</Badge> : null}
                <span className="text-xs text-slate-400">
                  {model ? `${model.name} · ${model.providerName}` : ""}
                </span>
              </div>
              {prompt.description ? (
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{prompt.description}</p>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button size="sm" onClick={() => setRunOpen(true)}>
                <Play className="h-4 w-4" />
                Run
              </Button>
              <Button variant="secondary" size="sm" onClick={() => router.push(`/app/test?prompt=${prompt.id}`)}>
                <FlaskConical className="h-4 w-4" />
                Test
              </Button>
              <Button variant="outline" size="sm" onClick={startEdit}>
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
              <Button variant="outline" size="sm" onClick={() => { duplicatePrompt(prompt.id); toast("success", "Duplicated."); }}>
                Duplicate
              </Button>
              <div className="relative">
                <Button variant="outline" size="sm" onClick={() => setExportMenu((o) => !o)}>
                  <Download className="h-4 w-4" />
                  Export
                </Button>
                {exportMenu ? (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setExportMenu(false)} />
                    <div className="absolute right-0 z-20 mt-1 w-40 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-800">
                      <button onClick={() => handleExport("markdown")} className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700">
                        <FileText className="h-3.5 w-3.5" /> Markdown
                      </button>
                      <button onClick={() => handleExport("json")} className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700">
                        <FileJson className="h-3.5 w-3.5" /> JSON
                      </button>
                      <button onClick={() => handleExport("text")} className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700">
                        <FileText className="h-3.5 w-3.5" /> Plain text
                      </button>
                    </div>
                  </>
                ) : null}
              </div>
              <Button variant="outline" size="sm" onClick={handleShare}>
                {shareCopied ? <Check className="h-4 w-4 text-emerald-500" /> : <Share2 className="h-4 w-4" />}
                {shareCopied ? "Link copied" : "Share"}
              </Button>
              <Button variant="danger" size="sm" onClick={() => setConfirmDelete(true)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {prompt.versions.length > 0 ? `Version ${versionLabel}` : "Current version"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {prompt.versions.length > 0 ? (
                  <Button variant="ghost" size="sm" onClick={() => setCompareOpen(true)}>
                    Compare versions
                  </Button>
                ) : null}
                <Button variant="outline" size="sm" onClick={() => setVersionModal(true)}>
                  <GitBranch className="h-3.5 w-3.5" />
                  Snapshot
                </Button>
              </div>
            </div>
            <div className="px-5 py-4">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {currentContent}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 px-5 py-3 text-xs text-slate-400 dark:border-slate-800">
              <span>{countWords(currentContent)} words</span>
              <span>·</span>
              <span>~{estimateTokens(currentContent)} tokens</span>
              <span>·</span>
              <span>Updated {timeAgo(prompt.updatedAt)}</span>
              <span>·</span>
              <span>Used {plural(prompt.useCount, "time")}</span>
              {prompt.versions.length > 0 ? (
                <>
                  <span>·</span>
                  <span>{plural(prompt.versions.length, "version")} in history</span>
                </>
              ) : null}
            </div>
          </div>

          {prompt.tags.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {prompt.tags.map((tag) => (
                <Badge key={tag} color="violet">
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}
        </>
      )}

      <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)} title="Delete prompt?">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          &ldquo;{truncate(prompt.title, 60)}&rdquo; will be moved to the trash.
          You can restore it later from the Trash page.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            <Trash2 className="h-4 w-4" />
            Move to trash
          </Button>
        </div>
      </Modal>

      <Modal open={versionModal} onClose={() => setVersionModal(false)} title="Snapshot this version">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Save the current content as a named version so you can compare and
          roll back later.
        </p>
        <div className="mt-4">
          <Field label="Version name">
            <Input
              value={newVersionLabel}
              onChange={(e) => setNewVersionLabel(e.target.value)}
              placeholder="e.g. v2 - more concise"
              autoFocus
            />
          </Field>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setVersionModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleAddVersion} disabled={!newVersionLabel.trim()}>
            Create snapshot
          </Button>
        </div>
      </Modal>

      <Modal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Version history"
        size="lg"
      >
        <div className="space-y-3">
          <button
            onClick={() => {
              setVersionIndex(prompt.id, 0);
              toast("success", "Showing current version.");
            }}
            className={`flex w-full items-start justify-between rounded-xl border p-4 text-left transition-colors ${
              prompt.versionIndex === 0
                ? "border-indigo-300 bg-indigo-50 dark:border-indigo-500/50 dark:bg-indigo-500/10"
                : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
            }`}
          >
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Current</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {formatDate(prompt.updatedAt)}
              </p>
            </div>
            <p className="max-w-[60%] text-right text-xs text-slate-500 dark:text-slate-400">
              {truncate(prompt.content, 140)}
            </p>
          </button>
          {[...prompt.versions]
            .reverse()
            .map((version) => (
              <button
                key={version.id}
                onClick={() => {
                  setVersionIndex(prompt.id, prompt.versions.indexOf(version));
                  toast("success", `Now viewing "${version.label}".`);
                }}
                className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${
                  prompt.versions[prompt.versionIndex]?.id === version.id
                    ? "border-indigo-300 bg-indigo-50 dark:border-indigo-500/50 dark:bg-indigo-500/10"
                    : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                }`}
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{version.label}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {formatDate(version.createdAt)}
                  </p>
                </div>
                <p className="max-w-[60%] text-right text-xs text-slate-500 dark:text-slate-400">
                  {truncate(version.content, 140)}
                </p>
              </button>
            ))}
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">
          <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
            Compare versions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Version A">
              <Select value={diffA} onChange={(e) => setDiffA(e.target.value)}>
                {versionOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Version B">
              <Select value={diffB} onChange={(e) => setDiffB(e.target.value)}>
                {versionOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          {diff ? (
            <div className="mt-4 max-h-80 overflow-y-auto scrollbar-thin rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="flex gap-2 border-b border-slate-200 px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:border-slate-700">
                <span className="flex-1 truncate">
                  {versionOptions.find((o) => o.id === diffA)?.label}
                </span>
                <span className="flex-1 truncate text-right">
                  {versionOptions.find((o) => o.id === diffB)?.label}
                </span>
              </div>
              <div className="font-mono text-xs">
                {diff.lines.map((line, i) => {
                  const gutter =
                    line.type === "add"
                      ? "+"
                      : line.type === "remove"
                        ? "−"
                        : " ";
                  const textClass =
                    line.type === "add"
                      ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200"
                      : line.type === "remove"
                        ? "bg-rose-50 text-rose-700 line-through dark:bg-rose-500/10 dark:text-rose-300"
                        : "text-slate-500 dark:text-slate-400";
                  return (
                    <div key={i} className={`flex gap-2 whitespace-pre-wrap px-4 py-0.5 ${textClass}`}>
                      <span className="w-4 shrink-0 select-none text-slate-400">{gutter}</span>
                      <span className="min-w-0">{line.text || " "}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="mt-4 text-xs text-slate-400">
              Pick two versions to see a line-by-line diff.
            </p>
          )}
        </div>
      </Modal>

      <PromptRunnerModal
        open={runOpen}
        onClose={() => setRunOpen(false)}
        initialPrompt={current?.content ?? prompt.content}
        initialModel={prompt.modelId}
        onUsed={() => incrementUse(prompt.id)}
      />
    </div>
  );
}
