"use client";

import { Trash2, RotateCcw, Trash } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { timeAgo, truncate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useState } from "react";
import { useToast } from "@/components/ui/toast";
import { Badge } from "@/components/ui/badge";

export default function TrashPage() {
  const { trash, restorePrompt, purgePrompt, emptyTrash } = useAppStore();
  const toast = useToast();
  const [confirmEmpty, setConfirmEmpty] = useState(false);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Trash</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {trash.length} prompt{trash.length === 1 ? "" : "s"} waiting to be
            restored or deleted forever.
          </p>
        </div>
        {trash.length > 0 ? (
          <Button variant="danger" onClick={() => setConfirmEmpty(true)}>
            <Trash2 className="h-4 w-4" />
            Empty trash
          </Button>
        ) : null}
      </div>

      {trash.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
            <Trash2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            Trash is empty
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Deleted prompts land here so you can always recover them.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {trash.map((prompt) => (
            <div
              key={prompt.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate font-medium text-slate-800 dark:text-slate-200">
                    {prompt.title}
                  </p>
                  <Badge color="slate">{truncate(prompt.content, 40)}</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Deleted {timeAgo(prompt.updatedAt)}
                  {prompt.folderId ? " · in a folder" : ""}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    restorePrompt(prompt.id);
                    toast("success", "Prompt restored to your library.");
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restore
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    purgePrompt(prompt.id);
                    toast("success", "Prompt deleted forever.");
                  }}
                >
                  <Trash className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={confirmEmpty} onClose={() => setConfirmEmpty(false)} title="Empty trash?">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {trash.length} prompt{trash.length === 1 ? "" : "s"} will be permanently
          deleted. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirmEmpty(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              emptyTrash();
              setConfirmEmpty(false);
              toast("success", "Trash emptied.");
            }}
          >
            <Trash2 className="h-4 w-4" />
            Empty trash
          </Button>
        </div>
      </Modal>
    </div>
  );
}
