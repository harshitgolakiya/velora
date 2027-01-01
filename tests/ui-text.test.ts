import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { translateMessage, translateText } from "../src/lib/ui-text";

const arabicLetters = /[\u0600-\u06FF]/;
const api = path.resolve(__dirname, "../src/app/api");
const shopperRoutes = ["account", "auth", "cart", "checkout", "contact", "coupons", "gift-cards", "newsletter", "orders", "product-alerts", "products", "reviews"];
// Written to the activity log or replaced by the page before a shopper sees them.
const internalMessages = new Set([
  "Customer confirmed account deletion.",
  "Deletion workflow started.",
  "Customer account anonymized and related customer-owned records removed or detached.",
  "Customer downloaded account data export.",
  "Customer updated review during edit window",
  "Invalid session revoke payload",
  "Invalid cart payload",
  "Reason is not valid for this request type",
  "Replacement variants are only valid for exchanges",
]);

function routeFiles(folder: string): string[] {
  return readdirSync(folder).flatMap((name) => {
    const file = path.join(folder, name);
    return statSync(file).isDirectory() ? routeFiles(file) : name === "route.ts" ? [file] : [];
  });
}

describe("storefront text", () => {
  it("leaves English untouched and fills in values", () => {
    expect(translateText("en", "View {count} products", { count: 18 })).toBe("View 18 products");
    expect(translateText("ar", "View {count} products", { count: 18 })).toBe("عرض المنتجات (18)");
    expect(translateMessage("en", "Anything at all", "fallback")).toBe("Anything at all");
  });

  it("translates statuses, colours and messages with values", () => {
    expect(translateMessage("ar", "PICKUP_SCHEDULED")).toBe("تم تحديد موعد الاستلام");
    expect(translateMessage("ar", "Espresso")).toMatch(arabicLetters);
    expect(translateMessage("ar", "Add AED 20.00 more to use VELORA20")).toBe("أضف 20.00 درهم لاستخدام الكوبون VELORA20");
    expect(translateMessage("ar", "Available sizes: XS, S. Choose your usual size; size down for a closer waist fit.")).toMatch(/^المقاسات المتاحة: XS, S\. اختر/);
  });

  it("uses the Arabic fallback for an unknown message and keeps unknown names", () => {
    expect(translateMessage("ar", "Unexpected provider failure", "تعذر الحفظ")).toBe("تعذر الحفظ");
    expect(translateMessage("ar", "Aramex")).toBe("Aramex");
    expect(translateMessage("ar", undefined, "تعذر الحفظ")).toBe("تعذر الحفظ");
  });

  it("has Arabic for every message shopper routes can return", () => {
    const missing = shopperRoutes.flatMap((route) => routeFiles(path.join(api, route))).flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(/\b(?:message|error):\s*"([^"]+)"/g)]
        .map((match) => match[1])
        .filter((message) => !internalMessages.has(message) && !arabicLetters.test(translateMessage("ar", message)))
        .map((message) => `${path.relative(api, file)}: ${message}`),
    );
    expect(missing).toEqual([]);
  });
});
