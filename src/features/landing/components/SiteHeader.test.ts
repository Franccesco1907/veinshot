import { createElement, type AnchorHTMLAttributes, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { getContent } from "../content";
import { SiteHeader } from "./SiteHeader";

vi.mock("next/link", () => ({
  default: ({
    children,
    ...props
  }: AnchorHTMLAttributes<HTMLAnchorElement> & { children?: ReactNode }) =>
    createElement("a", { ...props, "data-client-navigation": "" }, children),
}));

const { brand, nav, cta } = getContent("en");

const render = (props: Partial<Parameters<typeof SiteHeader>[0]> = {}) =>
  renderToStaticMarkup(createElement(SiteHeader, { locale: "en", brand, nav, cta, ...props }));

describe("SiteHeader locale selector", () => {
  it("loads the other language from the server, so the proxy stores the choice", () => {
    const markup = render();
    const link = (href: string) => markup.match(new RegExp(`<a [^>]*href="${href}"[^>]*>`))?.[0];

    expect(link("/en")).toBeDefined();
    expect(link("/es")).toBeDefined();
    expect(link("/en")).not.toContain("data-client-navigation");
    expect(link("/es")).not.toContain("data-client-navigation");
  });

  it("names each language and keeps the visible label in the name", () => {
    const markup = render();

    expect(markup).toContain('aria-label="EN, English"');
    expect(markup).toContain('aria-label="ES, Español"');
  });

  it("marks the current language only", () => {
    const markup = render({ locale: "es" });

    expect(markup.match(/aria-current="true"/g)).toHaveLength(1);
    expect(markup).toMatch(/href="\/es"[^>]*aria-current="true"/);
  });
});

describe("SiteHeader navigation", () => {
  it("links to the sections of the same page by default", () => {
    expect(render()).toContain('href="#solutions"');
  });

  it("links back to the landing from any other page", () => {
    const markup = render({ sectionBase: "/es" });

    expect(markup).toContain('href="/es#solutions"');
    expect(markup).toContain('href="/es#contact"');
  });
});
