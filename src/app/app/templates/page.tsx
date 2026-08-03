"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Search, Tag } from "lucide-react";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/models";
import { TEMPLATES } from "@/lib/templates";
import { categoryLabel } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function TemplatesPage() {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((tpl) => {
      if (category !== "all" && tpl.category !== category) return false;
      if (q) {
        return (
          tpl.name.toLowerCase().includes(q) ||
          tpl.description.toLowerCase().includes(q) ||
          tpl.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [category, query]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Template library</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Proven starting points for every task. Open one and make it yours.
        </p>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search templates..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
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

      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">No templates found</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try a different search or category.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((tpl) => (
            <div
              key={tpl.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <Bot className="h-4.5 w-4.5" />
                </div>
                <Badge color="indigo">{CATEGORIES[tpl.category].label}</Badge>
              </div>
              <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">{tpl.name}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {tpl.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tpl.tags.map((tag) => (
                  <span key={tag} className="flex items-center gap-1 text-xs text-slate-400">
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                <Link href={`/app/create?template=${tpl.id}`}>
                  <Button size="sm" className="w-full">
                    Use template
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
