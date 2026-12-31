"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { catalogCopy, localeFromPathname } from "@/lib/i18n";
import { useLocalizedHref } from "@/lib/use-localized-href";

export function ProductScroller({
  title,
  ctaHref,
  ctaLabel,
  children,
}: {
  title: string;
  ctaHref: string;
  ctaLabel: string;
  children: ReactNode;
}) {
  const locale = localeFromPathname(usePathname());
  const copy = catalogCopy[locale];
  const localize = useLocalizedHref();
  const rtl = locale === "ar";
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    direction: rtl ? "rtl" : "ltr",
    containScroll: "trimSnaps",
    dragFree: true,
    duration: 24,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [progress, setProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setProgress(Math.max(0, Math.min(1, emblaApi.scrollProgress())));
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const frame = window.requestAnimationFrame(updateScrollState);
    emblaApi.on("select", updateScrollState).on("scroll", updateScrollState).on("reInit", updateScrollState);
    return () => {
      window.cancelAnimationFrame(frame);
      emblaApi.off("select", updateScrollState).off("scroll", updateScrollState).off("reInit", updateScrollState);
    };
  }, [emblaApi, updateScrollState]);

  useEffect(() => {
    if (!emblaApi) return;
    const frame = window.requestAnimationFrame(() => {
      emblaApi.reInit();
      updateScrollState();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [children, emblaApi, updateScrollState]);

  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;

  return (
    <div>
      <div className="section-head">
        <h2 className="display-lg max-w-2xl">{title}</h2>
        <div className="flex flex-wrap items-center">
          <Link href={localize(ctaHref)} className="btn btn-link btn-sm me-auto lg:me-4">
            {ctaLabel}
          </Link>
          <button type="button" aria-label={copy.previousProducts} onClick={() => emblaApi?.scrollPrev()} disabled={!canScrollPrev} className="btn btn-ghost btn-icon">
            <PrevIcon className="size-5 stroke-[1.5]" />
          </button>
          <button type="button" aria-label={copy.nextProducts} onClick={() => emblaApi?.scrollNext()} disabled={!canScrollNext} className="btn btn-ghost btn-icon">
            <NextIcon className="size-5 stroke-[1.5]" />
          </button>
        </div>
      </div>
      <div ref={emblaRef} className="homepage-product-grid overflow-hidden" data-testid="product-carousel-viewport">
        <div className="homepage-product-track flex cursor-grab gap-1 active:cursor-grabbing">{children}</div>
      </div>
      <div className="mt-6 h-px bg-[var(--border)]" aria-hidden="true">
        <div className="h-px bg-[var(--foreground)] transition-[width] duration-300" style={{ width: `${Math.max(0.18, progress) * 100}%` }} />
      </div>
    </div>
  );
}
