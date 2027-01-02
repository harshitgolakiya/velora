import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import type { ContentBlock } from "@/lib/content-cms";
import { localizedPath, type Locale } from "@/lib/i18n-shell";
import { translateText, type UiText } from "@/lib/ui-text";

export function ContentBlockRenderer({ blocks, locale = "en" }: { blocks: ContentBlock[]; locale?: Locale }) {
  const t = (text: UiText) => translateText(locale, text);
  const localize = (href: string) => (href.startsWith("/") ? localizedPath(href, locale) : href);
  return (
    <div className="space-y-10 sm:space-y-14">
      {blocks.map((block, index) => {
        if (block.type === "HERO") {
          return (
            <section
              key={block.id}
              className={`relative overflow-hidden ${
                block.imageUrl
                  ? "storefront-media-tile min-h-[min(70svh,720px)] bg-[var(--accent-strong)] text-[var(--paper)]"
                  : "storefront-railed bg-[var(--surface)]"
              }`}
            >
              {block.imageUrl ? (
                <>
                  <Image
                    src={block.imageUrl}
                    alt=""
                    fill
                    priority={index === 0}
                    fetchPriority={index === 0 ? "high" : undefined}
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="100vw"
                    quality={84}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.72),rgba(0,0,0,.24)_48%,rgba(0,0,0,.08))]" />
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.56),transparent_58%)]" />
                </>
              ) : null}
              <div
                className={`relative flex max-w-4xl flex-col p-6 sm:p-10 lg:p-12 ${
                    block.imageUrl ? "min-h-[min(70svh,720px)] justify-end" : "justify-center py-10 sm:py-12 lg:py-14"
                }`}
              >
                <h1 className="display-xl max-w-4xl">
                  {block.heading}
                </h1>
                {block.body ? <p className="storefront-body-copy mt-6 max-w-2xl opacity-82">{block.body}</p> : null}
                {block.ctaHref && block.ctaLabel ? (
                  <Link
                    href={localize(block.ctaHref)}
                    className="btn btn-on-photo mt-8 w-fit"
                  >
                    {block.ctaLabel}
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </Link>
                ) : null}
              </div>
            </section>
          );
        }

        if (block.type === "TEXT" || block.type === "POLICY") {
          return (
            <section key={block.id} className="storefront-section-rule grid gap-5 pt-6 lg:grid-cols-[0.68fr_1.32fr]">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--accent-text)]">
                  {block.type === "POLICY" ? t("Policy") : t("Guide")}
                </p>
                <h2 className="display-lg mt-3">{block.heading}</h2>
              </div>
              <div className="storefront-body-copy max-w-4xl whitespace-pre-line text-[var(--muted)]">
                {block.body}
              </div>
            </section>
          );
        }

        if (block.type === "FAQ_GROUP") {
          return (
            <section key={block.id} className="storefront-section-rule grid gap-5 pt-6 lg:grid-cols-[0.68fr_1.32fr]">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--accent-text)]">{t("Answers")}</p>
                <h2 className="display-lg mt-3">{block.category}</h2>
              </div>
              <div className="storefront-railed divide-y divide-[var(--border)]">
                {block.items.map((item) => (
                  <details key={item.question} className="group">
                    <summary className="storefront-action flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-medium hover:text-[var(--accent-text)] sm:px-6">
                      <span>{item.question}</span>
                      <ChevronDown className="size-4 shrink-0 transition group-open:rotate-180" />
                    </summary>
                    <p className="storefront-body-copy max-w-3xl px-5 pb-5 text-[var(--muted)] sm:px-6">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === "CARDS") {
          return (
            <section key={block.id} className="storefront-section-rule pt-6">
              <div className="mb-7 grid gap-4 lg:grid-cols-[0.68fr_1.32fr]">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--accent-text)]">{t("Service notes")}</p>
                <h2 className="display-lg max-w-3xl">{block.heading}</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {block.items.map((item) => (
                  <div key={item.title} className="storefront-framed p-5 sm:p-6">
                    <span className="mb-5 block">
                      <Sparkles className="size-5 stroke-[1.5]" />
                    </span>
                    <h3 className="text-lg font-medium">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{item.body}</p>
                    {item.href ? (
                      <Link href={localize(item.href)} className="btn btn-link btn-sm mt-5">
                        {t("Learn more")}
                        <ArrowRight className="size-4 rtl:rotate-180" />
                      </Link>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          );
        }

        return (
          <section key={block.id} className="storefront-section-rule pt-6">
            <div className="mb-7 grid gap-4 lg:grid-cols-[0.68fr_1.32fr]">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--accent-text)]">{t("Compare")}</p>
              <h2 className="display-lg max-w-3xl">{block.heading}</h2>
            </div>
            <div className="grid gap-3 sm:hidden">
              {block.items.map((item) => (
                <article key={item.name} className="storefront-framed p-5">
                  <h3 className="text-lg font-medium">{item.name}</h3>
                  <dl className="mt-4 grid gap-3 text-sm">
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted)]">{t("Support")}</dt>
                      <dd className="text-end text-[var(--muted)]">{item.support}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted)]">{t("Feel")}</dt>
                      <dd className="text-end text-[var(--muted)]">{item.feel}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--muted)]">{t("Best for")}</dt>
                      <dd className="text-end text-[var(--muted)]">{item.bestFor}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
            <div className="storefront-framed hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[720px] border-collapse text-start">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--card)] text-xs uppercase tracking-[0.08em] text-[var(--muted)]">
                    <th className="px-5 py-4 text-start">{t("Material")}</th>
                    <th className="px-5 py-4 text-start">{t("Support")}</th>
                    <th className="px-5 py-4 text-start">{t("Feel")}</th>
                    <th className="px-5 py-4 text-start">{t("Best for")}</th>
                  </tr>
                </thead>
                <tbody>
                  {block.items.map((item) => (
                    <tr key={item.name} className="border-b border-[var(--border)] last:border-b-0">
                      <th className="px-5 py-5 text-start font-medium">{item.name}</th>
                      <td className="px-5 py-5 text-sm text-[var(--muted)]">{item.support}</td>
                      <td className="px-5 py-5 text-sm text-[var(--muted)]">{item.feel}</td>
                      <td className="px-5 py-5 text-sm text-[var(--muted)]">{item.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
