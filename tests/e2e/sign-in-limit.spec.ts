import { expect, test } from "@playwright/test";

for (const { path, button, wrong, limited } of [
  {
    path: "/admin-login",
    button: "Sign in securely",
    wrong: "The email or password is incorrect.",
    limited: "Too many failed sign-in attempts. Wait 15 minutes, then try again.",
  },
  {
    path: "/ar/account",
    button: "تسجيل الدخول",
    wrong: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    limited: "محاولات تسجيل دخول فاشلة كثيرة جداً. انتظر 15 دقيقة ثم حاول مرة أخرى.",
  },
]) {
  test(`${path} says when the sign-in limit is reached`, async ({ page }) => {
    await page.goto(path);
    const form = page.locator("form").filter({ has: page.locator("input[type='password']") });
    const submit = form.getByRole("button", { name: button, exact: true });
    await form.locator("input[type='email']").fill(`limit-${Date.now()}-${Math.random().toString(36).slice(2)}@example.com`);
    await form.locator("input[type='password']").fill("WrongPassword123!");

    for (let attempt = 1; attempt <= 7; attempt += 1) {
      const response = page.waitForResponse((item) => item.url().includes("/api/auth/callback/credentials"));
      await submit.click();
      await response;
      await expect(submit).toBeEnabled();
      await expect(form.getByRole("alert")).toHaveText(attempt <= 6 ? wrong : limited);
    }
  });
}
