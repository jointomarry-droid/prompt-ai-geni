"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckSquare,
  Download,
  FileUp,
  Folder,
  FolderPlus,
  FolderOpen,
  LayoutGrid,
  Search,
  Sparkles,
  Star,
  TestTube2,
  Trash2,
} from "lucide-react";
import { useAppStore, categoryLabel } from "@/lib/store";
import { CATEGORY_KEYS } from "@/lib/models";
import type { PromptCategory } from "@/lib/types";
import { plural, downloadFile } from "@/lib/utils";
import { PromptCard } from "@/components/app/prompt-card";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";
import { FOLDER_COLORS } from "@/lib/store";
import {
  importPrompts,
  parseJsonImport,
  parseMarkdownImport,
  parseTextImport,
} from "@/lib/importers";
import { Badge } from "@/components/ui/badge";

type SortMode = "updated" | "created" | "title" | "uses";

function LibraryInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tagParam = searchParams.get("tag") ?? "";

  const {
    prompts,
    folders,
    testRuns,
    addFolder,
    toggleFavorite,
    duplicatePrompt,
    trashPrompt,
    batchUpdatePrompts,
  } = useAppStore();
  const toast = useToast();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [tagFilter, setTagFilter] = useState(tagParam);
  const [folderFilter, setFolderFilter] = useState("all");
  const [sort, setSort] = useState<SortMode>("updated");
  const [folderModal, setFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderColor, setNewFolderColor] = useState(FOLDER_COLORS[0]);
  const [importModal, setImportModal] = useState(false);
  const [importPaste, setImportPaste] = useState("");
  const [importing, setImporting] = useState(false);

  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [moveModal, setMoveModal] = useState(false);
  const [moveFolder, setMoveFolder] = useState("none");

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    prompts.forEach((p) =>
      p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1))
    );
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [prompts]);

  const favoriteCount = prompts.filter((p) => p.isFavorite).length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...prompts];
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (folderFilter !== "all")
      list = list.filter((p) => p.folderId === folderFilter);
    if (tagFilter) list = list.filter((p) => p.tags.includes(tagFilter));
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    list.sort((a, b) => {
      if (sort === "created") return b.createdAt.localeCompare(a.createdAt);
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "uses") return b.useCount - a.useCount;
      return b.updatedAt.localeCompare(a.updatedAt);
    });
    return list;
  }, [prompts, query, category, tagFilter, folderFilter, sort]);

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    addFolder(newFolderName.trim(), newFolderColor);
    setNewFolderName("");
    setFolderModal(false);
    toast("success", "Folder created.");
  };

  const handleDuplicate = (id: string) => {
    duplicatePrompt(id);
    toast("success", "Prompt duplicated.");
  };

  const handleDelete = (id: string) => {
    trashPrompt(id);
    toast("success", "Prompt moved to trash.");
  };

  const handleImport = () => {
    setImporting(true);
    try {
      const trimmed = importPaste.trim();
      if (!trimmed) {
        toast("error", "Paste something to import.");
        return;
      }
      let entries: {
        title: string;
        content: string;
        description?: string;
        category?: PromptCategory;
        tags?: string[];
      }[] = [];
      if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
        entries = parseJsonImport(trimmed);
      } else if (trimmed.includes("## ") && trimmed.includes("```")) {
        entries = parseMarkdownImport(trimmed);
      } else if (trimmed.includes("===")) {
        entries = parseTextImport(trimmed);
      } else {
        toast("error", "Unrecognized format. Use a PromptGenie JSON export, Markdown, or plain text.");
        return;
      }
      const result = importPrompts(entries, (data) => {
        const { addPrompt } = useAppStore.getState();
        addPrompt(data);
      });
      setImportPaste("");
      setImportModal(false);
      toast(
        "success",
        `Imported ${result.imported} prompt${result.imported === 1 ? "" : "s"}${
          result.skipped ? `, skipped ${result.skipped}` : ""
        }.`
      );
    } catch (err) {
      toast("error", err instanceof Error ? err.message : "Import failed.");
    } finally {
      setImporting(false);
    }
  };

  const handleFileImport = async (file: File) => {
    const text = await file.text();
    setImportPaste(text);
    setImportModal(true);
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleExportSelected = () => {
    const chosen = prompts.filter((p) => selected.includes(p.id));
    const markdown = chosen
      .map((p) => `## ${p.title}\n\n${p.content}`)
      .join("\n\n");
    downloadFile(
      `promptgenie-selected-${new Date().toISOString().slice(0, 10)}.md`,
      markdown,
      "text/markdown"
    );
    toast("success", `Exported ${chosen.length} prompts.`);
    setSelected([]);
    setSelectMode(false);
  };

  const handleMoveSelected = () => {
    const target = moveFolder === "none" ? null : moveFolder;
    batchUpdatePrompts(selected, { folderId: target });
    setMoveModal(false);
    setSelected([]);
    setSelectMode(false);
    toast("success", "Moved selected prompts.");
  };

  const handleTrashSelected = () => {
    selected.forEach((id) => trashPrompt(id));
    toast("success", `Moved ${selected.length} prompts to trash.`);
    setSelected([]);
    setSelectMode(false);
  };

  const stats = [
    { icon: <LayoutGrid className="h-4 w-4" />, label: "Prompts", value: prompts.length },
    { icon: <Star className="h-4 w-4" />, label: "Favorites", value: favoriteCount },
    { icon: <TestTube2 className="h-4 w-4" />, label: "Test runs", value: testRuns.length },
    { icon: <Folder className="h-4 w-4" />, label: "Folders", value: folders.length },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Prompt library</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {plural(prompts.length, "prompt")} saved · {plural(folders.length, "folder")}
            {tagFilter ? ` · filtered by tag "${tagFilter}"` : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setImportModal(true)}>
            <FileUp className="h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" onClick={() => setFolderModal(true)}>
            <FolderPlus className="h-4 w-4" />
            New folder
          </Button>
        </div>
      </div>

      {selected.length > 0 ? (
        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-3 dark:border-indigo-500/40 dark:bg-indigo-500/10">
          <CheckSquare className="h-4 w-4 text-indigo-500" />
          <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
            {selected.length} selected
          </span>
          <div className="ml-auto flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" onClick={() => setMoveModal(true)}>
              <FolderOpen className="h-3.5 w-3.5" />
              Move to folder
            </Button>
            <Button size="sm" variant="secondary" onClick={handleExportSelected}>
              <Download className="h-3.5 w-3.5" />
              Export
            </Button>
            <Button size="sm" variant="danger" onClick={handleTrashSelected}>
              <Trash2 className="h-3.5 w-3.5" />
              Trash
            </Button>
            <Button size="sm" variant="ghost" onClick={() => { setSelected([]); setSelectMode(false); }}>
              Clear
            </Button>
          </div>
        </div>
      ) : null}

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex items-center gap-3 p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
              {stat.icon}
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mb-5 flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prompts, tags, or content..."
              className="pl-9"
            />
          </div>
          <Select value={folderFilter} onChange={(e) => setFolderFilter(e.target.value)} className="sm:w-44">
            <option value="all">All folders</option>
            {folders.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
            <option value="none">Unsorted</option>
          </Select>
          <Select value={sort} onChange={(e) => setSort(e.target.value as SortMode)} className="sm:w-44">
            <option value="updated">Recently updated</option>
            <option value="created">Newest first</option>
            <option value="title">Title A-Z</option>
            <option value="uses">Most used</option>
          </Select>
          <Button
            variant={selectMode ? "secondary" : "outline"}
            onClick={() => {
              setSelectMode((s) => !s);
              setSelected([]);
            }}
          >
            <CheckSquare className="h-4 w-4" />
            {selectMode ? "Done" : "Select"}
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              category === "all"
                ? "bg-indigo-600 text-white"
                : "border border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            All
          </button>
          {CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                category === key
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {categoryLabel(key)}
            </button>
          ))}
        </div>
        {allTags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400">Tags:</span>
            <button
              onClick={() => setTagFilter("")}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                tagFilter === ""
                  ? "bg-violet-600 text-white"
                  : "border border-slate-300 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              All
            </button>
            {allTags.slice(0, 12).map(([tag, count]) => (
              <button
                key={tag}
                onClick={() => setTagFilter(tagFilter === tag ? "" : tag)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  tagFilter === tag
                    ? "bg-violet-600 text-white"
                    : "border border-slate-300 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                }`}
              >
                {tag} · {count}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500 dark:bg-indigo-500/15 dark:text-indigo-300">
            <Sparkles className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            No prompts here yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            {query || category !== "all" || folderFilter !== "all" || tagFilter
              ? "Try adjusting your search or filters."
              : "Create your first prompt or start from a proven template."}
          </p>
          <Link href="/app/create" className="mt-6">
            <Button>
              <Sparkles className="h-4 w-4" />
              Create a prompt
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              folderName={folders.find((f) => f.id === prompt.folderId)?.name}
              onFavorite={toggleFavorite}
              onDuplicate={handleDuplicate}
              onDelete={handleDelete}
              selectable={selectMode}
              selected={selected.includes(prompt.id)}
              onSelect={toggleSelect}
            />
          ))}
        </div>
      )}

      <Modal open={folderModal} onClose={() => setFolderModal(false)} title="New folder">
        <div className="space-y-4">
          <Input
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="Folder name"
            autoFocus
          />
          <div>
            <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">Color</p>
            <div className="flex flex-wrap gap-2">
              {FOLDER_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setNewFolderColor(color)}
                  className={`h-8 w-8 rounded-full transition-transform ${
                    newFolderColor === color ? "ring-2 ring-slate-900 ring-offset-2 dark:ring-white" : ""
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Color ${color}`}
                />
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setFolderModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateFolder} disabled={!newFolderName.trim()}>
              Create folder
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={moveModal} onClose={() => setMoveModal(false)} title={`Move ${selected.length} prompts`}>
        <Field label="Destination folder">
          <Select value={moveFolder} onChange={(e) => setMoveFolder(e.target.value)}>
            <option value="none">No folder</option>
            {folders.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </Select>
        </Field>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setMoveModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleMoveSelected}>Move</Button>
        </div>
      </Modal>

      <Modal open={importModal} onClose={() => setImportModal(false)} title="Import prompts" size="lg">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              From a file
            </p>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 py-6 text-center transition-colors hover:border-indigo-400 dark:border-slate-700">
              <FileUp className="h-6 w-6 text-slate-400" />
              <span className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Choose a .json, .md, or .txt file
              </span>
              <input
                type="file"
                accept=".json,.md,.txt,.markdown"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileImport(file);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
          <div className="relative">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-slate-200 dark:border-slate-700" />
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs font-medium text-slate-400 dark:bg-slate-900">
                or paste
              </span>
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Paste PromptGenie JSON, Markdown, or text export
            </p>
            <Textarea
              value={importPaste}
              onChange={(e) => setImportPaste(e.target.value)}
              rows={8}
              placeholder='{"prompts": [{"title": "...", "content": "..."}]}'
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setImportModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleImport} loading={importing}>
              <FileUp className="h-4 w-4" />
              Import
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function LibraryPage() {
  return (
    <Suspense fallback={null}>
      <LibraryInner />
    </Suspense>
  );
}
