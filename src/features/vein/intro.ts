import type { VeinNetwork } from "./types";

const TRUNK_DELAY = 0.12;
const TRUNK_DURATION = 0.72;
const BRANCH_SPEED = 1500;
const BRANCH_MIN = 0.36;
const BRANCH_MAX = 0.55;
/** Capsules start to open just before the vein touches them. */
const CAPSULE_LEAD = 0.08;
/** Same time as the opening of `.capsule` in Hero.module.css. */
const CAPSULE_OPENING = 0.5;

export interface Beat {
  delay: number;
  duration: number;
}

export interface IntroTimeline {
  trunk: Beat;
  branches: Readonly<Record<string, Beat>>;
  /** Seconds after which each capsule opens, by anchor id. */
  capsules: Readonly<Record<string, number>>;
  /** Seconds until the last capsule is open. */
  total: number;
}

/** When each vessel grows so that every capsule opens as its branch arrives. */
export function introTimeline(
  { trunk, branches }: Pick<VeinNetwork, "trunk" | "branches">,
  capsuleIds: ReadonlySet<string>,
): IntroTimeline {
  const beats: Record<string, Beat> = {};
  const capsules: Record<string, number> = {};
  let total = TRUNK_DELAY + TRUNK_DURATION;

  for (const branch of branches) {
    const stop = trunk.stops[branch.from];
    if (!capsuleIds.has(branch.to) || stop === undefined) continue;
    const progress = Math.min(1, stop / (trunk.introLength || 1));
    const delay = TRUNK_DELAY + progress * TRUNK_DURATION * 0.9;
    const duration = Math.min(BRANCH_MAX, Math.max(BRANCH_MIN, branch.length / BRANCH_SPEED));
    beats[branch.id] = { delay, duration };
    capsules[branch.to] = Math.max(0, delay + duration - CAPSULE_LEAD);
    total = Math.max(total, capsules[branch.to] + CAPSULE_OPENING);
  }

  return {
    trunk: { delay: TRUNK_DELAY, duration: TRUNK_DURATION },
    branches: beats,
    capsules,
    total,
  };
}
