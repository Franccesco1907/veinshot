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
import type {
  AnchorData,
  BranchAnchorData,
  TrunkAnchorData,
  VeinBranch,
  VeinLayout,
  VeinNetwork,
  VeinPoint,
} from "./types";

/** Thickness the branch sizes are designed for; they scale with the trunk. */
export const DESIGN_THICKNESS = 30;
const MIN_BRANCH_START = 4;
const MIN_BRANCH_END = 4.5;

export interface PlacedAnchor {
  data: AnchorData;
  x: number;
  y: number;
}

export interface NetworkInput {
  layout: VeinLayout;
  width: number;
  height: number;
  thickness: number;
  anchors: readonly PlacedAnchor[];
  front: VeinNetwork["front"];
}

type PlacedTrunk = { data: TrunkAnchorData; point: VeinPoint };

function isTrunk(anchor: PlacedAnchor): anchor is PlacedAnchor & { data: TrunkAnchorData } {
  return anchor.data.kind === "trunk";
}

function isBranch(anchor: PlacedAnchor): anchor is PlacedAnchor & { data: BranchAnchorData } {
  return anchor.data.kind === "branch";
}

/** Builds every vessel of the page from the anchors that belong to the layout. */
export function composeNetwork({
  layout,
  width,
  height,
  thickness,
  anchors,
  front,
}: NetworkInput): VeinNetwork | null {
  const points = new Map<string, VeinPoint>();
  const trunk: PlacedTrunk[] = [];

  for (const { data, x, y } of anchors.filter(isTrunk)) {
    const angle = data.angles[layout];
    if (angle === undefined) continue;
    const point = { x, y, angle };
    trunk.push({ data, point });
    if (data.id) points.set(data.id, point);
  }
  if (trunk.length < 2) return null;

  const curves = curvesThrough(trunk.map(({ point }) => point));
  const distances = [0];
  curves.forEach((curve, index) => distances.push(distances[index] + curveLength([curve])));

  const stops: Record<string, number> = {};
  trunk.forEach(({ data }, index) => {
    if (data.id) stops[data.id] = distances[index];
  });

  const gaugeIndexes = trunk.flatMap(({ data }, index) => (data.gauge ? [index] : []));
  const gaugeStart = gaugeIndexes.at(0);
  const gaugeEnd = gaugeIndexes.at(-1);
  const hasGauge = gaugeStart !== undefined && gaugeEnd !== undefined && gaugeEnd > gaugeStart;
  const stretches: [number, number][] = hasGauge
    ? [
        [0, gaugeStart],
        [gaugeEnd, curves.length],
      ]
    : [[0, curves.length]];

  const pieces = stretches
    .filter(([first, last]) => last > first)
    .map(([first, last]) =>
      ribbonFrom(
        sampleCurves(curves.slice(first, last), 8, distances[first]),
        trunkWidth(thickness),
        { start: first === 0, end: true },
      ),
    );

  const introMark = trunk.findIndex(({ data }) => data.introEnd);
  const introIndex = introMark === -1 ? trunk.length - 1 : introMark;

  for (const { data, x, y } of anchors.filter(isBranch)) {
    const route = data.routes[layout];
    if (route) points.set(data.id, { x, y, angle: route.angle });
  }

  const scale = thickness / DESIGN_THICKNESS;
  const branches = anchors.filter(isBranch).flatMap(({ data }): VeinBranch[] => {
    const route = data.routes[layout];
    if (!route) return [];
    const from = route.to ? data.id : route.from;
    const to = route.to ?? data.id;
    const start = from === undefined ? undefined : points.get(from);
    const end = points.get(to);
    if (from === undefined || !start || !end) return [];

    const curve = [curveBetween(start, end)];
    const length = curveLength(curve);
    const widthAt = branchWidth(
      Math.max(MIN_BRANCH_START, data.thickness[0] * scale),
      Math.max(MIN_BRANCH_END, data.thickness[1] * scale),
      length,
    );
    return [
      {
        id: data.id,
        from,
        to,
        path: toPath(curve),
        length,
        ...ribbonFrom(sampleCurves(curve, 5), widthAt),
      },
    ];
  });

  return {
    width,
    height,
    thickness,
    trunk: {
      path: toPath(curves),
      length: distances[distances.length - 1],
      pieces,
      stops,
      introLength: distances[introIndex],
      introBottom: trunk[introIndex].point.y,
    },
    branches,
    gauge: hasGauge ? gaugeIndexes.map((index) => trunk[index].point) : null,
    front,
  };
}
