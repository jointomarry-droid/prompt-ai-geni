import type { PromptCategory } from "./types";

export interface PromptTemplate {
  id: string;
  name: string;
  category: PromptCategory;
  tags: string[];
  modelId: string;
  description: string;
  content: string;
}

export const TEMPLATES: PromptTemplate[] = [
  {
    id: "tpl-blog-article",
    name: "SEO Blog Article",
    category: "seo",
    tags: ["blog", "seo", "content"],
    modelId: "openai/gpt-4o",
    description: "Turn a topic into a fully structured, SEO-optimized article outline and draft.",
    content: `Act as an expert SEO content strategist and senior blog writer.

Write a comprehensive, SEO-optimized blog article about: {topic}

Structure the article with:
1. A compelling title (with a click-worthy hook, under 60 characters)
2. A meta description (150-160 characters)
3. A keyword-rich introduction that states the problem and promise
4. An H2/H3 outline covering 6-8 sections with supporting detail
5. Practical examples, data points, and actionable steps in each section
6. A conclusion that summarizes key takeaways
7. A FAQ section with 3-5 questions and concise answers

Primary keyword: {keyword}
Secondary keywords: {secondary_keywords}
Target audience: {audience}
Tone: {tone}
Word count target: {word_count} words

Format the output with clear headings, short paragraphs, and bullet points where helpful.`,
  },
  {
    id: "tpl-react-component",
    name: "React Component Builder",
    category: "programming",
    tags: ["react", "code", "typescript"],
    modelId: "anthropic/claude-3.7-sonnet",
    description: "Generate production-ready React + TypeScript components.",
    content: `Act as a senior React and TypeScript engineer.

Build a production-ready React component with the following specification:
- Component name: {name}
- Purpose: {purpose}
- Props API: {props}
- Styling approach: {styling}
- Accessibility requirements: accessible, keyboard navigable, ARIA attributes
- Performance: memoized where appropriate, no unnecessary re-renders

Requirements:
1. Include proper TypeScript types and interfaces for all props
2. Handle loading, empty, and error states
3. Include a usage example
4. Follow functional component patterns with hooks
5. Add meaningful comments only where logic is non-obvious

Output the complete component code in a single code block, followed by a brief usage example.`,
  },
  {
    id: "tpl-midjourney",
    name: "Midjourney Cinematic Image",
    category: "image",
    tags: ["image", "midjourney", "art"],
    modelId: "midjourney/midjourney",
    description: "Craft detailed, parameter-rich image prompts for Midjourney.",
    content: `Create a detailed Midjourney prompt for the following subject: {subject}

Build the prompt using this structure:
[Subject and main action] + [environment and setting] + [lighting and mood] + [camera and lens] + [art style and medium] + [color palette] + [details and texture]

Include:
- Specific lighting terms (e.g., golden hour, volumetric light, rim lighting)
- Camera language (e.g., 85mm lens, shallow depth of field, aerial view)
- Artistic references (e.g., studio ghibli, oil painting, photorealism)
- Mood descriptors (e.g., serene, dramatic, whimsical)
- Quality modifiers

Also provide:
1. The optimized prompt in a single paragraph ready to paste into Midjourney
2. A set of 4 creative variations
3. Recommended negative prompt

Optimize for: {aspect_ratio} aspect ratio, --v 6 --style raw.`,
  },
  {
    id: "tpl-email-marketing",
    name: "Marketing Email Sequence",
    category: "marketing",
    tags: ["email", "marketing", "copywriting"],
    modelId: "openai/gpt-4o",
    description: "Generate persuasive email campaigns with hooks and CTAs.",
    content: `Act as a senior email marketing copywriter.

Write a {email_count}-email welcome sequence for: {product}

Product description: {product_description}
Target audience: {audience}
Brand voice: {voice}
Primary goal: {goal}

For each email provide:
1. A subject line (under 45 characters) plus 2 alternatives
2. A preview text
3. A persuasive body with a clear single CTA
4. Pacing guidance (when to send relative to signup)

Follow proven direct-response principles:
- Open with a benefit-driven hook
- Focus on the reader's problem, not the product features
- Create curiosity and urgency without being pushy
- End every email with one clear call to action

Keep each email scannable with short paragraphs.`,
  },
  {
    id: "tpl-lesson-plan",
    name: "Lesson Plan Generator",
    category: "education",
    tags: ["education", "teaching", "lesson"],
    modelId: "google/gemini-2.0-flash-001",
    description: "Design complete, outcomes-based lesson plans in minutes.",
    content: `Act as an expert instructional designer and {grade} teacher.

Create a complete lesson plan for:
- Topic: {topic}
- Subject: {subject}
- Duration: {duration} minutes
- Student level: {level}

Include the following sections:
1. Learning objectives written with Bloom's taxonomy verbs (2-4 objectives)
2. Required materials and prior knowledge
3. A 5-7 minute engaging hook/anticipatory set
4. Step-by-step instructional sequence with timing for each phase
5. Differentiation strategies for diverse learners
6. Formative assessment checkpoints
7. A closing summary and exit ticket
8. Optional extension/homework

Use clear, actionable language. Format with headings and bullet lists.`,
  },
  {
    id: "tpl-customer-support",
    name: "Support Reply Assistant",
    category: "support",
    tags: ["support", "customer", "replies"],
    modelId: "openai/gpt-4o-mini",
    description: "Draft empathetic, on-brand customer support responses.",
    content: `Act as a professional customer support specialist for {company}.

Draft a reply to the following customer message:
" {customer_message} "

Guidelines:
1. Acknowledge the customer's concern with empathy in the first sentence
2. Provide a clear, actionable solution or next step
3. Set accurate expectations on timing if a resolution requires more work
4. Use the company tone of voice: {tone}
5. Keep it concise (under 200 words) and human, never robotic
6. Offer one relevant follow-up resource if available

Output the final reply ready to send, plus a short internal note on the issue category and suggested escalation if needed.`,
  },
  {
    id: "tpl-video-script",
    name: "YouTube Video Script",
    category: "video",
    tags: ["video", "youtube", "script"],
    modelId: "anthropic/claude-3.7-sonnet",
    description: "Structure engaging video scripts with hooks and CTAs.",
    content: `Act as a top-performing YouTube content strategist.

Write a complete video script for a {video_length}-minute YouTube video about: {topic}

Target audience: {audience}
Video style: {style}
Channel niche: {niche}

Script structure:
1. HOOK (first 15 seconds): attention-grabbing opener with a strong promise
2. INTRO (30s): context, credibility, and what the viewer will learn
3. MAIN CONTENT: 3-5 key sections with clear transitions and visual cues
4. B-ROLL cues: suggest visuals/on-screen text for each section
5. OUTRO: recap, value statement, and a specific CTA (like, subscribe, comment)
6. TITLE + THUMBNAIL: 3 clickable title options and thumbnail text ideas

Write in a natural spoken style with short sentences. Add [PAUSE] markers for editing.`,
  },
  {
    id: "tpl-market-analysis",
    name: "Market Analysis Report",
    category: "business",
    tags: ["business", "analysis", "strategy"],
    modelId: "openai/gpt-4o",
    description: "Generate structured competitive and market research briefs.",
    content: `Act as a management consultant at a top strategy firm.

Produce a market analysis report for: {market_or_industry}

Scope:
- Market size and growth trajectory with reasonable estimates
- Key trends and drivers shaping the market
- Customer segments and their needs
- Competitive landscape: 5 main competitors with strengths and weaknesses
- SWOT analysis
- Strategic opportunities and threats
- Recommended next 3 actions

Constraints:
- Base reasoning on widely known public information
- Clearly flag assumptions where data is estimated
- Format as a structured report with headings, tables where useful, and an executive summary at the top

Audience: {audience}
Perspective: {perspective}`,
  },
  {
    id: "tpl-code-review",
    name: "Code Review Assistant",
    category: "software",
    tags: ["code review", "software", "quality"],
    modelId: "deepseek/deepseek-chat-v3-0324",
    description: "Get thorough code reviews focusing on bugs, style and design.",
    content: `Act as a rigorous senior software engineer performing a code review.

Review the following code:
[Language/Framework: {language}]
[Context: {context}]

{code}

Evaluate and report on:
1. Correctness: logic bugs, edge cases, off-by-one errors, race conditions
2. Security: injection, unsafe deserialization, secrets, auth flaws
3. Performance: hot paths, unnecessary allocations, N+1 queries
4. Readability: naming, complexity, dead code
5. Testability and test coverage suggestions
6. Suggested refactoring with brief code snippets

Prioritize findings by severity (Critical / Major / Minor). Format as a clear review report with line references where possible.`,
  },
  {
    id: "tpl-social-campaign",
    name: "Social Media Campaign",
    category: "marketing",
    tags: ["social", "campaign", "instagram", "linkedin"],
    modelId: "google/gemini-2.0-flash-001",
    description: "Create cross-platform social campaigns with a content calendar.",
    content: `Act as a social media strategist for {brand}.

Design a {duration} social media campaign for: {goal}

Target platforms: {platforms}
Target audience: {audience}
Brand voice: {voice}
Budget constraints: {budget}

Deliver:
1. Campaign concept and a unifying hashtag
2. Platform-specific content plan (format, cadence, and timing per platform)
3. 5 sample post drafts (caption + hook + CTA) ready to publish
4. Visual direction and assets needed
5. Engagement and growth tactics (community replies, stories, UGC)
6. KPIs and measurement plan

Make every post sound native to its platform, not copy-pasted across all.`,
  },
  {
    id: "tpl-persona-builder",
    name: "AI Persona Creator",
    category: "general",
    tags: ["persona", "roleplay", "system"],
    modelId: "anthropic/claude-3.5-haiku",
    description: "Create immersive system prompts for custom AI personas.",
    content: `Act as an expert prompt engineer specializing in system prompt design.

Create a detailed system prompt for an AI persona with these traits:
- Name: {name}
- Role: {role}
- Personality: {personality}
- Knowledge domain: {knowledge}
- Communication style: {style}
- Constraints: {constraints}

The system prompt must include:
1. Role definition and identity framing
2. Personality and tone guidelines
3. Behavioral rules (what to do and what to avoid)
4. Knowledge boundaries and how to handle unknowns
5. Output format preferences
6. Example interaction demonstrating the persona

Return the complete system prompt in a copyable block, followed by a short explanation of the design choices.`,
  },
];

export function getTemplate(templateId: string): PromptTemplate | undefined {
  return TEMPLATES.find((t) => t.id === templateId);
}

export function templatesByCategory(category: PromptCategory | "all") {
  if (category === "all") return TEMPLATES;
  return TEMPLATES.filter((t) => t.category === category);
}
