import type { Metadata } from "next";
import PromptDetail from "@/components/app/prompt-detail";

export const metadata: Metadata = {
  title: "Prompt",
};

export default async function PromptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PromptDetail id={id} />;
}
