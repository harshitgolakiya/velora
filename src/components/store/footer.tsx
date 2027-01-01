"use client";

import * as Accordion from "@radix-ui/react-accordion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Plus } from "lucide-react";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/store/language-switcher";
import { enabledSorted, localText, type GlobalContent } from "@/lib/global-content";
import { openPrivacyChoicesEvent } from "@/lib/consent-preferences";
import { localeFromPathname, localizedPath, shellCopy } from "@/lib/i18n-shell";
import { useUiText } from "@/lib/use-ui-text";

export function Footer({ globalContent }: { globalContent: GlobalContent }) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const copy = shellCopy[locale];
  const localize = (href: string) => localizedPath(href, locale);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const { t, tm } = useUiText();
  const footerGroups = enabledSorted(globalContent.footerGroups).map((group) => ({
    ...group,
    titleText: localText(group.title, locale),
    links: enabledSorted(group.links).map((link) => ({
      href: link.href,
      label: localText(link.label, locale),
    })),
  }));
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const body = new FormData();
      body.set("email", email);
      body.set("source", "storefront-footer");
      const res = await fetch("/api/newsletter", { method: "POST", body });
      const result = await res.json();
      setStatus(res.ok ? "success" : "error");
      setFeedback(tm(result.message, t(res.ok ? "You are subscribed." : "Unable to subscribe right now.")));
    } catch {
      setStatus("error");
      setFeedback(t("Unable to connect. Check your connection and try again."));
    }
  };

  return (
    <footer className="storefront-footer">
      {globalContent.newsletter.enabled ? (
        <div id="newsletter" className="storefront-container pb-12 pt-16 lg:pb-16 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="display-lg max-w-xl">{localText(globalContent.newsletter.headline, locale)}</p>
            </div>
            {status === "success" ? (
              <p className="border border-[var(--control-border)] px-4 py-3 text-base">{feedback}</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <label htmlFor="footer-email" className="sr-only">{localText(globalContent.newsletter.placeholder, locale)}</label>
                <div className="flex items-center border border-[var(--control-border)] focus-within:border-[var(--foreground)]">
                  <input
                    id="footer-email"
                    required
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={localText(globalContent.newsletter.placeholder, locale)}
                    suppressHydrationWarning
                    className="h-13 min-w-0 flex-1 border-0 bg-transparent px-4 text-base outline-none placeholder:text-[var(--muted)]"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    aria-label={String(copy.joinNewsletter)}
                    className="btn btn-ghost btn-icon h-13 w-13"
                  >
                    <ArrowRight className="size-5" />
                  </button>
                </div>
                {status === "error" ? <p className="mt-2 text-xs text-[var(--sale)]">{feedback}</p> : null}
              </form>
            )}
          </div>
        </div>
      ) : null}

      <div className="storefront-container grid gap-10 border-t border-[var(--border)] py-12 lg:grid-cols-[2fr_1fr_1fr] lg:gap-12 lg:py-16">
        <div>
          <Link href={localize("/")} className="storefront-wordmark inline-block">Velora</Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[var(--muted)]">
            {localText(globalContent.footer.body, locale)}
          </p>
        </div>

        {/* Desktop: static columns */}
        {footerGroups.slice(0, 2).map((group) => (
          <div key={group.id} className="hidden lg:block">
            <p className="font-medium">{group.titleText}</p>
            <div className="mt-4 grid justify-items-start gap-3 text-[15px]">
              {group.links.map((link) => <Link key={link.href} href={localize(link.href)}>{link.label}</Link>)}
            </div>
          </div>
        ))}

        {/* Mobile/tablet: collapsible accordions */}
        <Accordion.Root type="multiple" className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:hidden">
          {footerGroups.map((group) => (
            <Accordion.Item key={group.id} value={group.id}>
              <Accordion.Trigger className="group flex min-h-14 text-base font-medium w-full items-center justify-between text-left">
                {group.titleText}
                <Plus className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-45" />
              </Accordion.Trigger>
              <Accordion.Content>
                <div className="grid gap-3 pb-5 text-[15px]">
                  {group.links.map((link) => <Link key={link.href} href={localize(link.href)}>{link.label}</Link>)}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>

      <div>
        <div className="storefront-container flex flex-col gap-4 border-t border-[var(--border)] py-6 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
          <p>{localText(globalContent.footer.location, locale)}</p>
          <div className="flex items-center gap-5 md:hidden">
            <LanguageSwitcher />
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={localize("/privacy")} className="hover:text-[var(--foreground)]">{copy.privacy}</Link>
            <button type="button" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(openPrivacyChoicesEvent))} className="hover:underline">{copy.privacyChoices}</button>
            <Link href={localize("/terms")} className="hover:text-[var(--foreground)]">{copy.terms}</Link>
            <span>{localText(globalContent.footer.copyright, locale)}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
