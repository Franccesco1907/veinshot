import { useEffect, useState, type RefObject } from "react";

import type { IntroTimeline } from "./intro";
import { cueCapsules, measureNetwork } from "./measure";
import type { VeinNetwork } from "./types";

const COMPACT_QUERY = "(max-width: 900px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FONT_TIMEOUT = 1500;

type VeinPhase = "pending" | "intro" | "ready";

interface VeinState {
  phase: VeinPhase;
  network: VeinNetwork | null;
  timeline: IntroTimeline | null;
}

/**
 * Measures the anchors once the fonts settle, plays the load sequence when the
 * visitor is at the top, and redraws whenever the page changes size.
 */
export function useVeinNetwork(rootRef: RefObject<HTMLElement | null>): VeinState {
  const [state, setState] = useState<VeinState>({
    phase: "pending",
    network: null,
    timeline: null,
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;
    let playing = false;
    let observer: ResizeObserver | undefined;

    const measure = () =>
      measureNetwork(root, window.matchMedia(COMPACT_QUERY).matches ? "compact" : "wide");

    const redraw = () => {
      if (playing) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setState({ phase: "ready", network: measure(), timeline: null });
      });
    };

    const start = () => {
      if (cancelled) return;
      const network = measure();
      const skipIntro =
        !network || window.scrollY > 40 || window.matchMedia(REDUCED_MOTION_QUERY).matches;

      if (skipIntro) {
        setState({ phase: "ready", network, timeline: null });
      } else {
        const timeline = cueCapsules(root, network);
        playing = true;
        setState({ phase: "intro", network, timeline });
        introTimer = setTimeout(() => {
          playing = false;
          redraw();
        }, timeline.total * 1000 + 100);
      }

      observer = new ResizeObserver(redraw);
      observer.observe(root);
    };

    const fontTimeout = new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT));
    Promise.race([document.fonts.ready, fontTimeout]).then(() => {
      if (!cancelled) frame = requestAnimationFrame(start);
    });

    return () => {
      cancelled = true;
      clearTimeout(introTimer);
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [rootRef]);

  return state;
}
