"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useUiText } from "@/lib/use-ui-text";
import { useLocalizedHref } from "@/lib/use-localized-href";
import { usePageReady } from "@/lib/use-page-ready";

export function AccountTokenAction({ mode, token }: { mode: "verify" | "reset"; token: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(mode === "verify" ? "loading" : "idle");
  const [message, setMessage] = useState<string>(mode === "verify" ? "Verifying your email address..." : "");
  const { t, tm } = useUiText();
  const pageReady = usePageReady();
  const localize = useLocalizedHref();

  useEffect(() => {
    if (mode !== "verify") return;
    let active = true;
    void fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (response) => ({ response, body: await response.json() }))
      .then(({ response, body }) => {
        if (!active) return;
        setStatus(response.ok ? "success" : "error");
        setMessage(response.ok ? "Your email is verified. You can now sign in." : body.message ?? "Unable to verify this email.");
      })
      .catch(() => {
        if (active) {
          setStatus("error");
          setMessage("Unable to verify this email right now.");
        }
      });
    return () => {
      active = false;
    };
  }, [mode, token]);

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    const confirmation = String(data.get("confirmation") ?? "");
    if (password !== confirmation) {
      setStatus("error");
      setMessage("The passwords do not match.");
      return;
    }

    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    const body = await response.json();
    setStatus(response.ok ? "success" : "error");
    setMessage(response.ok ? "Your password has been updated. You can now sign in." : body.message ?? "Unable to reset your password.");
  }

  return (
    <div className="card mx-auto max-w-lg p-5 sm:p-6">
      <p className="eyebrow eyebrow-muted">{t("Account security")}</p>
      <h1 className="display-md mt-3">{mode === "verify" ? t("Email verification") : t("Choose a new password")}</h1>
      {mode === "reset" && status !== "success" ? (
        <form method="post" onSubmit={resetPassword} className="mt-6 grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            {t("New password")}
            <input required name="password" type="password" autoComplete="new-password" className="storefront-action h-12 border border-[var(--border)] bg-[var(--background)] px-4 outline-none transition focus:border-[var(--accent)] motion-reduce:transition-none" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            {t("Confirm new password")}
            <input required name="confirmation" type="password" autoComplete="new-password" className="storefront-action h-12 border border-[var(--border)] bg-[var(--background)] px-4 outline-none transition focus:border-[var(--accent)] motion-reduce:transition-none" />
          </label>
          <p className="text-xs leading-5 text-[var(--muted)]">{t("Use 12+ characters with uppercase, lowercase, number, and symbol.")}</p>
          <button disabled={!pageReady || status === "loading"} className="btn btn-primary">
            {status === "loading" ? t("Updating") : t("Update password")}
          </button>
        </form>
      ) : null}
      {message ? <p role="status" className={`mt-6 text-sm leading-6 ${status === "error" ? "text-[var(--sale)]" : "text-[var(--muted)]"}`}>{tm(message)}</p> : null}
      {status === "success" ? <Link href={localize("/account")} className="btn btn-primary mt-6">{t("Go to sign in")}</Link> : null}
    </div>
  );
}
