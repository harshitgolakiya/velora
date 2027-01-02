import { notFound, redirect } from "next/navigation";
import { ContentBlockRenderer } from "@/components/store/content-block-renderer";
import { getAdminAccess } from "@/lib/admin-permissions";
import { mapPageContent } from "@/lib/content-cms";
import { prisma } from "@/lib/prisma";

export default async function AdminContentPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const access = await getAdminAccess();
  const { id } = await params;
  if (!access) redirect(`/admin-login?callbackUrl=/admin/content/${id}/preview`);
  const row = await prisma.pageContent.findUnique({ where: { id } });
  if (!row) notFound();
  const page = mapPageContent(row);
  return <div className="mx-auto max-w-360 px-4 py-8 sm:px-6 lg:px-8"><h1 className="mb-8 border border-[var(--accent)] bg-[var(--surface)] p-3 text-center text-xs font-semibold uppercase tracking-[0.12em]">Preview · {page.status} · not public</h1><div lang={page.locale} dir={page.locale === "ar" ? "rtl" : "ltr"}><ContentBlockRenderer blocks={page.blocks} locale={page.locale === "ar" ? "ar" : "en"} /></div></div>;
}
