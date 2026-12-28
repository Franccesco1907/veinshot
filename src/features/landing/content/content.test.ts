import { describe, expect, it } from "vitest";

import type { LandingContent } from "../types";
import { getContent, locales } from "./index";

describe("landing content", () => {
  it.each(locales)("keeps the visa disclaimer and the chatbot credit in %s", (locale) => {
    const { work } = getContent(locale);

    expect(work.note).toMatch(
      /sin relación con el gobierno|not affiliated with the U\.S\. government/,
    );
    expect(work.projects.find(({ id }) => id === "chatbot")?.stage).toContain("AnyoneAI");
  });

  it("has the same projects, solutions, steps and questions in both languages", () => {
    const outline = ({ work, solutions, process, questions }: LandingContent) => ({
      projects: work.projects.map(({ id }) => id),
      solutions: solutions.items.map(({ id }) => id),
      steps: process.steps.length,
      questions: questions.items.length,
    });

    expect(outline(getContent("es"))).toEqual(outline(getContent("en")));
  });
});
