/** The page has two vein layouts: a wide one and a compact one (up to 900px). */
export type VeinLayout = "wide" | "compact";

/** A point the vein goes through, with the direction it travels in. */
export interface VeinPoint {
  x: number;
  y: number;
  /** Degrees. 0 points right, 90 points down. */
  angle: number;
}

/** Where an anchor sits inside its positioned parent, in CSS lengths. */
export interface AnchorPlace {
  x: string;
  y: string;
  angle: number;
}

/** The trunk anchor a branch leaves from, or the one it flows into. */
export type BranchLink = { from: string; to?: undefined } | { to: string; from?: undefined };

export type BranchPlace = AnchorPlace & BranchLink;

interface AnchorDataBase {
  id?: string;
}

export interface TrunkAnchorData extends AnchorDataBase {
  kind: "trunk";
  /** Gauge anchors mark the stretch that is drawn as a fillable gauge. */
  gauge?: boolean;
  /** The load sequence draws the trunk up to this anchor. */
  introEnd?: boolean;
  angles: Partial<Record<VeinLayout, number>>;
}

export interface BranchAnchorData extends AnchorDataBase {
  kind: "branch";
  id: string;
  /** Thickness at the start and at the end, in design units. */
  thickness: readonly [number, number];
  routes: Partial<Record<VeinLayout, { angle: number } & BranchLink>>;
}

export type AnchorData = TrunkAnchorData | BranchAnchorData;

/** A drawn vessel: its filled outline and the highlight along one side. */
export interface Ribbon {
  body: string;
  highlight: string;
}

export interface VeinBranch extends Ribbon {
  id: string;
  from: string;
  to: string;
  /** Centreline, used to reveal the branch while it grows. */
  path: string;
  length: number;
}

export interface VeinNetwork {
  width: number;
  height: number;
  thickness: number;
  trunk: {
    path: string;
    length: number;
    pieces: readonly Ribbon[];
    /** Distance along the trunk of every named anchor. */
    stops: Readonly<Record<string, number>>;
    /** How far the load sequence draws the trunk, along it and down the page. */
    introLength: number;
    introBottom: number;
  };
  branches: readonly VeinBranch[];
  /** The points of the stretch that is drawn as a gauge. */
  gauge: readonly VeinPoint[] | null;
  /** Vertical range where the trunk is painted above the content. */
  front: { top: number; bottom: number } | null;
}
