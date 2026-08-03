"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { updatePlan } from "@/lib/auth";
import { useRouter } from "next/navigation";

const PLANS = [
  {
    id: "free",
    name: "Free",
    tagline: "For getting started",
    price: 0,
    features: [
      "50 saved prompts",
      "Unlimited template use",
      "Rule-based optimizer",
      "5 test runs / month",
      "Export to Markdown & text",
    ],
    cta: "Start for free",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For serious prompt engineers",
    price: 12,
    features: [
      "Unlimited prompts & versions",
      "AI-powered optimizer",
      "Unlimited multi-model testing",
      "Priority model routing",
      "Export to Markdown, JSON & text",
      "Advanced analytics",
    ],
    cta: "Upgrade to Pro",
    featured: true,
  },
  {
    id: "team",
    name: "Team",
    tagline: "For teams and agencies",
    price: 39,
    features: [
      "Everything in Pro",
      "Shared prompt libraries",
      "Role-based permissions",
      "Collaboration & comments",
      "SSO & audit logs",
      "Priority support",
    ],
    cta: "Contact sales",
  },
];

export default function PricingPage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const router = useRouter();

  const applyPlan = (planId: string) => {
    if (planId === "free") {
      updatePlan("free");
      router.push("/app");
      return;
    }
    updatePlan(planId as "pro" | "team");
    router.push("/app/settings?plan=upgraded");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Start free. Upgrade when your prompt library does.
          </p>
          <div className="mt-8 inline-flex items-center rounded-full border border-slate-300 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
            {(["monthly", "yearly"] as const).map((period) => (
              <button
                key={period}
                onClick={() => setBilling(period)}
                className={`rounded-full px-5 py-1.5 text-sm font-medium transition-colors ${
                  billing === period
                    ? "bg-white text-slate-900 shadow dark:bg-slate-900 dark:text-white"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {period === "monthly" ? "Monthly" : "Yearly"}
                {period === "yearly" ? <span className="ml-1 text-emerald-500">-20%</span> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = billing === "yearly" ? Math.round(plan.price * 0.8) : plan.price;
            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl border p-8 ${
                  plan.featured
                    ? "border-indigo-500 bg-gradient-to-b from-indigo-50 to-white shadow-xl dark:from-indigo-500/10 dark:to-slate-900"
                    : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                }`}
              >
                {plan.featured ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white shadow">
                    Most popular
                  </span>
                ) : null}
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{plan.name}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{plan.tagline}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                    ${price}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">/ month</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {billing === "yearly" ? "billed annually" : "billed monthly"}
                </p>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.featured ? "primary" : "outline"}
                  className="mt-8 w-full"
                  onClick={() => applyPlan(plan.id)}
                >
                  {plan.cta}
                </Button>
              </div>
            );
          })}
        </div>

        <div className="mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Need something custom?
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600 dark:text-slate-400">
            Enterprise pricing, custom integrations, dedicated support, and
            on-premises options are available.
          </p>
          <Button variant="secondary" className="mt-5" onClick={() => router.push("/signup")}>
            Talk to us
          </Button>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
