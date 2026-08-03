"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  FlaskConical,
  LayoutDashboard,
  Layers,
  Menu,
  Search,
  Settings,
  Sparkles,
  Star,
  Trash2,
  Wand2,
  X,
  Tags,
  Plug,
  BookOpen,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { signOut } from "@/lib/auth";
import { useAuthedUser } from "@/lib/use-auth";
import { Button } from "@/components/ui/button";

interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
  active: (path: string) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/app",
    label: "Library",
    icon: <LayoutDashboard className="h-[18px] w-[18px]" />,
    active: (path) => path === "/app",
  },
  {
    href: "/app/create",
    label: "Create",
    icon: <Sparkles className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/create"),
  },
  {
    href: "/app/optimize",
    label: "Optimizer",
    icon: <Wand2 className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/optimize"),
  },
  {
    href: "/app/test",
    label: "Test prompts",
    icon: <FlaskConical className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/test"),
  },
  {
    href: "/app/templates",
    label: "Templates",
    icon: <Layers className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/templates"),
  },
  {
    href: "/app/favorites",
    label: "Favorites",
    icon: <Star className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/favorites"),
  },
  {
    href: "/app/analytics",
    label: "Analytics",
    icon: <BarChart3 className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/analytics"),
  },
  {
    href: "/app/tags",
    label: "Tags",
    icon: <Tags className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/tags"),
  },
  {
    href: "/app/integrations",
    label: "Integrations",
    icon: <Plug className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/integrations"),
  },
  {
    href: "/app/skills",
    label: "Skills Library",
    icon: <BookOpen className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/skills"),
  },
  {
    href: "/app/trash",
    label: "Trash",
    icon: <Trash2 className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/trash"),
  },
  {
    href: "/app/settings",
    label: "Settings",
    icon: <Settings className="h-[18px] w-[18px]" />,
    active: (path) => path.startsWith("/app/settings"),
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const user = useAuthedUser();

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  const handleSignOut = () => {
    signOut();
    router.push("/");
  };

  if (!user) {
    return null;
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Link href="/app" aria-label="PromptGenie">
          <Logo light />
        </Link>
        <button
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 lg:hidden"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const active = item.active(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-indigo-600 text-white shadow-sm shadow-indigo-900/40"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold text-white"
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">{user.name}</p>
            <p className="truncate text-xs text-slate-400">{user.email}</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Badge color="indigo" className="bg-indigo-500/20 text-indigo-200">
            {user.plan === "free" ? "Free plan" : `${user.plan} plan`}
          </Badge>
          <button
            onClick={handleSignOut}
            className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-slate-900 lg:block dark:bg-slate-900">
        {sidebar}
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/60"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 bg-slate-900 shadow-2xl">
            {sidebar}
          </aside>
        </div>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              onClick={() => window.dispatchEvent(new Event("apg:cmd-palette"))}
              className="hidden h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-400 transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500 sm:flex"
              aria-label="Search (Ctrl K)"
            >
              <Search className="h-4 w-4" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="ml-4 rounded border border-slate-300 px-1.5 text-[10px] text-slate-400 dark:border-slate-600">
                ⌘K
              </kbd>
            </button>
          </div>
          <div className="hidden items-center gap-2 text-sm text-slate-400 md:flex">
            <Sparkles className="h-4 w-4 text-indigo-500" />
            Craft prompts that make great models shine
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button size="sm" variant="secondary" onClick={() => router.push("/app/create")}>
              <Sparkles className="h-3.5 w-3.5" />
              New prompt
            </Button>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
