import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const source = path.resolve(__dirname, "../src");

function components(folder: string): string[] {
  return readdirSync(folder).flatMap((name) => {
    const file = path.join(folder, name);
    return statSync(file).isDirectory() ? components(file) : name.endsWith(".tsx") ? [file] : [];
  });
}

describe("form submit buttons", () => {
  // The shared Button is type="button" unless told otherwise, so inside a form it silently does nothing.
  it("gives every shared Button inside a form an explicit type", () => {
    const missing = components(source).flatMap((file) => {
      const text = readFileSync(file, "utf8");
      if (!text.includes("@/components/ui/button")) return [];
      return [...text.matchAll(/<form\b[\s\S]*?<\/form>/g)].flatMap((form) =>
        [...form[0].matchAll(/<Button\b(?:[^>{]|\{[^}]*\})*>/g)]
          .filter((button) => !/\btype=/.test(button[0]))
          .map(() => path.relative(source, file)),
      );
    });
    expect(missing).toEqual([]);
  });
});
