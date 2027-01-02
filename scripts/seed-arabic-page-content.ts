import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { arabicPages } from "./arabic-page-content";

/** Adds missing Arabic information pages. Pages that already exist are left alone so admin edits survive. */
async function main() {
  const existing = await prisma.pageContent.findMany({ where: { locale: "ar" }, select: { slug: true } });
  const existingSlugs = new Set(existing.map((page) => page.slug));
  const missing = arabicPages.filter((page) => !existingSlugs.has(page.slug));
  for (const page of missing) {
    await prisma.pageContent.create({
      data: { ...page, body: "", blocks: JSON.stringify(page.blocks), status: "PUBLISHED", locale: "ar", publishedAt: new Date() },
    });
  }
  console.log(`Added ${missing.length} Arabic pages; left ${arabicPages.length - missing.length} existing pages unchanged.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
