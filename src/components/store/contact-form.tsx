"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, CreditCard, PackageCheck, RefreshCcw, Shirt, Truck } from "lucide-react";
import Link from "next/link";
import { useLocalizedHref } from "@/lib/use-localized-href";
import { useUiText } from "@/lib/use-ui-text";

type ActiveOrder = { orderNumber: string; status: string };
const categories = [
  ["ORDER", "Order help", PackageCheck], ["DELIVERY", "Delivery", Truck], ["RETURN", "Return or exchange", RefreshCcw], ["PRODUCT", "Product and fit", Shirt], ["PAYMENT", "Payment", CreditCard],
] as const;
const fieldClass = "field";

export function ContactForm({ activeOrders, defaultName = "", defaultEmail = "", defaultCategory, defaultOrderNumber, product, source }: { activeOrders: ActiveOrder[]; defaultName?: string; defaultEmail?: string; defaultCategory?: string; defaultOrderNumber?: string; product?: string; source?: string }) {
  const validCategory = categories.some(([value]) => value === defaultCategory) ? defaultCategory! : "ORDER";
  const { t, tm, locale } = useUiText();
  const localize = useLocalizedHref();
  const [category, setCategory] = useState(validCategory);
  const [orderNumber, setOrderNumber] = useState(defaultOrderNumber ?? activeOrders[0]?.orderNumber ?? "");
  const [startedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; caseNumber?: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSubmitting(true); setResult(null);
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.get("name"), email: form.get("email"), category, subject: form.get("subject"), message: form.get("message"), orderNumber: orderNumber || undefined, website: form.get("website"), startedAt }) });
    const data = await response.json();
    setSubmitting(false);
    setResult({ ok: response.ok, message: tm(data.message, t("Unable to send request")), caseNumber: data.caseNumber });
    if (response.ok) event.currentTarget.reset();
  }

  if (result?.ok) return <div className="storefront-railed px-5 py-16 text-center sm:px-6" role="status"><CheckCircle2 className="mx-auto size-8 text-[var(--accent-text)]" /><h2 className="display-md mt-4">{t("Request received")}</h2><p className="mt-2 text-sm text-[var(--muted)]">{t("Reference {number}. A confirmation was sent by email.", { number: result.caseNumber ?? "" })}</p><button type="button" onClick={() => setResult(null)} className="storefront-action mt-6 min-h-10 px-2 text-sm font-medium underline underline-offset-4">{t("Send another request")}</button></div>;

  return <div className="mt-10 grid gap-10 lg:grid-cols-[300px_1fr]">
    <aside><p className="eyebrow eyebrow-muted">{t("What do you need help with?")}</p><div className="storefront-railed mt-4 divide-y divide-[var(--border)]">{categories.map(([value, label, Icon]) => <button key={value} type="button" onClick={() => setCategory(value)} aria-pressed={category === value} className={`storefront-action flex w-full items-center gap-3 px-4 py-4 text-start text-sm transition hover:text-[var(--foreground)] motion-reduce:transition-none ${category === value ? "font-medium" : "text-[var(--muted)]"}`}><Icon className="size-4" />{t(label)}</button>)}</div></aside>
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      {(source || product || defaultOrderNumber) ? <div className="storefront-railed bg-[var(--hover)] p-4 text-sm sm:col-span-2"><p className="font-medium">{t("We carried your details into this request")}</p><p className="mt-1 text-[var(--muted)]">{product ? `${t("Product: {product}.", { product })} ` : ""}{defaultOrderNumber ? `${t("Order: {number}.", { number: defaultOrderNumber })} ` : ""}{t("You can edit the fields below.")}</p></div> : null}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="grid gap-2 text-sm font-medium">{t("Name")}<input name="name" required minLength={2} defaultValue={defaultName} className={fieldClass} /></label>
      <label className="grid gap-2 text-sm font-medium">{t("Email")}<input name="email" type="email" required defaultValue={defaultEmail} suppressHydrationWarning className={fieldClass} /></label>
      <label className="grid gap-2 text-sm font-medium sm:col-span-2">{t("Related order")}<select value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} className={fieldClass}><option value="">{t("No order selected")}</option>{defaultOrderNumber && !activeOrders.some((order) => order.orderNumber === defaultOrderNumber) ? <option value={defaultOrderNumber}>{defaultOrderNumber} / {t("selected order")}</option> : null}{activeOrders.map((order) => <option key={order.orderNumber} value={order.orderNumber}>{order.orderNumber} / {tm(order.status)}</option>)}</select>{activeOrders.length ? <span className="text-xs font-normal text-[var(--muted)]">{t("Your active orders are listed automatically.")}</span> : null}</label>
      <label className="grid gap-2 text-sm font-medium sm:col-span-2">{t("Subject")}<input name="subject" required minLength={4} defaultValue={product ? t("Help with {product}", { product }) : defaultOrderNumber ? t("Help with order {number}", { number: defaultOrderNumber }) : ""} className={fieldClass} /></label>
      <label className="grid gap-2 text-sm font-medium sm:col-span-2">{t("How can we help?")}<textarea name="message" required minLength={20} rows={7} className="field" /></label>
      {result && !result.ok ? <p role="alert" className="text-sm text-[var(--sale)] sm:col-span-2">{result.message}</p> : null}
      <div className="storefront-railed p-4 text-xs leading-5 text-[var(--muted)] sm:col-span-2"><strong className="text-[var(--foreground)]">{t("Before you send:")}</strong> {t("our")} <Link href={localize("/faqs")} className="underline underline-offset-4">{t("FAQs")}</Link>{locale === "ar" ? "،" : ","} <Link href={localize("/shipping")} className="underline underline-offset-4">{t("delivery guide")}</Link>{locale === "ar" ? " أو " : ", and "}<Link href={localize("/returns")} className="underline underline-offset-4">{t("returns policy")}</Link>{locale === "ar" ? "" : " "}{t("may have an immediate answer. You can still contact us below.")}</div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2"><button disabled={submitting} className="btn btn-primary">{submitting ? t("Sending...") : t("Send request")}</button><span className="text-xs text-[var(--muted)]">{t("Typical reply: within one business day.")}</span></div>
    </form>
  </div>;
}
