"use client";

import { useEffect } from "react";
import "./globals.css";
import { useUiText } from "@/lib/use-ui-text";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t, locale } = useUiText();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className="antialiased">
        <section className="storefront-container flex min-h-dvh flex-col items-center justify-center py-20 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted)]">{t("Unexpected error")}</p>
          <h1 className="mt-4 display-xl">{t("Velora hit a snag.")}</h1>
          <p className="mt-4 max-w-md text-[var(--muted)]">
            {t("Something went wrong while loading the site. Please try again.")}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="btn btn-primary mt-8"
          >
            {t("Try again")}
          </button>
        </section>
      </body>
    </html>
  );
}
