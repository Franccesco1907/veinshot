import { describe, expect, it } from "vitest";

import {
  branchWidth,
  curveBetween,
  curveLength,
  curvesThrough,
  ribbonFrom,
  sampleCurves,
  toPath,
  trunkWidth,
} from "./geometry";

const down = { x: 0, y: 0, angle: 90 };
const right = { x: 0, y: 0, angle: 0 };

describe("vein geometry", () => {
  it("joins two aligned anchors with a straight vessel", () => {
    const curves = curvesThrough([right, { x: 300, y: 0, angle: 0 }]);

    expect(curveLength(curves)).toBeCloseTo(300, 1);
    expect(sampleCurves(curves, 10).every((sample) => Math.abs(sample.y) < 0.001)).toBe(true);
  });

  it("leaves and arrives in the direction of each anchor", () => {
    const { start, startHandle, endHandle, end } = curveBetween(down, { x: 200, y: 100, angle: 0 });

    expect(startHandle.x).toBeCloseTo(start.x);
    expect(startHandle.y).toBeGreaterThan(start.y);
    expect(endHandle.y).toBeCloseTo(end.y);
    expect(endHandle.x).toBeLessThan(end.x);
  });

  it("writes one curve command per stretch", () => {
    const path = toPath(
      curvesThrough([down, { x: 0, y: 100, angle: 90 }, { x: 40, y: 200, angle: 90 }]),
    );

    expect(path.startsWith("M0.0 0.0C")).toBe(true);
    expect(path.match(/C/g)).toHaveLength(2);
    expect(path).not.toContain("NaN");
  });

  it("returns an empty path without stretches", () => {
    expect(toPath(curvesThrough([down]))).toBe("");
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

  it("tapers a branch between its two thicknesses", () => {
    const width = branchWidth(16, 8, 200);

    expect(width(0)).toBe(16);
    expect(width(200)).toBe(8);
    expect(width(400)).toBe(8);
  });
});
