import { describe, expect, it } from "vitest";
import { getPageContentMetadata, getPublishedPageContent, pageContentInputSchema, parseContentBlocks } from "@/lib/content-cms";
import { prisma } from "@/lib/prisma";
import { arabicPages } from "../scripts/arabic-page-content";

const requiredSupportSlugs = [
  "shipping",
  "returns",
  "contact",
  "faqs",
  "privacy",
  "terms",
  "size-guide",
  "care-guide",
  "fabric-guide",
] as const;

describe("admin-backed support content pages", () => {
  it("publishes every required support, legal, and guide page with blocks and SEO fields", async () => {
    const pages = await prisma.pageContent.findMany({
      where: { slug: { in: [...requiredSupportSlugs] }, locale: "en" },
      select: {
        slug: true,
        status: true,
        blocks: true,
        seoTitle: true,
        seoDescription: true,
      },
    });
    const bySlug = new Map(pages.map((page) => [page.slug, page]));

    for (const slug of requiredSupportSlugs) {
      const page = bySlug.get(slug);
      expect(page, `${slug} should exist as PageContent`).toBeDefined();
      expect(page?.status, `${slug} should be published`).toBe("PUBLISHED");
      expect(parseContentBlocks(page?.blocks ?? "[]").length, `${slug} should have renderable blocks`).toBeGreaterThan(0);
      expect(page?.seoTitle, `${slug} should have an admin SEO title`).toBeTruthy();
      expect(page?.seoDescription, `${slug} should have an admin SEO description`).toBeTruthy();
    }
  });

  it("offers every information page in Arabic with the same sections as the English", async () => {
    for (const slug of ["story", ...requiredSupportSlugs]) {
      const [english, arabic] = await Promise.all([getPublishedPageContent(slug, "en"), getPublishedPageContent(slug, "ar")]);
      expect(arabic?.locale, `${slug} should be published in Arabic`).toBe("ar");
      expect(arabic?.blocks.map((block) => block.id)).toEqual(english?.blocks.map((block) => block.id));
    }
  });

  it("ships Arabic pages that the admin can save", () => {
    for (const page of arabicPages) {
      const result = pageContentInputSchema.safeParse({ ...page, locale: "ar", status: "PUBLISHED" });
      expect(result.success, `${page.slug}: ${result.error?.message}`).toBe(true);
    }
  });

  it("falls back to English for a page without an Arabic version", async () => {
    const slug = "translation-fallback-test";
    await prisma.pageContent.deleteMany({ where: { slug } });
    try {
      await prisma.pageContent.create({ data: { slug, title: "English only", body: "", status: "PUBLISHED", locale: "en" } });
      await prisma.pageContent.create({ data: { slug, title: "مسودة", body: "", status: "DRAFT", locale: "ar" } });
      expect((await getPublishedPageContent(slug, "ar"))?.title).toBe("English only");
      await prisma.pageContent.updateMany({ where: { slug, locale: "ar" }, data: { status: "PUBLISHED" } });
      expect((await getPublishedPageContent(slug, "ar"))?.title).toBe("مسودة");
      expect((await getPublishedPageContent(slug, "en"))?.title).toBe("English only");
    } finally {
      await prisma.pageContent.deleteMany({ where: { slug } });
    }
  });

  it("uses admin SEO fields for content-page metadata", async () => {
    const metadata = await getPageContentMetadata({
      slug: "shipping",
      path: "/shipping",
      title: "Fallback shipping title",
      description: "Fallback shipping description",
      locale: "en",
    });

    expect(metadata.title).toBe("Shipping");
    expect(metadata.description).toBe("Delivery options, fees, tracking, and dispatch guidance.");
    expect(metadata.alternates).toBeDefined();
    expect(metadata.openGraph).toMatchObject({
      title: "Shipping",
      description: "Delivery options, fees, tracking, and dispatch guidance.",
    });
  });
});
