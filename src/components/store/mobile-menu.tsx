"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { Heart, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/store/language-switcher";
import { categoryLabel, collectionLabel, type Locale } from "@/lib/i18n-shell";
import { cn } from "@/lib/utils";
import { translateText, type UiText } from "@/lib/ui-text";

const navCategories = ["Tops", "Sports Bras", "Jackets", "Leggings", "Accessories"];

const categoryImages: Record<string, string> = {
  Tops: "/images/campaign/tank-oat-front.webp",
  "Sports Bras": "/images/campaign/bra-sage-front.webp",
  Jackets: "/images/campaign/jacket-stone-zip.webp",
  Leggings: "/images/campaign/legging-sage-back.webp",
  Accessories: "/images/campaign/accessories-still.webp",
};

const navCollections = [
  { slug: "pilates-studio", name: "Pilates", href: "/collections/pilates-studio" },
  { slug: "court-club", name: "Tennis", href: "/collections/court-club" },
  { slug: "everyday-motion", name: "Everyday", href: "/collections/everyday-motion" },
];

type MobileMenuCopy = {
  search: string;
  account: string;
  wishlist: string;
  cart: string;
  language: string;
  categories: string;
  collections: string;
  clientServices: string;
};

export function MobileMenu({
  open,
  onOpenChange,
  nav,
  serviceLinks,
  locale,
  copy,
  localize,
  isActive,
  wishlistCount,
  cartCount,
  openSearch,
  openCart,
  openAccount,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nav: Array<{ href: string; label: string }>;
  serviceLinks: Array<{ href: string; label: string }>;
  locale: Locale;
  copy: MobileMenuCopy;
  localize: (href: string) => string;
  isActive: (href: string) => boolean;
  wishlistCount: number;
  cartCount: number;
  openSearch: () => void;
  openCart: () => void;
  openAccount: () => void;
}) {
  const t = (text: UiText) => translateText(locale, text);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="storefront-overlay fixed inset-0 z-[110] bg-[var(--scrim)] xl:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          className="storefront-drawer-full fixed inset-0 z-[110] overflow-y-auto bg-[var(--background)] px-5 pb-8 text-[var(--foreground)] outline-none sm:px-8 xl:hidden"
        >
          <div className="sticky top-0 z-10 -mx-5 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8">
            <Dialog.Title asChild>
              <Link href={localize("/")} className="storefront-wordmark">Velora</Link>
            </Dialog.Title>
            <Dialog.Close aria-label={t("Close menu")} className="btn btn-ghost btn-icon -me-3">
              <X className="size-5 stroke-[1.5]" />
            </Dialog.Close>
          </div>
          <nav className="storefront-stagger mt-4 flex flex-col text-[1.875rem] leading-none tracking-[-0.025em]" aria-label={t("Primary mobile navigation")}>
            {nav.map((item) => (
              <Dialog.Close key={item.label} asChild>
                <Link
                  href={localize(item.href)}
                  aria-current={item.href !== "/shop?sort=latest" && isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center",
                    item.href !== "/shop?sort=latest" && isActive(item.href) && "underline decoration-1 underline-offset-8",
                  )}
                >
                  {item.label}
                </Link>
              </Dialog.Close>
            ))}
          </nav>
          <div className="mt-6 grid grid-cols-4 border-y border-[var(--border)] text-center text-xs">
            <Dialog.Close asChild>
              <button
                type="button"
                onClick={() => window.requestAnimationFrame(openSearch)}
                className="flex min-h-[4.25rem] flex-col items-center justify-center gap-1.5"
              >
                <Search className="size-4" />
                {copy.search}
              </button>
            </Dialog.Close>
            <Dialog.Close asChild>
              <button
                type="button"
                onClick={() => window.requestAnimationFrame(openAccount)}
                className="flex min-h-[4.25rem] flex-col items-center justify-center gap-1.5"
              >
                <UserRound className="size-4" />
                {copy.account}
              </button>
            </Dialog.Close>
            <Dialog.Close asChild>
              <Link href={localize("/account/wishlist")} className="flex min-h-[4.25rem] flex-col items-center justify-center gap-1.5">
                <span className="relative grid size-5 place-items-center">
                  <Heart className="size-4" />
                  {wishlistCount ? <span className="storefront-count-badge storefront-header-badge absolute">{wishlistCount}</span> : null}
                </span>
                {copy.wishlist}
              </Link>
            </Dialog.Close>
            <Dialog.Close asChild>
              <button
                type="button"
                onClick={() => window.requestAnimationFrame(openCart)}
                className="flex min-h-[4.25rem] flex-col items-center justify-center gap-1.5"
              >
                <span className="relative grid size-5 place-items-center">
                  <ShoppingBag className="size-4" />
                  {cartCount ? <span className="storefront-count-badge storefront-header-badge absolute">{cartCount}</span> : null}
                </span>
                {copy.cart}
              </button>
            </Dialog.Close>
          </div>
          <div>
            <div className="flex min-h-14 items-center justify-between gap-3 border-b border-[var(--border)] text-sm">
              <span className="shrink-0 text-[var(--muted)]" aria-label={copy.language}>{copy.language}</span>
              <LanguageSwitcher className="-me-2 min-h-10 justify-end gap-1.5 whitespace-nowrap px-2" />
            </div>
          </div>
          <div className="mt-8">
            <p className="eyebrow eyebrow-muted">{copy.categories}</p>
            <div className="-mx-5 mt-4 flex snap-x scroll-px-5 gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8">
              {navCategories.map((category) => (
                <Dialog.Close key={category} asChild>
                  <Link href={localize(`/shop?category=${encodeURIComponent(category)}`)} className="w-32 shrink-0 snap-start text-sm font-medium">
                    <span className="relative mb-2 block aspect-[4/5] overflow-hidden bg-[var(--card)]">
                      <Image src={categoryImages[category]} alt="" fill sizes="128px" className="object-cover" />
                    </span>
                    {categoryLabel(locale, category)}
                  </Link>
                </Dialog.Close>
              ))}
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <p className="eyebrow eyebrow-muted">{copy.collections}</p>
              <div className="mt-3 grid gap-1 text-sm">
                {navCollections.map((collection) => (
                  <Dialog.Close key={collection.slug} asChild>
                    <Link href={localize(collection.href)} className="flex min-h-10 items-center underline-offset-4 hover:underline">
                      {collectionLabel(locale, collection.slug, collection.name)}
                    </Link>
                  </Dialog.Close>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow eyebrow-muted">{copy.clientServices}</p>
              <div className="mt-3 grid gap-1 text-sm">
                {serviceLinks.map((item) => (
                  <Dialog.Close key={item.href} asChild>
                    <Link href={localize(item.href)} className="flex min-h-10 items-center underline-offset-4 hover:underline">
                      {item.label}
                    </Link>
                  </Dialog.Close>
                ))}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
