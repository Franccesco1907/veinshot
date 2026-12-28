import type { VeinPoint } from "./types";

type GaugeNodes = readonly VeinPoint[];

export function runsDown(nodes: GaugeNodes): boolean {
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  return Math.abs(last.y - first.y) > Math.abs(last.x - first.x);
}

/** How full the gauge is (0 to 1), from its place in the viewport. */
export function gaugeProgress(nodes: GaugeNodes, rootTop: number, viewport: number): number {
  const start = nodes[0].y + rootTop;
  const end = nodes[nodes.length - 1].y + rootTop;
  const progress = runsDown(nodes)
    ? (viewport * 0.72 - start) / Math.max(200, end - start)
    : (viewport * 0.8 - start) / (viewport * 0.42);
  return Math.min(1, Math.max(0, progress));
}
