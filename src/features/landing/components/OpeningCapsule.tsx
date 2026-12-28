"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

import { useSeen } from "../useSeen";
import styles from "./Capsule.module.css";

/** A capsule that opens, and plays its drawing, when it scrolls into view. */
export function OpeningCapsule({
  children,
  from = "left",
  className = "",
  style,
}: {
  children: ReactNode;
  /** Side the vein arrives from. */
  from?: "left" | "right";
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, { rootMargin: "0px 0px -14% 0px" });

  return (
    <div
      ref={ref}
      className={`${styles.capsule} ${styles.opening} ${className}`}
      data-from={from}
      data-play={seen}
      style={style}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
