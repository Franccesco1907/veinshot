import type { CSSProperties, ReactNode } from "react";

import styles from "./Drawing.module.css";

/** Position of a part in the drawing's sequence. */
export function step(index: number): CSSProperties {
  return { "--step": index } as CSSProperties;
}

/**
 * Base of every flat drawing. Its parts move once, when an ancestor sets
 * `data-play`, and rest in their final position otherwise.
 */
export function Drawing({
  width,
  height,
  background,
  children,
}: {
  width: number;
  height: number;
  background: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      className={styles.drawing}
      aria-hidden="true"
      focusable="false"
    >
      <rect width={width} height={height} fill={background} />
      {children}
    </svg>
  );
}
