import type { ProviderId } from "@/lib/types";
import { PROVIDERS } from "@/lib/models";

export function ProviderDot({
  provider,
  className = "",
}: {
  provider: ProviderId;
  className?: string;
}) {
  const color = PROVIDERS[provider]?.color ?? "#8b5cf6";
  return (
    <span
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${className}`}
      style={{ backgroundColor: color }}
      title={PROVIDERS[provider]?.name ?? provider}
    />
  );
}

export function ProviderName({ provider }: { provider: ProviderId }) {
  return <span>{PROVIDERS[provider]?.name ?? provider}</span>;
}
