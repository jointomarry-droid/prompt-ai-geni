"use client";

import { useMemo, useState } from "react";
import {
  Tags,
  Search,
  Plus,
  Trash2,
  X,
  Hash,
  Folder,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

export default function TagsPage() {
  const { prompts, folders, updatePrompt, batchUpdatePrompts } = useAppStore();
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [renameTag, setRenameTag] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [deleteTag, setDeleteTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tagMap = new Map<string, number>();
    prompts.forEach((p) => {
      p.tags.forEach((tag) => {
        tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
      });
    });
    return Array.from(tagMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag, count]) => ({ tag, count }));
  }, [prompts]);

  const filteredTags = useMemo(() => {
    if (!search) return allTags;
    const lower = search.toLowerCase();
    return allTags.filter((t) => t.tag.toLowerCase().includes(lower));
  }, [allTags, search]);

  const taggedPrompts = useMemo(() => {
    if (!selectedTag) return [];
    return prompts.filter((p) => p.tags.includes(selectedTag));
  }, [prompts, selectedTag]);

  const handleRename = () => {
    if (!renameTag || !renameValue.trim()) return;
    if (renameValue.trim() === renameTag) {
      setRenameTag(null);
      return;
    }
    prompts.forEach((p) => {
      if (p.tags.includes(renameTag)) {
        const newTags = p.tags.map((t) =>
          t === renameTag ? renameValue.trim() : t
        );
        updatePrompt(p.id, { tags: newTags });
      }
    });
    toast("success", `Tag renamed to "${renameValue.trim()}".`);
    setRenameTag(null);
    setRenameValue("");
    if (selectedTag === renameTag) setSelectedTag(renameValue.trim());
  };

  const handleDelete = () => {
    if (!deleteTag) return;
    let count = 0;
    prompts.forEach((p) => {
      if (p.tags.includes(deleteTag)) {
        const newTags = p.tags.filter((t) => t !== deleteTag);
        updatePrompt(p.id, { tags: newTags });
        count++;
      }
    });
    toast("success", `Removed tag from ${count} prompt${count === 1 ? "" : "s"}.`);
    setDeleteTag(null);
    if (selectedTag === deleteTag) setSelectedTag(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Tags</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage all tags across your prompt library
          </p>
        </div>
        <Badge color="indigo">
          <Tags className="h-3.5 w-3.5" />
          {allTags.length} tag{allTags.length === 1 ? "" : "s"}
        </Badge>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          placeholder="Search tags..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTags.map(({ tag, count }) => (
          <div
            key={tag}
            className={`flex items-center justify-between rounded-xl border p-4 transition-all cursor-pointer ${
              selectedTag === tag
                ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10"
                : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900"
            }`}
            onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                <Hash className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {tag}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {count} prompt{count === 1 ? "" : "s"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setRenameTag(tag);
                  setRenameValue(tag);
                }}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                aria-label={`Rename tag ${tag}`}
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteTag(tag);
                }}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                aria-label={`Delete tag ${tag}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTags.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-16 dark:border-slate-700">
          <Tags className="h-10 w-10 text-slate-300 dark:text-slate-600" />
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            {search ? "No tags match your search" : "No tags yet"}
          </p>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            Tags are added when you create or edit prompts
          </p>
        </div>
      )}

      {selectedTag && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Prompts tagged &quot;{selectedTag}&quot;
            </h2>
            <Button variant="ghost" size="sm" onClick={() => setSelectedTag(null)}>
              <X className="h-4 w-4" />
              Clear
            </Button>
          </div>
          {taggedPrompts.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No prompts with this tag.
            </p>
          ) : (
            <div className="space-y-2">
              {taggedPrompts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <Folder className="h-4 w-4 shrink-0 text-slate-400" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                      {p.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {p.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <Modal
        open={!!renameTag}
        onClose={() => setRenameTag(null)}
        title="Rename tag"
        size="sm"
      >
        <div className="space-y-4">
          <Input
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRename();
            }}
            placeholder="Tag name"
          />
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setRenameTag(null)}>
              Cancel
            </Button>
            <Button onClick={handleRename}>Rename</Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={!!deleteTag}
        onClose={() => setDeleteTag(null)}
        title="Delete tag"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Remove tag &quot;{deleteTag}&quot; from all prompts? This won&apos;t delete the prompts themselves.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeleteTag(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete tag
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function Pencil({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
    </svg>
  );
}
