"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLocalizedHref } from "@/lib/use-localized-href";
import { useUiText } from "@/lib/use-ui-text";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useUiText();
  const localize = useLocalizedHref();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="storefront-container flex min-h-[60dvh] flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted)]">{t("Something went wrong")}</p>
      <h1 className="mt-4 display-xl">{t("We hit a snag.")}</h1>
      <p className="mt-4 max-w-md text-[var(--muted)]">
        {t("This page failed to load. You can try again, or head back to the homepage and continue browsing.")}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="btn btn-primary"
        >
          {t("Try again")}
        </button>
        <Link
          href={localize("/")}
          className="inline-flex h-11 items-center justify-center border border-[var(--border)] px-6 text-sm font-medium transition hover:border-[var(--accent)] motion-reduce:transition-none"
        >
          {t("Back to homepage")}
        </Link>
      </div>
    </section>
  );
}
