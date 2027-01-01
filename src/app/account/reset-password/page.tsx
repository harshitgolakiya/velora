import type { Metadata } from "next";
import { AccountTokenAction } from "@/components/auth/account-token-action";
import { localizedMetadata } from "@/lib/page-text";

export function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({ title: "Reset password" }, { robots: { index: false, follow: false } });
}

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const token = (await searchParams).token ?? "";
  return <main className="storefront-container-compact py-12"><AccountTokenAction mode="reset" token={token} /></main>;
}
