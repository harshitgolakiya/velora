import { expect, test, type Page } from "@playwright/test";

const storageKey = "velora-consent-v1";

async function openWithBar(page: Page, path: string) {
  await page.goto(path);
  const bar = page.getByRole("region", { name: "Privacy choices" });
  // The prompt waits about six seconds after the page settles.
  await expect(bar).toBeVisible({ timeout: 15_000 });
  return bar;
}

function storedChoice(page: Page) {
  return page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), storageKey);
}

test.describe("privacy choices bar", () => {
  test("appears on screen and rejecting turns optional tracking off", async ({ page }) => {
    const bar = await openWithBar(page, "/faqs");
    // toBeVisible ignores opacity and off-screen transforms, which is how this bar was once hidden.
    await expect(bar).toHaveCSS("opacity", "1");
    await expect(bar).toBeInViewport({ ratio: 0.99 });
    expect(await storedChoice(page)).toBeNull();

    await bar.getByRole("button", { name: "Reject" }).click();
    await expect(bar).toHaveCount(0);
    expect(await storedChoice(page)).toMatchObject({ analytics: false, marketing: false, preferences: false });
  });

  test("accepting is remembered after a reload", async ({ page }) => {
    const bar = await openWithBar(page, "/faqs");
    await bar.getByRole("button", { name: "Accept" }).click();
    await expect(bar).toHaveCount(0);
    expect(await storedChoice(page)).toMatchObject({ analytics: true, marketing: true, preferences: true });

    await page.reload();
    await page.waitForTimeout(9_000);
    await expect(bar).toHaveCount(0);
  });

  test("customizing saves only the chosen categories", async ({ page }) => {
    const bar = await openWithBar(page, "/faqs");
    await bar.getByRole("button", { name: "Customize" }).click();
    const dialog = page.getByRole("dialog", { name: "Privacy preferences" });
    await dialog.getByRole("checkbox", { name: /analytics/i }).check();
    await dialog.getByRole("button", { name: "Save choices" }).click();
    await expect(bar).toHaveCount(0);
    expect(await storedChoice(page)).toMatchObject({ analytics: true, marketing: false });
  });

  test("Arabic pages show the bar and preferences in Arabic", async ({ page }) => {
    await page.goto("/ar/faqs");
    const bar = page.getByRole("region", { name: "خيارات الخصوصية" });
    await expect(bar).toBeVisible({ timeout: 15_000 });
    await expect(bar).not.toContainText(/privacy|accept|reject|customize/i);
    await bar.getByRole("button", { name: "تخصيص" }).click();
    const dialog = page.getByRole("dialog", { name: "تفضيلات الخصوصية" });
    await expect(dialog).toBeVisible();
    await expect(dialog).not.toContainText(/necessary|save|optional/i);
  });

  test("the footer link reopens saved choices and withdrawing reloads the page", async ({ page }) => {
    const bar = await openWithBar(page, "/faqs");
    await bar.getByRole("button", { name: "Accept" }).click();
    await expect(bar).toHaveCount(0);

    const link = page.getByRole("contentinfo").getByRole("button", { name: "Privacy choices" });
    await link.click();
    const dialog = page.getByRole("dialog", { name: "Privacy preferences" });
    await expect(dialog.getByRole("checkbox", { name: /analytics/i })).toBeChecked();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    expect(await storedChoice(page)).toMatchObject({ analytics: true });

    await link.click();
    const reloaded = page.waitForEvent("load");
    await dialog.getByRole("button", { name: "Reject optional" }).click();
    await reloaded;
    expect(await storedChoice(page)).toMatchObject({ analytics: false, marketing: false });
  });

  test("stays out of the admin area", async ({ page }) => {
    await page.goto("/admin-login");
    await page.waitForTimeout(9_000);
    await expect(page.getByRole("region", { name: "Privacy choices" })).toHaveCount(0);
  });
});
