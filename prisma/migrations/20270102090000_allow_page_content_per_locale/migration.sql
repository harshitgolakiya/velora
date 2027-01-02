-- DropIndex
DROP INDEX "PageContent_slug_key";

-- CreateIndex
CREATE UNIQUE INDEX "PageContent_slug_locale_key" ON "PageContent"("slug", "locale");
