"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  MoreHorizontal,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";
import type { Prompt } from "@/lib/types";
import { categoryLabel } from "@/lib/store";
import { getModel } from "@/lib/models";
import { timeAgo, truncate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProviderDot } from "@/components/ui/provider";

export function PromptCard({
  prompt,
  folderName,
  onFavorite,
  onDuplicate,
  onDelete,
  selectable = false,
  selected = false,
  onSelect,
}: {
  prompt: Prompt;
  folderName?: string;
  onFavorite: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (id: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const model = getModel(prompt.modelId);

  return (
    <div
      className={`group relative flex flex-col rounded-xl border bg-white p-5 transition-shadow hover:shadow-md dark:bg-slate-900 ${
        selected
          ? "border-indigo-400 ring-2 ring-indigo-500/30 dark:border-indigo-500"
          : "border-slate-200 hover:shadow-md dark:border-slate-800"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {selectable ? (
            <button
              onClick={() => onSelect?.(prompt.id)}
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                selected
                  ? "border-indigo-500 bg-indigo-500 text-white"
                  : "border-slate-300 dark:border-slate-600"
              }`}
              aria-label={selected ? "Deselect" : "Select"}
            >
              {selected ? <Check className="h-3.5 w-3.5" /> : null}
            </button>
          ) : null}
          <ProviderDot provider={prompt.providerId} />
          <Link
            href={`/app/prompt/${prompt.id}`}
            className="truncate font-semibold text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-300"
          >
            {prompt.title}
          </Link>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onFavorite(prompt.id)}
            className={`rounded-lg p-1.5 transition-colors ${
              prompt.isFavorite
                ? "text-amber-400"
                : "text-slate-300 hover:text-amber-400 dark:text-slate-600"
            }`}
            aria-label={prompt.isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Star className={`h-4 w-4 ${prompt.isFavorite ? "fill-current" : ""}`} />
          </button>
          <div className="relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Prompt actions"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {menuOpen ? (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 z-20 mt-1 w-40 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-800">
                  <Link
                    href={`/app/prompt/${prompt.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Link>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onDuplicate(prompt.id);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <Copy className="h-3.5 w-3.5" /> Duplicate
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onDelete(prompt.id);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>

      <Link href={`/app/prompt/${prompt.id}`} className="mt-2.5 flex-1">
        <p className="line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {truncate(prompt.content, 220)}
        </p>
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <Badge color="indigo">{categoryLabel(prompt.category)}</Badge>
        {folderName ? <Badge color="slate">{folderName}</Badge> : null}
        {model ? (
          <span className="text-xs text-slate-400">{model.name}</span>
        ) : null}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400 dark:border-slate-800">
        <span>{timeAgo(prompt.updatedAt)}</span>
        <span>
          {prompt.versions.length > 1 ? `${prompt.versions.length} versions` : "1 version"}
        </span>
      </div>
    </div>
  );
}
