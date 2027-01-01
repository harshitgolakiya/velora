import type { Metadata } from "next";
import { headers } from "next/headers";
import { Host_Grotesk, Manrope, Oswald } from "next/font/google";
import { AppShell } from "@/components/app-shell";
import { DeferredRootEffects } from "@/components/store/deferred-root-effects";
import { getPublishedGlobalContent } from "@/lib/global-content-store";
import { dirForLocale, type Locale } from "@/lib/i18n";
import { localizedAlternates, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";
import { getPageText } from "@/lib/page-text";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
  display: "swap",
});

// Campaign headings only (hero, banner, collection titles).
const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: "700",
});

// Admin typeface. Not preloaded, so shoppers never download it.
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: false,
});

const themeInitScript = `
(() => {
  try {
    const savedTheme = window.localStorage.getItem("velora-theme");
    const preferredTheme = savedTheme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = preferredTheme;
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

const baseMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://velora.ae"),
  alternates: localizedAlternates("/"),
  title: {
    default: "Velora | Premium Activewear",
    template: "%s | Velora",
  },
  description: "Premium activewear for workouts, Pilates, yoga, tennis, active days, and everyday movement.",
  openGraph: {
    title: "Velora",
    description: "Premium activewear designed for training, studio sessions, active days, and everyday life.",
    type: "website",
    siteName: "Velora",
    locale: "en_AE",
    images: [
      {
        url: "/images/campaign/hero-courtyard.webp",
        width: 1440,
        height: 900,
        alt: "Velora premium activewear campaign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Velora | Premium Activewear",
    description: "Premium activewear for workouts, studio sessions, active days, and everyday movement.",
    images: ["/images/campaign/hero-courtyard.webp"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getPageText();
  return {
    ...baseMetadata,
    title: { default: t("Velora | Premium Activewear"), template: "%s | Velora" },
    description: t("Premium activewear for workouts, Pilates, yoga, tennis, active days, and everyday movement."),
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = ((await headers()).get("x-velora-locale") === "ar" ? "ar" : "en") satisfies Locale;
  const globalContent = await getPublishedGlobalContent();

  return (
    <html lang={locale} dir={dirForLocale(locale)} suppressHydrationWarning data-theme="light" data-scroll-behavior="smooth" className={`${hostGrotesk.variable} ${oswald.variable} ${manrope.variable}`}>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd(), websiteJsonLd()]) }}
        />
        <DeferredRootEffects />
        <AppShell globalContent={globalContent}>{children}</AppShell>
      </body>
    </html>
  );
}
