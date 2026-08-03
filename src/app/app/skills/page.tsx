"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Search,
  Filter,
  Copy,
  Check,
  ExternalLink,
  Zap,
  Bot,
  Code,
  Star,
  Network,
  ChevronDown,
  ArrowRight,
  Loader2,
  BookOpen,
  Tag,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { SKILL_SOURCES, type SkillEntry, type SkillSource } from "@/lib/skills-types";

const ICON_MAP: Record<string, React.ReactNode> = {
  Zap: <Zap className="h-5 w-5" />,
  Bot: <Bot className="h-5 w-5" />,
  Code: <Code className="h-5 w-5" />,
  Star: <Star className="h-5 w-5" />,
  Network: <Network className="h-5 w-5" />,
};

const DIFFICULTY_COLORS: Record<string, "emerald" | "amber" | "rose"> = {
  beginner: "emerald",
  intermediate: "amber",
  advanced: "rose",
};

export default function SkillsPage() {
  const toast = useToast();
  const [skills, setSkills] = useState<SkillEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState<SkillSource | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedSkill, setSelectedSkill] = useState<SkillEntry | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await fetch("/api/skills");
      const data = await res.json();
      setSkills(data.skills ?? []);
    } catch {
      toast("error", "Failed to load skills from database.");
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    const set = new Set(skills.map((s) => s.category));
    return ["all", ...Array.from(set).sort()];
  }, [skills]);

  const filtered = useMemo(() => {
    return skills.filter((s) => {
      if (sourceFilter !== "all" && s.source !== sourceFilter) return false;
      if (categoryFilter !== "all" && s.category !== categoryFilter) return false;
      if (search) {
        const lower = search.toLowerCase();
        return (
          s.title.toLowerCase().includes(lower) ||
          s.description.toLowerCase().includes(lower) ||
          s.tags.some((t) => t.toLowerCase().includes(lower))
        );
      }
      return true;
    });
  }, [skills, search, sourceFilter, categoryFilter]);

  const handleCopy = async (skill: SkillEntry) => {
    await navigator.clipboard.writeText(skill.content);
    setCopiedId(String(skill._id ?? skill.title));
    setTimeout(() => setCopiedId(null), 1800);
    toast("success", "Prompt copied to clipboard.");
  };

  const sourceInfo = (source: SkillSource) =>
    SKILL_SOURCES.find((s) => s.id === source);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Skills & Agents Library
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Curated AI skills and agent patterns from top sources
          </p>
        </div>
        <Badge color="indigo">
          <BookOpen className="h-3.5 w-3.5" />
          {skills.length} skills
        </Badge>
      </div>

      {/* Source cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {SKILL_SOURCES.map((src) => {
          const count = skills.filter((s) => s.source === src.id).length;
          return (
            <button
              key={src.id}
              onClick={() =>
                setSourceFilter(sourceFilter === src.id ? "all" : src.id)
              }
              className={`rounded-xl border p-4 text-left transition-all ${
                sourceFilter === src.id
                  ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: src.color }}
              >
                {ICON_MAP[src.icon]}
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                {src.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {count} skill{count === 1 ? "" : "s"}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search skills, tags, categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full sm:w-48"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "all" ? "All categories" : cat}
            </option>
          ))}
        </Select>
      </div>

      {/* Skills grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          <p className="mt-3 text-sm text-slate-500">Loading skills...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-16 dark:border-slate-700">
          <BookOpen className="h-10 w-10 text-slate-300 dark:text-slate-600" />
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            {search || sourceFilter !== "all" || categoryFilter !== "all"
              ? "No skills match your filters"
              : "No skills found in database"}
          </p>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            Run the seed script to populate the skills library
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill) => {
            const src = sourceInfo(skill.source);
            return (
              <div
                key={String(skill._id ?? skill.title)}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex h-7 w-7 items-center justify-center rounded-md text-white"
                        style={{ backgroundColor: src?.color ?? "#8b5cf6" }}
                      >
                        {ICON_MAP[src?.icon ?? "Zap"]}
                      </div>
                      <Badge color="slate">{skill.category}</Badge>
                    </div>
                    <Badge color={DIFFICULTY_COLORS[skill.difficulty] ?? "slate"}>
                      {skill.difficulty}
                    </Badge>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                    {skill.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                    {skill.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {skill.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-1.5 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      >
                        <Tag className="h-2.5 w-2.5" />
                        {tag}
                      </span>
                    ))}
                    {skill.tags.length > 3 && (
                      <span className="text-xs text-slate-400">
                        +{skill.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3 dark:border-slate-800">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleCopy(skill)}
                  >
                    {copiedId === String(skill._id ?? skill.title) ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    Copy
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSelectedSkill(skill)}
                  >
                    View full
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Skill detail modal */}
      <Modal
        open={!!selectedSkill}
        onClose={() => setSelectedSkill(null)}
        title={selectedSkill?.title ?? ""}
        size="xl"
      >
        {selectedSkill && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge color="slate">{selectedSkill.category}</Badge>
              <Badge color={DIFFICULTY_COLORS[selectedSkill.difficulty] ?? "slate"}>
                {selectedSkill.difficulty}
              </Badge>
              <Badge color="violet">{sourceInfo(selectedSkill.source)?.name}</Badge>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {selectedSkill.description}
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950/50">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Prompt Template
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleCopy(selectedSkill)}
                >
                  {copiedId === String(selectedSkill._id ?? selectedSkill.title) ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  Copy
                </Button>
              </div>
              <pre className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedSkill.content}
              </pre>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedSkill.tags.map((tag) => (
                <Badge key={tag} color="violet">
                  {tag}
                </Badge>
              ))}
            </div>
            {selectedSkill.author && (
              <p className="text-xs text-slate-400 dark:text-slate-500">
                By {selectedSkill.author}
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
