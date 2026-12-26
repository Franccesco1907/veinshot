import { describe, expect, it } from "vitest";

import { gaugeProgress, runsDown } from "./gauge";

const across = [
  { x: 100, y: 1000, angle: 0 },
  { x: 700, y: 1000, angle: 0 },
];
const down = [
  { x: 40, y: 1000, angle: 90 },
  { x: 40, y: 1800, angle: 90 },
];

describe("gauge", () => {
  it("knows its direction from its points", () => {
    expect(runsDown(across)).toBe(false);
    expect(runsDown(down)).toBe(true);
  });

  it("is empty until it enters the viewport and full once it has gone up through it", () => {
    for (const nodes of [across, down]) {
      expect(gaugeProgress(nodes, 0, 900)).toBe(0);
      expect(gaugeProgress(nodes, -1700, 900)).toBe(1);
    }
  });

  it("fills a vertical gauge down to the reading line", () => {
    const viewport = 1000;
    const readingLine = viewport * 0.72;
    const rootTop = readingLine - (down[0].y + down[1].y) / 2;

    expect(gaugeProgress(down, rootTop, viewport)).toBeCloseTo(0.5);
  });
});
