import { expect, test } from "@playwright/test";

// Holding back the script files keeps the page in the state people see before it finishes loading.
test.beforeEach(async ({ page }) => {
  await page.route("**/_next/static/**/*.js*", (route) => route.abort());
});

for (const { path, button } of [
  { path: "/admin-login", button: "Sign in securely" },
  { path: "/account", button: "Sign in" },
  { path: "/account/reset-password?token=example", button: "Update password" },
]) {
  test(`${path} never puts a password in the address`, async ({ page }) => {
    await page.goto(path);
    const form = page.locator("form").filter({ has: page.locator("input[type='password']") });
    await expect(form).toHaveAttribute("method", "post");
    await expect(form.getByRole("button", { name: button, exact: true })).toBeDisabled();

    const email = form.locator("input[type='email']");
    if (await email.count()) await email.fill("someone@example.com");
    for (const input of await form.locator("input[type='password']").all()) await input.fill("secret-password");
    await form.locator("input[type='password']").last().press("Enter");
    await page.waitForTimeout(500);
    expect(page.url()).not.toContain("secret-password");
  });
}
