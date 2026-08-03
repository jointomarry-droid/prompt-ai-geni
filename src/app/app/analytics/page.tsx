"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Activity, BarChart3, Flame, TestTube2, Trophy } from "lucide-react";
import { useAppStore, categoryLabel } from "@/lib/store";
import { getModel } from "@/lib/models";
import { CATEGORY_KEYS } from "@/lib/models";
import { Card } from "@/components/ui/card";
import { timeAgo } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function AnalyticsPage() {
  const { prompts, testRuns, folders } = useAppStore();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    CATEGORY_KEYS.forEach((key) => (counts[key] = 0));
    prompts.forEach((p) => (counts[p.category] = (counts[p.category] ?? 0) + 1));
    return counts;
  }, [prompts]);

  const maxCategory = Math.max(1, ...Object.values(categoryCounts));

  const modelUses = useMemo(() => {
    const counts = new Map<string, number>();
    prompts.forEach((p) => {
      counts.set(p.modelId, (counts.get(p.modelId) ?? 0) + 1);
    });
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [prompts]);

  const maxModel = Math.max(1, ...modelUses.map(([, count]) => count));

  const topPrompts = useMemo(
    () => [...prompts].sort((a, b) => b.useCount - a.useCount).slice(0, 5),
    [prompts]
  );

  const recentActivity = useMemo(() => {
    const items = [
      ...prompts.map((p) => ({
        kind: "prompt" as const,
        id: p.id,
        label: p.title,
        at: p.updatedAt,
      })),
      ...testRuns.map((t) => ({
        kind: "test" as const,
        id: t.id,
        label: t.promptTitle,
        at: t.createdAt,
      })),
    ].sort((a, b) => b.at.localeCompare(a.at));
    return items.slice(0, 8);
  }, [prompts, testRuns]);

  const totalUses = prompts.reduce((sum, p) => sum + p.useCount, 0);

  const stats = [
    {
      icon: <BarChart3 className="h-4 w-4" />,
      label: "Total prompts",
      value: prompts.length,
    },
    {
      icon: <Flame className="h-4 w-4" />,
      label: "Prompt uses",
      value: totalUses,
    },
    {
      icon: <TestTube2 className="h-4 w-4" />,
      label: "Test runs",
      value: testRuns.length,
    },
    {
      icon: <Activity className="h-4 w-4" />,
      label: "Folders",
      value: folders.length,
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Insights into your prompt library and testing activity.
        </p>
      </div>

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

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Prompts by category</h2>
          <div className="mt-5 space-y-3">
            {CATEGORY_KEYS.filter((key) => categoryCounts[key] > 0).map((key) => (
              <div key={key}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {categoryLabel(key)}
                  </span>
                  <span className="text-slate-400">{categoryCounts[key]}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500"
                    style={{ width: `${(categoryCounts[key] / maxCategory) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            {Object.values(categoryCounts).every((c) => c === 0) ? (
              <p className="text-sm text-slate-400">No prompts yet.</p>
            ) : null}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Model usage</h2>
          <div className="mt-5 space-y-3">
            {modelUses.map(([modelId, count]) => {
              const model = getModel(modelId);
              return (
                <div key={modelId}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-medium text-slate-600 dark:text-slate-300">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: model?.color ?? "#8b5cf6" }}
                      />
                      {model?.name ?? modelId}
                    </span>
                    <span className="text-slate-400">{count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${(count / maxModel) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
            {modelUses.length === 0 ? (
              <p className="text-sm text-slate-400">No prompts yet.</p>
            ) : null}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <Trophy className="h-4 w-4 text-amber-500" />
            Most used prompts
          </h2>
          {topPrompts.length === 0 ? (
            <p className="text-sm text-slate-400">No activity yet.</p>
          ) : (
            <div className="space-y-2">
              {topPrompts.map((p, i) => (
                <Link
                  key={p.id}
                  href={`/app/prompt/${p.id}`}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 px-3 py-2.5 transition-colors hover:border-slate-200 dark:border-slate-800 dark:hover:border-slate-700"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-700 dark:text-slate-300">
                    {p.title}
                  </span>
                  <span className="text-xs text-slate-400">{p.useCount} uses</span>
                </Link>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Recent activity</h2>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-slate-400">Nothing yet. Create a prompt to get started.</p>
          ) : (
            <div className="space-y-2">
              {recentActivity.map((item) => (
                <div
                  key={`${item.kind}-${item.id}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-2.5 dark:border-slate-800"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {item.kind === "prompt" ? (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                    ) : (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-fuchsia-500" />
                    )}
                    <span className="truncate text-sm text-slate-700 dark:text-slate-300">
                      {item.kind === "prompt" ? "Saved" : "Tested"}{" "}
                      <span className="font-medium">{item.label}</span>
                    </span>
                  </div>
                  <span className="shrink-0 text-xs text-slate-400">{timeAgo(item.at)}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="mt-6 flex justify-center">
        <Link href="/app/create">
          <Button variant="secondary">
            Create a prompt to grow these numbers
          </Button>
        </Link>
      </div>
    </div>
  );
}
