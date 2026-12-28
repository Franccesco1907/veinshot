"use client";

import { useRef, useState, type ReactNode } from "react";

import { useSeen } from "../useSeen";

/** Plays the drawing the first time it is on screen, and again when the mouse enters it. */
export function ProjectWindow({
  children,
  label,
  className,
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, { threshold: 0.5 });
  const [replays, setReplays] = useState(0);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={className}
      data-play={seen}
      onPointerEnter={(event) => {
        if (seen && event.pointerType === "mouse") setReplays((count) => count + 1);
      }}
    >
      {/* A new key remounts the drawing, which restarts its animation. */}
      <div key={replays} className="size-full">
        {children}
      </div>
    </div>
  );
}
