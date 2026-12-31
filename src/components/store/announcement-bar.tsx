"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/store/language-switcher";
import { enabledSorted, localText, type GlobalContent } from "@/lib/global-content";
import { localeFromPathname } from "@/lib/i18n-shell";

export function AnnouncementBar({ globalContent }: { globalContent: GlobalContent }) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const messages = globalContent.announcementEnabled
    ? enabledSorted(globalContent.announcements).map((item) => localText(item.message, locale))
    : [];
  const [index, setIndex] = useState(0);
  const visibleIndex = messages.length ? index % messages.length : 0;

  useEffect(() => {
    if (messages.length <= 1) return;
    const interval = setInterval(() => {
      setIndex((current) => (current + 1) % messages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [messages.length]);

  if (!messages.length) return null;

  return (
    <div className="relative z-40 h-9 bg-[var(--card)] text-sm text-[var(--foreground)]">
      <div className="storefront-container grid h-full grid-cols-1 md:grid-cols-[96px_1fr_96px] items-center">
        <span aria-hidden="true" className="hidden md:block" />
        <div className="relative h-full overflow-hidden">
          <span
            key={`${locale}-${messages[visibleIndex]}`}
            className="announcement-message absolute inset-0 flex items-center justify-center truncate text-center"
            aria-live="polite"
          >
            {messages[visibleIndex]}
          </span>
        </div>
        <div className="hidden justify-self-end md:block">
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}
