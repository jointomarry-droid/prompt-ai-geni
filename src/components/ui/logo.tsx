import { Sparkles } from "lucide-react";

export function Logo({
  size = "md",
  light = false,
}: {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}) {
  const textSize = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-xl";
  const icon = size === "lg" ? "h-8 w-8" : size === "sm" ? "h-5 w-5" : "h-7 w-7";
  const gradient =
    "from-indigo-500 via-violet-500 to-fuchsia-500";
  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex ${icon} items-center justify-center rounded-lg bg-gradient-to-br ${gradient} text-white shadow-sm`}
      >
        <Sparkles className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
      </div>
      <span
        className={`${textSize} font-bold tracking-tight ${
          light ? "text-white" : "text-slate-900 dark:text-white"
        }`}
      >
        Prompt<span className="text-indigo-500">Genie</span>
      </span>
    </div>
  );
}
