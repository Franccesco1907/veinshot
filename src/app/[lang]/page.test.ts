import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { locales } from "@/features/landing/content";

import Home from "./page";

const attributes = (markup: string, name: string) =>
  [...markup.matchAll(new RegExp(` ${name}="([^"]*)"`, "g"))].map(([, value]) => value);

describe.each(locales)("landing page in %s", async (lang) => {
  const markup = renderToStaticMarkup(
    await Home({ params: Promise.resolve({ lang }), searchParams: Promise.resolve({}) }),
  );
  const ids = attributes(markup, "id");

  it("links only to sections it renders", () => {
    const targets = attributes(markup, "href").filter((href) => href.startsWith("#"));

    expect(targets.length).toBeGreaterThan(0);
    for (const target of targets) expect(ids).toContain(target.slice(1));
  });

  it("labels every section with a heading that exists", () => {
    for (const label of attributes(markup, "aria-labelledby")) expect(ids).toContain(label);
  });

  it("does not repeat an id", () => {
    expect(new Set(ids).size).toBe(ids.length);
  });
});
