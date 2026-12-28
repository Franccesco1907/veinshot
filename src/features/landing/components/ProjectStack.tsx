"use client";

import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";

const bandsOf = (stack: HTMLElement) => [...stack.querySelectorAll<HTMLElement>(":scope > article")];

/** Stack of bands that stick to the top while the next one slides over them. */
export function ProjectStack({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // A band taller than the screen sticks once its last line has been seen, not before.
  useEffect(() => {
    const stack = ref.current;
    if (!stack) return;
    const bands = bandsOf(stack);
    const place = () => {
      for (const band of bands) {
        band.style.top = `${Math.min(0, window.innerHeight - band.offsetHeight)}px`;
      }
    };
    const observer = new ResizeObserver(place);
    for (const band of bands) observer.observe(band);
    window.addEventListener("resize", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  // The browser can believe that a covered link is in view. When the visitor moves
  // with Tab, the stack scrolls until the band of the focused element is uncovered.
  const uncover = ({ key, target, currentTarget }: KeyboardEvent<HTMLDivElement>) => {
    if (key !== "Tab") return;
    const bands = bandsOf(currentTarget);
    const current = bands.findIndex((band) => band.contains(target as Node));
    // On short screens the bands do not stick, and nothing is covered.
    if (current === -1 || getComputedStyle(bands[current]).position !== "sticky") return;

    // Offsets come from the heights: a stuck band does not report its place in the flow.
    const above = bands.slice(0, current).reduce((total, band) => total + band.offsetHeight, 0);
    const start = currentTarget.getBoundingClientRect().top + window.scrollY + above;
    const end = start + Math.max(0, bands[current].offsetHeight - window.innerHeight);
    window.scrollTo({ top: Math.min(end, Math.max(start, window.scrollY)) });
  };

  return (
    <div ref={ref} className={className} data-vein-front onKeyUp={uncover}>
      {children}
    </div>
  );
}
