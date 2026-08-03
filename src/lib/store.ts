"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Folder,
  Prompt,
  PromptCategory,
  Settings,
  TestRun,
} from "./types";
import { uid } from "./utils";

export const DEFAULT_SETTINGS: Settings = {
  provider: "openrouter",
  baseUrl: "https://openrouter.ai/api/v1",
  model: "openai/gpt-4o-mini",
  apiKey: "",
  temperature: 0.7,
  maxTokens: 2048,
  autoSave: true,
};

interface AppState {
  prompts: Prompt[];
  folders: Folder[];
  testRuns: TestRun[];
  trash: Prompt[];
  settings: Settings;
  onboarded: boolean;
  hydrated: boolean;

  addPrompt: (
    data: Omit<Prompt, "id" | "createdAt" | "updatedAt" | "useCount">
  ) => Prompt;
  updatePrompt: (id: string, patch: Partial<Prompt>) => void;
  deletePrompt: (id: string) => void;
  duplicatePrompt: (id: string) => Prompt | undefined;
  toggleFavorite: (id: string) => void;
  incrementUse: (id: string) => void;
  addVersion: (id: string, label: string, content: string) => void;
  setVersionIndex: (id: string, index: number) => void;
  batchUpdatePrompts: (ids: string[], patch: Partial<Prompt>) => void;

  trashPrompt: (id: string) => void;
  restorePrompt: (id: string) => void;
  purgePrompt: (id: string) => void;
  emptyTrash: () => void;

  addFolder: (name: string, color: string) => Folder;
  updateFolder: (id: string, patch: Partial<Folder>) => void;
  deleteFolder: (id: string) => void;

  addTestRun: (run: Omit<TestRun, "id" | "createdAt">) => TestRun;
  deleteTestRun: (id: string) => void;
  clearTestRuns: () => void;

  updateSettings: (patch: Partial<Settings>) => void;
  setOnboarded: () => void;
  setHydrated: () => void;
}

export const FOLDER_COLORS = [
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#3b82f6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
];

function buildPrompt(
  data: Omit<Prompt, "id" | "createdAt" | "updatedAt" | "useCount">
): Prompt {
  const now = new Date().toISOString();
  return {
    ...data,
    id: uid("pr"),
    createdAt: now,
    updatedAt: now,
    useCount: 0,
  };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      prompts: [],
      folders: [],
      testRuns: [],
      trash: [],
      settings: DEFAULT_SETTINGS,
      onboarded: false,
      hydrated: false,

      addPrompt: (data) => {
        const prompt = buildPrompt(data);
        set((state) => ({ prompts: [prompt, ...state.prompts] }));
        return prompt;
      },

      updatePrompt: (id, patch) =>
        set((state) => ({
          prompts: state.prompts.map((p) =>
            p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p
          ),
        })),

      deletePrompt: (id) =>
        set((state) => ({
          prompts: state.prompts.filter((p) => p.id !== id),
          testRuns: state.testRuns.filter((t) => t.promptId !== id),
        })),

      trashPrompt: (id) =>
        set((state) => {
          const prompt = state.prompts.find((p) => p.id === id);
          if (!prompt) return state;
          return {
            prompts: state.prompts.filter((p) => p.id !== id),
            trash: [{ ...prompt }, ...state.trash],
          };
        }),

      restorePrompt: (id) =>
        set((state) => {
          const prompt = state.trash.find((p) => p.id === id);
          if (!prompt) return state;
          return {
            prompts: [prompt, ...state.prompts],
            trash: state.trash.filter((p) => p.id !== id),
          };
        }),

      purgePrompt: (id) =>
        set((state) => ({
          trash: state.trash.filter((p) => p.id !== id),
        })),

      emptyTrash: () => set({ trash: [] }),

      duplicatePrompt: (id) => {
        const existing = get().prompts.find((p) => p.id === id);
        if (!existing) return undefined;
        const copy = buildPrompt({
          ...existing,
          title: `${existing.title} (copy)`,
        });
        set((state) => ({ prompts: [copy, ...state.prompts] }));
        return copy;
      },

      toggleFavorite: (id) =>
        set((state) => ({
          prompts: state.prompts.map((p) =>
            p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
          ),
        })),

      incrementUse: (id) =>
        set((state) => ({
          prompts: state.prompts.map((p) =>
            p.id === id ? { ...p, useCount: p.useCount + 1 } : p
          ),
        })),

      addVersion: (id, label, content) =>
        set((state) => ({
          prompts: state.prompts.map((p) => {
            if (p.id !== id) return p;
            const version = {
              id: uid("v"),
              label,
              content,
              createdAt: new Date().toISOString(),
            };
            return {
              ...p,
              versions: [...p.versions, version],
              versionIndex: p.versions.length,
            };
          }),
        })),

      setVersionIndex: (id, index) =>
        set((state) => ({
          prompts: state.prompts.map((p) =>
            p.id === id ? { ...p, versionIndex: index } : p
          ),
        })),

      batchUpdatePrompts: (ids, patch) =>
        set((state) => ({
          prompts: state.prompts.map((p) =>
            ids.includes(p.id)
              ? { ...p, ...patch, updatedAt: new Date().toISOString() }
              : p
          ),
        })),

      addFolder: (name, color) => {
        const folder: Folder = {
          id: uid("f"),
          name,
          color,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ folders: [...state.folders, folder] }));
        return folder;
      },

      updateFolder: (id, patch) =>
        set((state) => ({
          folders: state.folders.map((f) =>
            f.id === id ? { ...f, ...patch } : f
          ),
        })),

      deleteFolder: (id) =>
        set((state) => ({
          folders: state.folders.filter((f) => f.id !== id),
          prompts: state.prompts.map((p) =>
            p.folderId === id ? { ...p, folderId: null } : p
          ),
        })),

      addTestRun: (run) => {
        const testRun: TestRun = {
          ...run,
          id: uid("tr"),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ testRuns: [testRun, ...state.testRuns] }));
        return testRun;
      },

      deleteTestRun: (id) =>
        set((state) => ({
          testRuns: state.testRuns.filter((t) => t.id !== id),
        })),

      clearTestRuns: () => set({ testRuns: [] }),

      updateSettings: (patch) =>
        set((state) => ({ settings: { ...state.settings, ...patch } })),

      setOnboarded: () => set({ onboarded: true }),

      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "apg:store",
      version: 1,
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
      partialize: (state) => ({
        prompts: state.prompts,
        folders: state.folders,
        testRuns: state.testRuns,
        trash: state.trash,
        settings: state.settings,
        onboarded: state.onboarded,
      }),
    }
  )
);

export function categoryLabel(category: PromptCategory): string {
  const labels: Record<PromptCategory, string> = {
    writing: "Content Writing",
    seo: "SEO",
    programming: "Programming",
    marketing: "Marketing",
    image: "Image Generation",
    video: "Video Creation",
    education: "Education",
    business: "Business Planning",
    support: "Customer Support",
    software: "Software Development",
    general: "General",
  };
  return labels[category];
}
