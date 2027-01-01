"use client";

import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { getProductFitGuidance } from "@/lib/fit-guidance";
import { isGenericProductCopy, splitProductCopy } from "@/lib/product-copy";
import { useUiText } from "@/lib/use-ui-text";

const TABS = ["Size & Fit", "Details", "Delivery & Returns"] as const;
type Tab = (typeof TABS)[number];

export function ProductTabs({ product }: { product: Product }) {
  const [active, setActive] = useState<Tab>("Size & Fit");
  const { t, tm } = useUiText();
  const copy = splitProductCopy(product.description);
  const fitGuidance = getProductFitGuidance(product);
  const showFabric = product.fabric && !isGenericProductCopy(product.fabric);
  const showCare = product.care && !isGenericProductCopy(product.care);

  return (
    <section className="mt-10 border-t border-[var(--border)] sm:mt-16 lg:mt-20" aria-label={t("Product information")}>
      <div className="flex overflow-x-auto border-b border-[var(--border)]" role="tablist">
        {TABS.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === tab}
            key={tab}
            onClick={() => setActive(tab)}
            className={`shrink-0 text-[15px] font-medium border-b-2 px-3 py-4 transition-colors sm:px-5 ${
              active === tab
                ? "border-[var(--foreground)] !text-[var(--foreground)]"
                : "border-transparent !text-[var(--muted)] hover:!text-[var(--foreground)]"
            }`}
          >
            {t(tab)}
          </button>
        ))}
      </div>

      <div className="max-w-3xl py-6 text-sm leading-7 text-[var(--muted)] sm:py-8" role="tabpanel">
        {active === "Size & Fit" ? (
          <div className="grid gap-8 sm:grid-cols-[1fr_1fr]">
            <div className="space-y-4">
              <p className="text-[var(--foreground)]">{tm(fitGuidance.fit)}</p>
              <p>{tm(fitGuidance.sizeAdvice)}</p>
              <p>{tm(fitGuidance.model)}</p>
            </div>
            <div>
              <p className="font-medium text-[var(--foreground)]">{t("Key fit notes")}</p>
              <ul className="mt-3 space-y-2">
                {fitGuidance.dimensions.map((dimension) => (
                  <li key={dimension} className="border-b border-[var(--border)] pb-2">{tm(dimension)}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        {active === "Details" ? (
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-[140px_1fr]">
            <dt className="font-medium text-[var(--foreground)]">{t("Description")}</dt>
            <dd>{copy.summary}</dd>
            {copy.productDetails ? (
              <>
                <dt className="font-medium text-[var(--foreground)]">{t("Product details")}</dt>
                <dd>{copy.productDetails}</dd>
              </>
            ) : null}
            {showFabric ? (
              <>
                <dt className="font-medium text-[var(--foreground)]">{t("Fabric")}</dt>
                <dd>{product.fabric}</dd>
              </>
            ) : null}
            {showCare ? (
              <>
                <dt className="font-medium text-[var(--foreground)]">{t("Care")}</dt>
                <dd>{product.care}</dd>
              </>
            ) : null}
            {copy.fabricCare ? (
              <>
                <dt className="font-medium text-[var(--foreground)]">{t("Fabric & care")}</dt>
                <dd>{copy.fabricCare}</dd>
              </>
            ) : null}
            {product.sku ? (
              <>
                <dt className="font-medium text-[var(--foreground)]">{t("Product code")}</dt>
                <dd>{product.sku}</dd>
              </>
            ) : null}
            {product.tags?.length ? (
              <>
                <dt className="font-medium text-[var(--foreground)]">{t("Tags")}</dt>
                <dd>{product.tags.map((tag) => tm(tag)).join(", ")}</dd>
              </>
            ) : null}
          </dl>
        ) : null}

        {active === "Delivery & Returns" ? (
          <ul className="space-y-2">
            <li>{t("Complimentary standard delivery on eligible orders over AED 300.")}</li>
            <li>{t("Delivery timing and available shipping methods are confirmed at checkout.")}</li>
            <li>{t("Eligible full-price items may be returned within 14 days in unworn condition with tags attached.")}</li>
            <li>{t("Final-sale and hygiene-restricted items are not eligible for return.")}</li>
          </ul>
        ) : null}
      </div>
    </section>
  );
}
