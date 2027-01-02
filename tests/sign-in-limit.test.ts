import bcrypt from "bcryptjs";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { findUnique } = vi.hoisted(() => ({ findUnique: vi.fn() }));

vi.mock("@/lib/prisma", () => ({ prisma: { user: { findUnique } } }));

import { authOptions } from "@/lib/auth";
import { clearAuthRateLimits, SIGN_IN_LIMIT_ERROR } from "@/lib/auth-rate-limit";

const PASSWORD = "VeloraAdmin123!";
const WRONG_PASSWORD = "VeloraWrong123!";

const { authorize } = (authOptions.providers[0] as unknown as {
  options: { authorize: (credentials: { email: string; password: string }) => Promise<{ id: string } | null> };
}).options;

const signIn = (password: string, email = "admin@example.com") => authorize({ email, password });

describe("sign-in limit", () => {
  beforeEach(async () => {
    clearAuthRateLimits();
    findUnique.mockResolvedValue({
      id: "user-1",
      email: "admin@example.com",
      name: "Admin",
      role: "ADMIN",
      passwordHash: await bcrypt.hash(PASSWORD, 4),
      emailVerifiedAt: new Date(),
      deletedAt: null,
    });
  });

  it("does not count successful sign-ins", async () => {
    for (let index = 0; index < 10; index += 1) {
      await expect(signIn(PASSWORD)).resolves.toMatchObject({ id: "user-1" });
    }
  });

  it("refuses further tries after six failures, for that email only", async () => {
    for (let index = 0; index < 6; index += 1) await expect(signIn(WRONG_PASSWORD)).resolves.toBeNull();
    await expect(signIn(PASSWORD)).rejects.toThrow(SIGN_IN_LIMIT_ERROR);
    await expect(signIn(PASSWORD, "other@example.com")).resolves.toMatchObject({ id: "user-1" });
  });

  it("starts counting again after a successful sign-in", async () => {
    for (let round = 0; round < 2; round += 1) {
      for (let index = 0; index < 5; index += 1) await expect(signIn(WRONG_PASSWORD)).resolves.toBeNull();
      await expect(signIn(PASSWORD)).resolves.toMatchObject({ id: "user-1" });
    }
  });

  it("allows sign-in again once 15 minutes have passed", async () => {
    for (let index = 0; index < 7; index += 1) await signIn(WRONG_PASSWORD).catch(() => null);
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 15 * 60 * 1000 + 1);
    await expect(signIn(PASSWORD)).resolves.toMatchObject({ id: "user-1" });
    vi.restoreAllMocks();
  });

  it("holds the limit when guesses arrive at the same time", async () => {
    const results = await Promise.allSettled(Array.from({ length: 20 }, () => signIn(WRONG_PASSWORD)));
    expect(results.filter((result) => result.status === "fulfilled")).toHaveLength(6);
  });
});
