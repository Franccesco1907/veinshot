import { describe, expect, it } from "vitest";

import { introTimeline } from "./intro";
import { composeNetwork, type NetworkInput, type PlacedAnchor } from "./network";

const anchors: PlacedAnchor[] = [
  { data: { kind: "trunk", id: "logo", angles: { wide: 0, compact: 0 } }, x: 0, y: 0 },
  { data: { kind: "trunk", id: "fork", angles: { wide: 0 } }, x: 200, y: 0 },
  { data: { kind: "trunk", id: "lane", angles: { compact: 90 } }, x: 50, y: 100 },
  { data: { kind: "trunk", introEnd: true, angles: { wide: 90, compact: 90 } }, x: 400, y: 300 },
  {
    data: {
      kind: "branch",
      id: "capsule",
      thickness: [16, 8],
      routes: { wide: { angle: 0, from: "fork" }, compact: { angle: 180, from: "lane" } },
    },
    x: 500,
    y: 80,
  },
  {
    data: {
      kind: "branch",
      id: "tributary",
      thickness: [8, 15],
      routes: { wide: { angle: 0, to: "outlet" } },
    },
    x: 100,
    y: 700,
  },
  { data: { kind: "trunk", gauge: true, angles: { wide: 0, compact: 90 } }, x: 400, y: 600 },
  { data: { kind: "trunk", gauge: true, angles: { wide: 0, compact: 90 } }, x: 700, y: 600 },
  { data: { kind: "trunk", id: "outlet", angles: { wide: 90, compact: 90 } }, x: 900, y: 900 },
];

const input: NetworkInput = {
  layout: "wide",
  width: 1000,
  height: 1000,
  thickness: 30,
  anchors,
  front: null,
};

describe("vein network", () => {
  it("only uses the anchors that belong to the layout", () => {
    const wide = composeNetwork(input);
    const compact = composeNetwork({ ...input, layout: "compact" });

    expect(Object.keys(wide?.trunk.stops ?? {})).toEqual(["logo", "fork", "outlet"]);
    expect(Object.keys(compact?.trunk.stops ?? {})).toEqual(["logo", "lane", "outlet"]);
    expect(compact?.branches.map(({ from }) => from)).toEqual(["lane"]);
  });

  it("sends branches out of the trunk and tributaries into it", () => {
    const branches = composeNetwork(input)?.branches ?? [];

    expect(branches.map(({ from, to }) => [from, to])).toEqual([
      ["fork", "capsule"],
      ["tributary", "outlet"],
    ]);
  });

  it("leaves the gauge stretch out of the painted trunk", () => {
    const network = composeNetwork(input);

    expect(network?.trunk.pieces).toHaveLength(2);
    expect(network?.gauge?.map(({ x }) => x)).toEqual([400, 700]);
  });

  it("skips a branch whose origin does not exist", () => {
    const orphan: PlacedAnchor = {
      data: {
        kind: "branch",
        id: "orphan",
        thickness: [8, 8],
        routes: { wide: { angle: 0, from: "missing" } },
      },
      x: 0,
      y: 0,
    };

    const network = composeNetwork({ ...input, anchors: [...anchors, orphan] });

    expect(network?.branches.some(({ id }) => id === "orphan")).toBe(false);
  });

  it("has nothing to draw without a trunk", () => {
    expect(composeNetwork({ ...input, anchors: anchors.slice(0, 1) })).toBeNull();
  });
});

describe("intro timeline", () => {
  it("opens a capsule just before its branch arrives", () => {
    const network = composeNetwork(input);
    if (!network) throw new Error("the fixture should compose a network");

    const timeline = introTimeline(network, new Set(["capsule"]));
    const beat = timeline.branches.capsule;

    expect(beat.delay).toBeGreaterThan(timeline.trunk.delay);
    expect(timeline.capsules.capsule).toBeCloseTo(beat.delay + beat.duration - 0.08);
    // The capsule takes half a second to open.
    expect(timeline.total).toBeCloseTo(timeline.capsules.capsule + 0.5);
    expect(timeline.branches.tributary).toBeUndefined();
  });
});
