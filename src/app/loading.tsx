"use client";

import { useUiText } from "@/lib/use-ui-text";

export default function Loading() {
  const { t } = useUiText();
  return (
    <div
      role="status"
      aria-label={t("Loading")}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden bg-transparent"
    >
      <div className="h-full w-1/3 origin-left bg-[var(--accent)] [animation:loading-bar-sweep_1.1s_ease-in-out_infinite]" />
    </div>
  );
}
