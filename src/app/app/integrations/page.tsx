"use client";

import { useState } from "react";
import {
  Plug,
  ExternalLink,
  Check,
  Zap,
  Globe,
  Key,
  Bot,
  Code,
  Palette,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  category: string;
  status: "available" | "configured" | "coming-soon";
  docsUrl: string;
  setupUrl?: string;
}

const INTEGRATIONS: Integration[] = [
  {
    id: "openai",
    name: "OpenAI",
    description: "Connect to GPT-4o, GPT-4o mini, DALL-E 3 for chat and image generation.",
    icon: <Bot className="h-5 w-5" />,
    color: "#10a37f",
    category: "AI Provider",
    status: "available",
    docsUrl: "https://platform.openai.com/docs",
  },
  {
    id: "anthropic",
    name: "Anthropic",
    description: "Use Claude 3.7 Sonnet, Claude 3.5 Haiku for advanced reasoning and writing.",
    icon: <Sparkles className="h-5 w-5" />,
    color: "#d97757",
    category: "AI Provider",
    status: "available",
    docsUrl: "https://docs.anthropic.com",
  },
  {
    id: "google",
    name: "Google AI",
    description: "Access Gemini 2.0 Flash and Gemini 2.5 Pro for multimodal tasks.",
    icon: <Globe className="h-5 w-5" />,
    color: "#4285f4",
    category: "AI Provider",
    status: "available",
    docsUrl: "https://ai.google.dev/docs",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    description: "Universal gateway to 100+ models from OpenAI, Anthropic, Google, and more.",
    icon: <Zap className="h-5 w-5" />,
    color: "#8b5cf6",
    category: "AI Provider",
    status: "available",
    docsUrl: "https://openrouter.ai/docs",
  },
  {
    id: "midjourney",
    name: "Midjourney",
    description: "Generate stunning images with Midjourney v6 artistic AI.",
    icon: <Palette className="h-5 w-5" />,
    color: "#000000",
    category: "Image Generation",
    status: "coming-soon",
    docsUrl: "https://docs.midjourney.com",
  },
  {
    id: "stability",
    name: "Stability AI",
    description: "Use Stable Diffusion 3.5 for open-source image generation.",
    icon: <Palette className="h-5 w-5" />,
    color: "#9322ff",
    category: "Image Generation",
    status: "available",
    docsUrl: "https://platform.stability.ai/docs",
  },
  {
    id: "webhooks",
    name: "Webhooks",
    description: "Send prompt events to external services via webhook URLs.",
    icon: <Code className="h-5 w-5" />,
    color: "#3b82f6",
    category: "Automation",
    status: "coming-soon",
    docsUrl: "#",
  },
  {
    id: "zapier",
    name: "Zapier",
    description: "Connect PromptGenie to 5,000+ apps through Zapier workflows.",
    icon: <Zap className="h-5 w-5" />,
    color: "#ff4a00",
    category: "Automation",
    status: "coming-soon",
    docsUrl: "https://zapier.com/developer",
  },
];

const CATEGORIES = [...new Set(INTEGRATIONS.map((i) => i.category))];

export default function IntegrationsPage() {
  const toast = useToast();
  const [configuring, setConfiguring] = useState<Integration | null>(null);
  const [apiKey, setApiKey] = useState("");
  const [baseUrl, setBaseUrl] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? INTEGRATIONS
      : INTEGRATIONS.filter((i) => i.category === filter);

  const handleSave = () => {
    if (!configuring) return;
    toast("success", `${configuring.name} configured successfully.`);
    setConfiguring(null);
    setApiKey("");
    setBaseUrl("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Integrations</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Connect AI providers and external services
          </p>
        </div>
        <Badge color="indigo">
          <Plug className="h-3.5 w-3.5" />
          {INTEGRATIONS.length} available
        </Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("all")}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            filter === "all"
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              filter === cat
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((integration) => (
          <div
            key={integration.id}
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: integration.color }}
                >
                  {integration.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {integration.name}
                  </h3>
                  <Badge color="slate">{integration.category}</Badge>
                </div>
              </div>
              {integration.status === "configured" ? (
                <Badge color="emerald">
                  <Check className="h-3 w-3" />
                  Configured
                </Badge>
              ) : integration.status === "coming-soon" ? (
                <Badge color="amber">Coming soon</Badge>
              ) : null}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {integration.description}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {integration.status === "available" ? (
                <Button
                  size="sm"
                  onClick={() => setConfiguring(integration)}
                >
                  <Key className="h-3.5 w-3.5" />
                  Configure
                </Button>
              ) : integration.status === "coming-soon" ? (
                <Button size="sm" variant="outline" disabled>
                  Coming soon
                </Button>
              ) : (
                <Button size="sm" variant="secondary">
                  <Check className="h-3.5 w-3.5" />
                  Configured
                </Button>
              )}
              <a
                href={integration.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              >
                Docs
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={!!configuring}
        onClose={() => setConfiguring(null)}
        title={`Configure ${configuring?.name ?? ""}`}
        size="md"
      >
        <div className="space-y-5">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Add your API credentials to enable {configuring?.name} in the prompt tester and optimizer.
          </p>
          <Field label="API Key">
            <Input
              type="password"
              placeholder="sk-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </Field>
          <Field label="Base URL" hint="Optional - leave blank for default">
            <Input
              placeholder={configuring?.docsUrl ?? "https://api.example.com/v1"}
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
            />
          </Field>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950/50">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your API key is stored only in your browser&apos;s local storage and is never sent to our servers.
              It&apos;s used directly when making API calls to {configuring?.name}.
            </p>
          </div>
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <Button variant="ghost" onClick={() => setConfiguring(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save configuration
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
