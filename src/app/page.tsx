import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  FileJson,
  FlaskConical,
  Folder,
  Layers,
  Palette,
  Play,
  Shield,
  Sparkles,
  Tag,
  TestTube2,
  Wand2,
  Zap,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { LinkButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AI_MODELS, CATEGORIES, PROVIDERS } from "@/lib/models";
import { TEMPLATES } from "@/lib/templates";
import { CATEGORY_KEYS } from "@/lib/models";

const FEATURES = [
  {
    icon: <Wand2 className="h-5 w-5" />,
    title: "Intelligent Prompt Optimizer",
    description:
      "Automatically enhance clarity, context, tone, formatting, and instructions to get dramatically better AI responses.",
  },
  {
    icon: <FlaskConical className="h-5 w-5" />,
    title: "Multi-model Testing",
    description:
      "Run the same prompt against ChatGPT, Claude, Gemini, Grok and more to find the model that performs best.",
  },
  {
    icon: <Folder className="h-5 w-5" />,
    title: "Organized Library",
    description:
      "Save, organize, and search your prompt library with folders, tags, favorites, and full-text search.",
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Version Control",
    description:
      "Keep every iteration. Compare prompt versions side by side and roll back to what worked best.",
  },
  {
    icon: <FileJson className="h-5 w-5" />,
    title: "One-click Export",
    description:
      "Export prompts as Markdown, JSON, or plain text for sharing, docs, and pipelines.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Secure by Design",
    description:
      "Your API keys stay in your own settings. Prompts are stored locally and nothing is ever shared.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Describe what you want",
    description:
      "Start from a one-line idea, a template, or an existing prompt in your library.",
  },
  {
    num: "02",
    title: "Optimize automatically",
    description:
      "Let the optimizer add role, context, structure, and constraints - or enhance by AI.",
  },
  {
    num: "03",
    title: "Test across models",
    description:
      "Compare real responses from multiple leading models to pick the winner.",
  },
  {
    num: "04",
    title: "Save, organize, reuse",
    description:
      "Store prompts in folders with tags, track versions, and export anywhere.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "PromptGenie cut the time I spend on prompt engineering in half. The optimizer alone is worth it.",
    name: "Sarah Chen",
    role: "Content Strategist",
  },
  {
    quote:
      "Comparing Claude, GPT and Gemini side by side before shipping changed how our whole team works.",
    name: "Marcus Webb",
    role: "Staff Engineer",
  },
  {
    quote:
      "The template library is the best I've seen. I turned three hours of prompt fiddling into five minutes.",
    name: "Priya Patel",
    role: "Marketing Lead",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 0%, rgba(99,102,241,0.15) 0%, rgba(217,70,239,0.08) 45%, transparent 100%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge color="indigo" className="mb-6 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5" />
              The complete prompt engineering platform
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
              Create prompts that unlock{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                better AI results
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              PromptGenie transforms simple ideas into detailed, structured,
              effective prompts for ChatGPT, Claude, Gemini, Grok, Midjourney
              and every leading AI - then helps you test, compare, and manage
              them all.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LinkButton href="/signup" size="lg">
                Start creating free
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/app/create" variant="outline" size="lg">
                <Play className="h-4 w-4" />
                Try the generator
              </LinkButton>
            </div>
            <p className="mt-5 text-xs text-slate-400 dark:text-slate-500">
              No credit card required. Your prompts stay private in your browser.
            </p>
          </div>

          {/* Model strip */}
          <div className="mt-16 rounded-2xl border border-slate-200 bg-white/60 p-6 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {AI_MODELS.filter((m) => m.kind === "chat").slice(0, 10).map((model) => (
                <div key={model.id} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: model.color }}
                  />
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {model.name}
                  </span>
                </div>
              ))}
              <span className="text-sm font-medium text-slate-400">
                + Midjourney, DALL-E, FLUX
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything you need to engineer great prompts
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A complete workflow: create, optimize, test, organize, and export.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-300">
                {f.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Optimizer showcase */}
      <section id="optimizer" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge color="violet" className="mb-4">
              <Wand2 className="h-3.5 w-3.5" />
              Prompt Optimizer
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              From rough idea to production prompt in seconds
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Feed the optimizer a messy thought and get back a structured
              prompt with role, objective, context, tone, instructions, output
              format, and constraints - boosted by a quality score you can watch improve.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Rule-based enhancement works instantly, even offline",
                "AI-assisted optimization for advanced structure",
                "Target specific models: GPT-4o, Claude 3.7, Gemini, Grok",
                "Quality score before vs. after, every time",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <LinkButton href="/app/optimize" variant="secondary" className="mt-8">
              Try the optimizer
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Before
                  </span>
                  <Badge color="rose">42 / 100</Badge>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  write a blog about why cats are better than dogs
                </p>
              </div>
              <div className="flex justify-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg">
                  <Wand2 className="h-5 w-5" />
                </div>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-500/30 dark:bg-indigo-500/10">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
                    After
                  </span>
                  <Badge color="emerald">94 / 100</Badge>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  <span className="font-semibold">Objective:</span> Write a
                  persuasive, SEO-friendly blog article arguing why cats make
                  better pets than dogs...
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  <span className="font-semibold">Context:</span> Written for
                  pet-loving readers aged 20-45...
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  <span className="font-semibold">Format:</span> Use headings,
                  short paragraphs, and a friendly tone...
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            How PromptGenie works
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Four steps between idea and a winning prompt.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.num} className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <span className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-4xl font-extrabold text-transparent">
                {step.num}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Built for every kind of task
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              From marketing to machine learning, there is a workflow for it.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORY_KEYS.map((key) => (
              <Link
                key={key}
                href={`/app/create?category=${key}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/50"
              >
                <Palette className="h-5 w-5 text-indigo-500" />
                <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">
                  {CATEGORIES[key].label}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {CATEGORIES[key].description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Models */}
      <section id="models" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Works with every leading model
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Optimize for and test against the models your team actually uses.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AI_MODELS.map((model) => (
            <div
              key={model.id}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <span
                className="mt-1.5 h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: model.color }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {model.name}
                  </p>
                  <Badge color="slate">{model.providerName}</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {model.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Providers:{" "}
          {Object.values(PROVIDERS)
            .map((p) => p.name)
            .join(", ")}
        </p>
      </section>

      {/* Templates preview */}
      <section className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Start from proven templates
              </h2>
              <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
                Battle-tested starting points, ready in one click.
              </p>
            </div>
            <LinkButton href="/app/templates" variant="secondary">
              Browse all templates
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.slice(0, 6).map((tpl) => (
              <Link
                key={tpl.id}
                href={`/app/create?template=${tpl.id}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <Bot className="h-5 w-5 text-indigo-500" />
                  <Badge color="slate">{CATEGORIES[tpl.category].label}</Badge>
                </div>
                <h3 className="mt-3 font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white">
                  {tpl.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                  {tpl.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tpl.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="flex items-center gap-1 text-xs text-slate-400">
                      <Tag className="h-3 w-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Loved by prompt engineers everywhere
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 0 0 .95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 0 0-.36 1.12l1.07 3.29c.3.92-.76 1.69-1.54 1.12l-2.8-2.03a1 1 0 0 0-1.18 0l-2.8 2.03c-.78.57-1.84-.2-1.54-1.12l1.07-3.29a1 1 0 0 0-.36-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 0 0 .95-.69l1.07-3.3z" />
                  </svg>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold text-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-16 text-center shadow-xl sm:px-16">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Stop wrestling with prompts. Start shipping great AI work.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
              Join thousands of creators and teams using PromptGenie to get
              better answers from every model.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LinkButton
                href="/signup"
                size="lg"
                className="bg-white text-indigo-700 hover:bg-indigo-50"
              >
                Create your free account
              </LinkButton>
              <LinkButton href="/pricing" size="lg" variant="ghost" className="text-white hover:bg-white/10">
                View pricing
              </LinkButton>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-indigo-100">
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4" /> Instant
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="h-4 w-4" /> Private
              </span>
              <span className="flex items-center gap-1.5">
                <TestTube2 className="h-4 w-4" /> Free to start
              </span>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
