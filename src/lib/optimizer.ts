import type { OptimizeOptions, PromptCategory } from "./types";
import { CATEGORIES } from "./models";

export interface OptimizeResult {
  output: string;
  notes: string[];
  scoreBefore: number;
  scoreAfter: number;
}

export function promptQualityScore(content: string): number {
  let score = 0;
  if (content.trim().length > 40) score += 15;
  if (content.trim().length > 200) score += 15;
  const lower = content.toLowerCase();
  if (/role|act as|you are|behave/i.test(lower)) score += 15;
  if (/context|background|audience/i.test(lower)) score += 10;
  if (/tone|style|voice/i.test(lower)) score += 10;
  if (/format|structure|output|section/i.test(lower)) score += 10;
  if (/step|first|then|finally|sequence/i.test(lower)) score += 10;
  if (/\b(avoid|don't|do not|constraints|limit)\b/i.test(lower)) score += 10;
  if (/\b(write|create|generate|list|explain|draft|build)\b/i.test(lower))
    score += 5;
  if (content.includes("\n")) score += 5;
  return Math.min(score, 100);
}

export function ruleBasedOptimize(
  input: string,
  category: PromptCategory,
  options: OptimizeOptions,
  tone: string
): OptimizeResult {
  const scoreBefore = promptQualityScore(input);
  const notes: string[] = [];
  const sections: string[] = [];
  const trimmed = input.trim();

  const cat = CATEGORIES[category]?.label ?? "general task";

  if (options.enhanceClarity) {
    notes.push("Added a clear objective statement and removed ambiguity.");
    sections.push(
      `**Objective**\n${trimmed.endsWith(".") ? trimmed : trimmed + "."}`
    );
  } else {
    sections.push(`**Prompt**\n${trimmed}`);
  }

  if (options.enhanceContext) {
    notes.push("Added audience, context, and expected output context.");
    sections.push(
      `**Context**\nYou are working on a ${cat.toLowerCase()} task. Provide the response from the perspective of an expert ${cat.toLowerCase()} specialist, tailored to the intended audience and real-world use case.`
    );
  }

  if (options.enhanceTone) {
    notes.push(`Set the tone and voice to "${tone}".`);
    sections.push(
      `**Tone & Style**\nWrite in a ${tone} tone. Use clear, direct, professional language that matches the requested style, avoiding jargon unless it improves clarity.`
    );
  }

  if (options.enhanceInstructions) {
    notes.push("Added explicit step-by-step instructions.");
    sections.push(
      `**Instructions**\n1. Read the prompt carefully and identify the core task.\n2. Address every requirement in order.\n3. Reason through the task before producing the final answer.\n4. Be thorough and specific; prefer concrete examples over generalities.\n5. Self-check the result against the requirements before finishing.`
    );
  }

  if (options.enhanceFormat) {
    notes.push("Added a structured output format section.");
    sections.push(
      `**Output Format**\nOrganize the answer with clear sections and headings. Use bullet points and short paragraphs for readability, use tables where comparisons help, and include a brief summary at the end.`
    );
  }

  sections.push(
    `**Constraints**\nStay on topic, avoid unhelpful tangents, and clearly state any assumptions you make when the prompt is open-ended.`
  );

  const output = sections.join("\n\n");
  const scoreAfter = promptQualityScore(output);
  return { output, notes, scoreBefore, scoreAfter };
}

export function buildOptimizeSystemPrompt(
  input: string,
  category: PromptCategory,
  options: OptimizeOptions,
  tone: string
): string {
  const cat = CATEGORIES[category]?.label ?? "general";
  const enabled: string[] = [];
  if (options.enhanceClarity) enabled.push("clarity and precision");
  if (options.enhanceContext) enabled.push("context and background");
  if (options.enhanceTone) enabled.push(`tone ("${tone}")`);
  if (options.enhanceFormat) enabled.push("clear output formatting");
  if (options.enhanceInstructions) enabled.push("explicit step-by-step instructions");
  const focus = enabled.length ? enabled.join(", ") : "all aspects";

  return [
    `You are an elite prompt engineering expert. Rewrite the user's prompt to maximize response quality from an LLM, focusing on ${focus}.`,
    `Category of task: ${cat}.`,
    `Rules:`,
    `1. Preserve the user's original intent and requirements exactly.`,
    `2. Add a clear objective, necessary context, tone guidance, output format, and explicit instructions when helpful.`,
    `3. Keep the enhanced prompt self-contained and directly usable.`,
    `4. Do not answer the prompt's task itself - only rewrite the prompt.`,
    `5. Return only the rewritten prompt, with no preamble or commentary.`,
  ].join("\n");
}

export function buildOptimizeUserPrompt(
  input: string,
  targetModel: string
): string {
  return `Enhance the following prompt for the target model "${targetModel}".

Original prompt:
"""
${input}
"""`;
}

export function buildGenerateSystemPrompt(
  idea: string,
  category: PromptCategory,
  modelName: string,
  tone: string
): string {
  const cat = CATEGORIES[category]?.label ?? "general";
  return [
    `You are a prompt engineering expert for ${modelName}.`,
    `Create a single, detailed, production-ready prompt that helps another user achieve this goal: ${idea}.`,
    `The prompt should be for a ${cat} task.`,
    `Follow best practices: include a role, clear objective, context, specific instructions, output format, tone (${tone}), and constraints.`,
    `Return only the prompt text itself, ready to copy and paste.`,
  ].join("\n");
}

export function buildTestSystemPrompt(prompt: string): string {
  return [
    "You are participating in a prompt evaluation. Respond to the user's prompt as faithfully as possible.",
    "The prompt below is being tested by its author to compare model performance.",
    "Follow the prompt's instructions exactly and to the best of your ability.",
    "",
    "PROMPT TO FOLLOW:",
    prompt,
  ].join("\n");
}
