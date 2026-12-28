import type { CSSProperties } from "react";

import type { AnchorPlace, BranchAnchorData, BranchPlace, TrunkAnchorData } from "./types";
import styles from "./VeinAnchor.module.css";

function position(wide?: AnchorPlace, compact?: AnchorPlace): CSSProperties {
  return {
    "--wide-x": wide?.x,
    "--wide-y": wide?.y,
    "--compact-x": compact?.x,
    "--compact-y": compact?.y,
  } as CSSProperties;
}

/** A point the trunk goes through. Omit a layout and the trunk skips the point there. */
export function TrunkAnchor({
  id,
  gauge,
  introEnd,
  wide,
  compact,
}: {
  id?: string;
  gauge?: boolean;
  introEnd?: boolean;
  wide?: AnchorPlace;
  compact?: AnchorPlace;
}) {
  const data: TrunkAnchorData = {
    kind: "trunk",
    id,
    gauge,
    introEnd,
    angles: { wide: wide?.angle, compact: compact?.angle },
  };

  return (
    <span
      data-vein-anchor={JSON.stringify(data)}
      className={styles.anchor}
      style={position(wide, compact)}
    />
  );
}

/** The end of a branch that leaves the trunk, or the start of one that feeds it. */
export function BranchAnchor({
  id,
  thickness,
  wide,
  compact,
}: {
  id: string;
  thickness: readonly [number, number];
  wide?: BranchPlace;
  compact?: BranchPlace;
}) {
  const route = (place?: BranchPlace) => {
    if (!place) return undefined;
    const { angle, from, to } = place;
    return from === undefined ? { angle, to } : { angle, from };
  };
  const data: BranchAnchorData = {
    kind: "branch",
    id,
    thickness,
    routes: { wide: route(wide), compact: route(compact) },
  };

  return (
    <span
      data-vein-anchor={JSON.stringify(data)}
      className={styles.anchor}
      style={position(wide, compact)}
    />
  );
}
