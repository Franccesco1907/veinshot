import { describe, expect, it } from "vitest";

import {
  curveBetween,
  curvesThrough,
  ribbonFrom,
  sampleCurves,
  toPath,
  trunkWidth,
} from "./geometry";

const down = { x: 0, y: 0, angle: 90 };
const right = { x: 0, y: 0, angle: 0 };

describe("vein geometry", () => {
  it("leaves and arrives in the direction of each anchor", () => {
    const { start, startHandle, endHandle, end } = curveBetween(down, { x: 200, y: 100, angle: 0 });

    expect(startHandle.x).toBeCloseTo(start.x);
    expect(startHandle.y).toBeGreaterThan(start.y);
    expect(endHandle.y).toBeCloseTo(end.y);
    expect(endHandle.x).toBeLessThan(end.x);
  });

  it("keeps counting distance from the given offset", () => {
    const samples = sampleCurves(curvesThrough([right, { x: 100, y: 0, angle: 0 }]), 10, 500);

    expect(samples[0].distance).toBe(500);
    expect(samples.at(-1)?.distance).toBeCloseTo(600, 1);
  });

  it("survives two anchors on the same spot", () => {
    const path = toPath(curvesThrough([down, down]));

    expect(path).not.toContain("NaN");
  });

  it("draws an outline as wide as asked, with a rounded end only where it is open", () => {
    const samples = sampleCurves(curvesThrough([right, { x: 100, y: 0, angle: 0 }]), 50);
    const { body, highlight } = ribbonFrom(samples, () => 20);

    expect(body.startsWith("M0.0 10.0L")).toBe(true);
    expect(body.match(/A10\.0 10\.0/g)).toHaveLength(1);
    expect(highlight).not.toContain("A");
    expect(body.endsWith("Z")).toBe(true);
  });

  it("grows the trunk to its full thickness and never beyond", () => {
    const width = trunkWidth(30);

    expect(width(0)).toBeCloseTo(5.1);
    expect(width(120)).toBeGreaterThan(width(60));
    expect(width(240)).toBeCloseTo(30);
    expect(width(9000)).toBeCloseTo(30);
  });
});
