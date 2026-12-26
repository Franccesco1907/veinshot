import type { Ribbon, VeinPoint } from "./types";

interface Vec {
  x: number;
  y: number;
}

export interface Curve {
  start: Vec;
  startHandle: Vec;
  endHandle: Vec;
  end: Vec;
}

export interface Sample extends Vec {
  /** Unit tangent. */
  tx: number;
  ty: number;
  /** Distance from the start of the vessel. */
  distance: number;
}

const HANDLE_ALONG = 0.55;
const HANDLE_MIN = 0.25;

function direction({ angle }: VeinPoint): Vec {
  const radians = (angle * Math.PI) / 180;
  return { x: Math.cos(radians), y: Math.sin(radians) };
}

/** Joins two anchors with a curve that respects the direction of both. */
export function curveBetween(from: VeinPoint, to: VeinPoint): Curve {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const span = Math.hypot(dx, dy) || 1;
  const out = direction(from);
  const into = direction(to);
  const outReach = Math.max(HANDLE_ALONG * Math.abs(dx * out.x + dy * out.y), HANDLE_MIN * span);
  const intoReach = Math.max(HANDLE_ALONG * Math.abs(dx * into.x + dy * into.y), HANDLE_MIN * span);

  return {
    start: { x: from.x, y: from.y },
    startHandle: { x: from.x + out.x * outReach, y: from.y + out.y * outReach },
    endHandle: { x: to.x - into.x * intoReach, y: to.y - into.y * intoReach },
    end: { x: to.x, y: to.y },
  };
}

/** One curve per pair of consecutive anchors. */
export function curvesThrough(points: readonly VeinPoint[]): Curve[] {
  return points.slice(1).map((point, index) => curveBetween(points[index], point));
}

const round = (value: number) => value.toFixed(1);
const pair = ({ x, y }: Vec) => `${round(x)} ${round(y)}`;

export function toPath(curves: readonly Curve[]): string {
  if (curves.length === 0) return "";
  return curves.reduce(
    (path, { startHandle, endHandle, end }) =>
      `${path}C${pair(startHandle)} ${pair(endHandle)} ${pair(end)}`,
    `M${pair(curves[0].start)}`,
  );
}

function pointAt({ start, startHandle, endHandle, end }: Curve, t: number): Vec {
  const u = 1 - t;
  const mix = (a: number, b: number, c: number, d: number) =>
    u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
  return {
    x: mix(start.x, startHandle.x, endHandle.x, end.x),
    y: mix(start.y, startHandle.y, endHandle.y, end.y),
  };
}

function tangentAt({ start, startHandle, endHandle, end }: Curve, t: number): Vec {
  const u = 1 - t;
  const mix = (a: number, b: number, c: number, d: number) =>
    3 * u * u * (b - a) + 6 * u * t * (c - b) + 3 * t * t * (d - c);
  const x = mix(start.x, startHandle.x, endHandle.x, end.x);
  const y = mix(start.y, startHandle.y, endHandle.y, end.y);
  const length = Math.hypot(x, y) || 1;
  return { x: x / length, y: y / length };
}

/** Turns curves into points close enough to each other to draw an outline. */
export function sampleCurves(curves: readonly Curve[], step: number, offset = 0): Sample[] {
  const samples: Sample[] = [];
  let distance = offset;

  curves.forEach((curve, curveIndex) => {
    const reach =
      Math.hypot(curve.startHandle.x - curve.start.x, curve.startHandle.y - curve.start.y) +
      Math.hypot(curve.endHandle.x - curve.startHandle.x, curve.endHandle.y - curve.startHandle.y) +
      Math.hypot(curve.end.x - curve.endHandle.x, curve.end.y - curve.endHandle.y);
    const count = Math.max(2, Math.ceil(reach / step));

    for (let index = curveIndex === 0 ? 0 : 1; index <= count; index += 1) {
      const t = index / count;
      const point = pointAt(curve, t);
      const tangent = tangentAt(curve, t);
      const previous = samples.at(-1);
      if (previous) distance += Math.hypot(point.x - previous.x, point.y - previous.y);
      samples.push({ ...point, tx: tangent.x, ty: tangent.y, distance });
    }
  });

  return samples;
}

export function curveLength(curves: readonly Curve[]): number {
  return sampleCurves(curves, 4).at(-1)?.distance ?? 0;
}

function outline(
  samples: readonly Sample[],
  widthAt: (distance: number) => number,
  { shift, scale, caps }: { shift: number; scale: number; caps: { start: boolean; end: boolean } },
): string {
  const left: string[] = [];
  const right: string[] = [];

  for (const { x, y, tx, ty, distance } of samples) {
    const width = widthAt(distance);
    const half = (width * scale) / 2;
    const cx = x - shift * width;
    const cy = y - shift * width;
    left.push(pair({ x: cx - ty * half, y: cy + tx * half }));
    right.push(pair({ x: cx + ty * half, y: cy - tx * half }));
  }

  const arc = (width: number, target: string) => {
    const radius = round((width * scale) / 2);
    return `A${radius} ${radius} 0 0 0 ${target}`;
  };
  const last = samples.length - 1;
  const endJoin = caps.end ? arc(widthAt(samples[last].distance), right[last]) : `L${right[last]}`;
  const startJoin = caps.start ? arc(widthAt(samples[0].distance), left[0]) : "";
  const back = right.slice(0, last).reverse().join("L");

  return `M${left.join("L")}${endJoin}L${back}${startJoin}Z`;
}

/** Filled outline of a vessel, plus the light that runs along its upper-left side. */
export function ribbonFrom(
  samples: readonly Sample[],
  widthAt: (distance: number) => number,
  caps: { start: boolean; end: boolean } = { start: false, end: true },
): Ribbon {
  return {
    body: outline(samples, widthAt, { shift: 0, scale: 1, caps }),
    highlight: outline(samples, widthAt, {
      shift: 0.2,
      scale: 0.12,
      caps: { start: false, end: false },
    }),
  };
}

const smoothstep = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

const TRUNK_GROWTH = 240;

/** The trunk leaves the logo thin and reaches its full thickness soon after. */
export function trunkWidth(thickness: number) {
  return (distance: number) =>
    thickness * (0.17 + 0.83 * smoothstep(distance / TRUNK_GROWTH));
}

export function branchWidth(start: number, end: number, length: number) {
  return (distance: number) =>
    start + (end - start) * Math.min(1, distance / (length || 1)) ** 0.85;
}
