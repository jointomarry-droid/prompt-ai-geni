"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { PromptCard } from "@/components/app/prompt-card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function FavoritesPage() {
  const { prompts, folders, toggleFavorite, duplicatePrompt, deletePrompt } = useAppStore();
  const toast = useToast();
  const favorites = prompts.filter((p) => p.isFavorite);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Favorites</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Your most trusted prompts, one click away.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 dark:bg-amber-500/15 dark:text-amber-300">
            <Star className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            No favorites yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            Tap the star on any prompt to pin it here for quick access.
          </p>
          <Link href="/app" className="mt-6">
            <Button variant="secondary">Browse library</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              folderName={folders.find((f) => f.id === prompt.folderId)?.name}
              onFavorite={toggleFavorite}
              onDuplicate={(id) => {
                duplicatePrompt(id);
                toast("success", "Prompt duplicated.");
              }}
              onDelete={(id) => {
                deletePrompt(id);
                toast("success", "Prompt deleted.");
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
