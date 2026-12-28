import { describe, expect, it } from "vitest";

import { getExplicitLocale, getPreferredLocale } from "./routing";

// The order of the sources (URL, cookie, header) is covered in `src/proxy.test.ts`.
describe("getPreferredLocale", () => {
  it("respects quality weights among supported languages", () => {
    expect(getPreferredLocale("es;q=0.4,en-GB;q=0.9")).toBe("en");
  });

  it.each(["es;q=broken", "es--MX"])("ignores the malformed header %s", (acceptLanguage) => {
    expect(getPreferredLocale(acceptLanguage)).toBeNull();
  });
});

describe("getExplicitLocale", () => {
  it.each([
    ["/es/work", "es"],
    ["/essay", null],
  ])("reads only a complete leading locale segment from %s", (pathname, expected) => {
    expect(getExplicitLocale(pathname)).toBe(expected);
  });
});
