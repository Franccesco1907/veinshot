import { introTimeline, type IntroTimeline } from "./intro";
import { composeNetwork, DESIGN_THICKNESS } from "./network";
import type { AnchorData, VeinLayout, VeinNetwork } from "./types";

/** Reads the anchors the sections rendered and composes the network they describe. */
export function measureNetwork(root: HTMLElement, layout: VeinLayout): VeinNetwork | null {
  const origin = root.getBoundingClientRect();
  const anchors = [...root.querySelectorAll<HTMLElement>("[data-vein-anchor]")].map((element) => {
    const { left, top } = element.getBoundingClientRect();
    return {
      data: JSON.parse(element.dataset.veinAnchor ?? "") as AnchorData,
      x: left - origin.left,
      y: top - origin.top,
    };
  });

  const stack = root.querySelector<HTMLElement>("[data-vein-front]");
  const stackBox = stack?.getBoundingClientRect();
  const lastLayer = stack?.querySelector<HTMLElement>("[data-vein-front-end]");

  return composeNetwork({
    layout,
    width: Math.round(origin.width),
    height: Math.round(origin.height),
    thickness:
      parseFloat(getComputedStyle(root).getPropertyValue("--vein-thickness")) || DESIGN_THICKNESS,
    anchors,
    front: stackBox
      ? {
          top: stackBox.top - origin.top,
          bottom: stackBox.bottom - origin.top - (lastLayer?.offsetHeight ?? 0),
        }
      : null,
  });
}

/** Plans the load sequence and tells each capsule (`data-vein-capsule`) when to open. */
export function cueCapsules(root: HTMLElement, network: VeinNetwork): IntroTimeline {
  const capsules = [...root.querySelectorAll<HTMLElement>("[data-vein-capsule]")];
  const idOf = (capsule: HTMLElement) => capsule.dataset.veinCapsule ?? "";
  const timeline = introTimeline(network, new Set(capsules.map(idOf)));

  for (const capsule of capsules) {
    const delay = timeline.capsules[idOf(capsule)] ?? 0;
    capsule.style.setProperty("--open-delay", `${delay.toFixed(2)}s`);
  }
  return timeline;
}
