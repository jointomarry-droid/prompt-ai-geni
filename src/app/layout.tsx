import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastProvider } from "@/components/ui/toast";
import { ThemeInit } from "@/components/theme-init";
import { CommandPalette } from "@/components/command-palette";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PromptGenie - AI Prompt Generator & Optimizer",
    template: "%s | PromptGenie",
  },
  description:
    "Create, optimize, test, and manage high-quality AI prompts for ChatGPT, Claude, Gemini, Grok, DeepSeek, Midjourney and more.",
  keywords: [
    "AI prompt generator",
    "prompt optimizer",
    "prompt engineering",
    "prompt library",
    "ChatGPT prompts",
    "Midjourney prompts",
  ],
  openGraph: {
    title: "PromptGenie - AI Prompt Generator & Optimizer",
    description:
      "Transform simple ideas into detailed, structured, effective AI prompts.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <ThemeInit />
        <CommandPalette />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
