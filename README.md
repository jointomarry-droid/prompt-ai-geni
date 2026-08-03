# PromptGenie - AI Prompt Generator & Optimizer

A modern SaaS web application built with **Next.js 16** that lets you create,
optimize, organize, test, and manage high-quality AI prompts for every leading
AI model.

## Features

- **Prompt generation** - turn a one-line idea into a detailed, structured prompt
  with the AI assistant, or start from battle-tested templates.
- **Prompt Optimizer** - instantly boost prompt quality with the offline rule
  engine (role, context, tone, instructions, format, constraints, quality
  score), or request an AI-assisted rewrite.
- **Multi-model testing** - run one prompt against GPT-4o, Claude, Gemini, Grok,
  DeepSeek and more, compare real responses side by side, and pick a winner.
- **Library & organization** - folders, tags, favorites, full-text search,
  categories, and sorting.
- **Version control** - snapshot prompt versions, compare them, and roll back.
- **Export** - download your library as Markdown, JSON, or plain text.
- **Analytics** - category breakdown, model usage, most-used prompts, activity.
- **Accounts & plans** - client-side auth with free / pro / team tiers.
- **Responsive UI** - desktop, tablet, and mobile optimized.

## Supported models & providers

Chat: OpenAI (GPT-4o, GPT-4o mini), Anthropic (Claude 3.7 Sonnet), Google AI
(Gemini 2.0 / 2.5), xAI (Grok 2), DeepSeek (V3, R1), Alibaba (Qwen 2.5),
Meta (Llama 3.3), routed through OpenRouter or any OpenAI-compatible endpoint.

Image: Midjourney v6, DALL-E 3, Stable Diffusion 3.5, FLUX 1.1 Pro.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## AI provider configuration

Optimization by AI and prompt testing call an LLM. The app is
provider-agnostic and uses OpenAI-compatible APIs (defaults to OpenRouter).

Two ways to provide credentials:

1. **Per user** - open **Settings > AI provider** in the app and enter your API
   key, base URL, and default model. The key is stored only in the user's
   browser.
2. **Server fallback** - copy `.env.example` to `.env.local` and set
   `PROMPT_GENIE_API_KEY` / `PROMPT_GENIE_BASE_URL`. Used when the browser does
   not supply a key.

The rule-based optimizer and everything else work fully offline without any key.

## Tech stack

- Next.js 16 (App Router, RSC, SSR) + React 19 + TypeScript
- Tailwind CSS v4
- Zustand (persisted, localStorage) for client state
- lucide-react icons
- Route handlers under `/api/ai` proxy LLM calls server-side

## Project structure

- `src/lib` - types, model catalog, templates, optimizer engine, AI client, auth
- `src/components/ui` - design-system primitives (Button, Modal, Toggle, ...)
- `src/components/layout` - marketing header/footer and the app shell
- `src/components/app` - prompt cards, prompt detail
- `src/app` - routes (landing, pricing, auth, and the `/app` workspace)
- `src/app/api/ai` - generate / optimize / test route handlers

## Scripts

- `npm run dev` - development server
- `npm run build` - production build
- `npm start` - serve the production build
- `npm run lint` - ESLint
