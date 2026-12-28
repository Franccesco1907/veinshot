import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";

import { locales } from "@/features/landing/content";

import Home from "./page";

const attributes = (markup: string, name: string) =>
  [...markup.matchAll(new RegExp(` ${name}="([^"]*)"`, "g"))].map(([, value]) => value);

it.each(locales)("points every link and label to exactly one element in %s", async (lang) => {
  const markup = renderToStaticMarkup(
    await Home({ params: Promise.resolve({ lang }), searchParams: Promise.resolve({}) }),
  );
  const ids = attributes(markup, "id");
  const links = attributes(markup, "href").filter((href) => href.startsWith("#"));
  const targets = [
    ...links.map((href) => href.slice(1)),
    ...attributes(markup, "aria-labelledby"),
  ];

  expect(links).not.toHaveLength(0);
  for (const target of targets) expect(ids.filter((id) => id === target)).toEqual([target]);
});
