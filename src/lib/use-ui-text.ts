"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { localeFromPathname } from "@/lib/i18n-shell";
import { translateMessage, translateText, type TextValues, type UiText } from "@/lib/ui-text";

/** `t` for text written in the code, `tm` for text that arrives at runtime. */
export function useUiText() {
  const locale = localeFromPathname(usePathname() ?? "/");
  return useMemo(
    () => ({
      locale,
      dateLocale: locale === "ar" ? "ar-AE" : "en-AE",
      t: (text: UiText, values?: TextValues) => translateText(locale, text, values),
      tm: (message: string | null | undefined, fallback?: string) => translateMessage(locale, message, fallback),
    }),
    [locale],
  );
}
