import { describe, expect, it } from "vitest";

import { getContent, locales } from "./index";

describe.each(locales)("landing content in %s", (locale) => {
  const content = getContent(locale);

  it("shows the projects in the order they will be finished", () => {
    expect(content.work.projects.map(({ id }) => id)).toEqual([
      "tcaps",
      "chatbot",
      "visa",
      "novaris",
      "ruvia",
    ]);
  });

  it("states that the visa service is not affiliated with the government", () => {
    expect(content.work.note).toMatch(/sin relación con el gobierno|not affiliated with the U\.S\. government/);
  });

  it("credits the team behind the chatbot", () => {
    expect(content.work.projects.find(({ id }) => id === "chatbot")?.stage).toContain("AnyoneAI");
  });

  it("covers the same solutions, steps and questions as the other language", () => {
    const en = getContent("en");

    expect(content.solutions.items.map(({ id }) => id)).toEqual(
      en.solutions.items.map(({ id }) => id),
    );
    expect(content.process.steps).toHaveLength(en.process.steps.length);
    expect(content.questions.items).toHaveLength(en.questions.items.length);
  });
});
