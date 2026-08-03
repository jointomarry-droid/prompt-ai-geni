"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  FileText,
  LayoutDashboard,
  Search,
  Sparkles,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getModel } from "@/lib/models";

const PAGES = [
  { label: "Library", href: "/app", keywords: "library prompts home" },
  { label: "Create prompt", href: "/app/create", keywords: "create new write" },
  { label: "Optimizer", href: "/app/optimize", keywords: "optimize improve enhance" },
  { label: "Test prompts", href: "/app/test", keywords: "test compare models run" },
  { label: "Templates", href: "/app/templates", keywords: "template library" },
  { label: "Favorites", href: "/app/favorites", keywords: "favorite starred" },
  { label: "Analytics", href: "/app/analytics", keywords: "stats usage charts" },
  { label: "Tags", href: "/app/tags", keywords: "tags organize" },
  { label: "Trash", href: "/app/trash", keywords: "deleted recycle bin restore" },
  { label: "Integrations", href: "/app/integrations", keywords: "api developer webhook" },
  { label: "Settings", href: "/app/settings", keywords: "settings preferences api key" },
];

export function CommandPalette() {
  const router = useRouter();
  const prompts = useAppStore((s) => s.prompts);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onEvent = () => setOpen((o) => !o);
    window.addEventListener("keydown", onKey);
    window.addEventListener("apg:cmd-palette", onEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("apg:cmd-palette", onEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pageResults = PAGES.filter(
      (p) =>
        !q ||
        p.label.toLowerCase().includes(q) ||
        p.keywords.includes(q)
    );
    const promptResults = prompts
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 6);
    return { pages: pageResults, prompts: promptResults };
  }, [query, prompts]);

  const all = useMemo(() => {
    return [
      ...results.pages.map((p) => ({ kind: "page" as const, ...p })),
      ...results.prompts.map((p) => ({
        kind: "prompt" as const,
        label: p.title,
        href: `/app/prompt/${p.id}`,
        keywords: "",
        prompt: p,
      })),
    ];
  }, [results]);

  useEffect(() => {
    setIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setIndex((i) => Math.min(i + 1, all.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = all[index];
        if (item) {
          setOpen(false);
          router.push(item.href);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, all, index, router]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center p-4 pt-[15vh]">
      <div
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-700">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prompts or jump to a page..."
            className="h-14 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
          <kbd className="rounded border border-slate-300 px-1.5 py-0.5 text-[10px] text-slate-400 dark:border-slate-600">
            ESC
          </kbd>
        </div>
        <div className="max-h-[45vh] overflow-y-auto scrollbar-thin py-2">
          {all.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-400">
              No results for "{query}"
            </p>
          ) : (
            <>
              {results.pages.length > 0 ? (
                <div className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Pages
                </div>
              ) : null}
              {results.pages.map((page, i) => (
                <button
                  key={page.href}
                  onClick={() => {
                    setOpen(false);
                    router.push(page.href);
                  }}
                  onMouseEnter={() => setIndex(i)}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm ${
                    index === i
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200"
                      : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="flex-1">{page.label}</span>
                  {index === i ? <ArrowRight className="h-3.5 w-3.5" /> : null}
                </button>
              ))}
              {results.prompts.length > 0 ? (
                <div className="mb-1 mt-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Prompts
                </div>
              ) : null}
              {results.prompts.map((prompt, i) => {
                const pageOffset = results.pages.length;
                const rowIndex = pageOffset + i;
                const model = getModel(prompt.modelId);
                return (
                  <button
                    key={prompt.id}
                    onClick={() => {
                      setOpen(false);
                      router.push(`/app/prompt/${prompt.id}`);
                    }}
                    onMouseEnter={() => setIndex(rowIndex)}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm ${
                      index === rowIndex
                        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200"
                        : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="flex-1 truncate">{prompt.title}</span>
                    {model ? (
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: model.color }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </>
          )}
        </div>
        <div className="flex items-center gap-4 border-t border-slate-200 px-4 py-2.5 text-[10px] text-slate-400 dark:border-slate-700">
          <span className="flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> ↑↓ to navigate
          </span>
          <span>↵ to open</span>
        </div>
      </div>
    </div>
  );
}
