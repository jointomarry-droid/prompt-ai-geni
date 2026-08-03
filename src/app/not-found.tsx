import Link from "next/link";
import { SearchX } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <header className="flex h-16 items-center px-6">
        <Link href="/" aria-label="PromptGenie home">
          <Logo />
        </Link>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500 dark:bg-indigo-500/15 dark:text-indigo-300">
          <SearchX className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-4xl font-extrabold text-slate-900 dark:text-white">404</h1>
        <p className="mt-2 text-lg text-slate-500 dark:text-slate-400">
          This page could not be found.
        </p>
        <LinkButton href="/" className="mt-8">
          Back to home
        </LinkButton>
      </div>
    </div>
  );
}
