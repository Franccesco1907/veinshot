import type { CSSProperties, ReactNode } from "react";

import styles from "./Capsule.module.css";

/** Pill-shaped window. The vein ends in one of these every time it delivers something. */
export function Capsule({
  children,
  shape = "drawing",
  className = "",
  style,
  ...data
}: {
  children: ReactNode;
  shape?: "drawing" | "window";
  className?: string;
  style?: CSSProperties;
  "data-vein-capsule"?: string;
  "data-play"?: boolean;
}) {
  return (
    <div className={`${styles.capsule} ${className}`} data-shape={shape} style={style} {...data}>
      {children}
    </div>
  );
}
