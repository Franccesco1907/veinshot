import type { CSSProperties, ReactNode } from "react";

import { BranchAnchor, TrunkAnchor } from "@/features/vein/VeinAnchor";

import type { LandingContent } from "../types";
import { ButtonLink } from "./ButtonLink";
import { Capsule } from "./Capsule";
import styles from "./Hero.module.css";
import { CitedAnswerDrawing, RouteDrawing } from "./illustrations/projects";
import {
  AutomationDrawing,
  CodeScanDrawing,
  LayersDrawing,
  WeeksDrawing,
} from "./illustrations/solutions";

interface Spot {
  left: string;
  top: string;
  width: string;
  /** Trunk anchor the branch comes from. */
  from: string;
}

interface HeroCapsule {
  id: string;
  shape: "drawing" | "window";
  drawing: ReactNode;
  thickness: readonly [number, number];
  wide: Spot;
  compact?: Spot;
}

const capsules: readonly HeroCapsule[] = [
  {
    id: "hero-scan",
    shape: "drawing",
    drawing: <CodeScanDrawing />,
    thickness: [16, 8],
    wide: { left: "70%", top: "11.5%", width: "25vw", from: "hero-1" },
    compact: { left: "14%", top: "2%", width: "min(56%, 300px)", from: "hero-lane-1" },
  },
  {
    id: "hero-answer",
    shape: "window",
    drawing: <CitedAnswerDrawing />,
    thickness: [17, 8],
    wide: { left: "82%", top: "41%", width: "24vw", from: "hero-3" },
    compact: { left: "-6%", top: "22%", width: "min(54%, 290px)", from: "hero-lane-2" },
  },
  {
    id: "hero-automation",
    shape: "drawing",
    drawing: <AutomationDrawing />,
    thickness: [17, 8],
    wide: { left: "62.5%", top: "56%", width: "19vw", from: "hero-3" },
    compact: { left: "22%", top: "45%", width: "min(50%, 270px)", from: "hero-lane-3" },
  },
  {
    id: "hero-weeks",
    shape: "drawing",
    drawing: <WeeksDrawing />,
    thickness: [16, 8],
    wide: { left: "84%", top: "66%", width: "21vw", from: "hero-4" },
    compact: { left: "-4%", top: "64%", width: "min(46%, 250px)", from: "hero-lane-4" },
  },
  {
    id: "hero-route",
    shape: "window",
    drawing: <RouteDrawing />,
    thickness: [16, 8],
    wide: { left: "66%", top: "33%", width: "14vw", from: "hero-2" },
  },
  {
    id: "hero-layers",
    shape: "drawing",
    drawing: <LayersDrawing />,
    thickness: [15, 8],
    wide: { left: "63%", top: "82%", width: "20vw", from: "hero-5" },
  },
];

function capsulePosition({ wide, compact }: HeroCapsule): CSSProperties {
  return {
    "--wide-left": wide.left,
    "--wide-top": wide.top,
    "--wide-width": wide.width,
    "--compact-left": compact?.left,
    "--compact-top": compact?.top,
    "--compact-width": compact?.width,
  } as CSSProperties;
}

export function Hero({ content, cta }: { content: LandingContent["hero"]; cta: LandingContent["cta"] }) {
  const lane = "var(--lane-right)";

  return (
    <section className={styles.hero} aria-labelledby="hero-headline">
      <h1 id="hero-headline" className={`${styles.headline} display`}>
        {content.headline.map((line) => (
          <span key={line}>{line} </span>
        ))}
      </h1>
      <div className={styles.lead}>
        <p>{content.lead}</p>
        <ButtonLink link={cta} />
      </div>

      <TrunkAnchor compact={{ x: "46%", y: "118px", angle: 0 }} />
      <TrunkAnchor compact={{ x: lane, y: "190px", angle: 90 }} />

      <div className={styles.field} aria-hidden="true">
        <TrunkAnchor wide={{ x: "36%", y: "122px", angle: 0 }} />
        <TrunkAnchor id="hero-1" wide={{ x: "52%", y: "134px", angle: 6 }} />
        <TrunkAnchor id="hero-2" wide={{ x: "61.5%", y: "25%", angle: 68 }} />
        <TrunkAnchor id="hero-3" wide={{ x: "60%", y: "47%", angle: 104 }} />
        <TrunkAnchor id="hero-4" wide={{ x: "55.5%", y: "74%", angle: 100 }} />
        <TrunkAnchor id="hero-5" wide={{ x: "52%", y: "86%", angle: 95 }} />

        <TrunkAnchor compact={{ x: lane, y: "0", angle: 90 }} />
        <TrunkAnchor id="hero-lane-1" compact={{ x: lane, y: "5%", angle: 90 }} />
        <TrunkAnchor id="hero-lane-2" compact={{ x: lane, y: "25%", angle: 90 }} />
        <TrunkAnchor id="hero-lane-3" compact={{ x: lane, y: "46%", angle: 90 }} />
        <TrunkAnchor id="hero-lane-4" compact={{ x: lane, y: "65%", angle: 90 }} />
        <TrunkAnchor compact={{ x: lane, y: "82%", angle: 90 }} />
        <TrunkAnchor
          introEnd
          wide={{ x: "50%", y: "100%", angle: 90 }}
          compact={{ x: "var(--lane-left)", y: "100%", angle: 90 }}
        />

        {capsules.map((capsule) => (
          <Capsule
            key={capsule.id}
            shape={capsule.shape}
            className={`${styles.capsule} ${capsule.compact ? "" : styles.wideOnly}`}
            style={capsulePosition(capsule)}
            data-vein-capsule={capsule.id}
            data-play
          >
            {capsule.drawing}
            <BranchAnchor
              id={capsule.id}
              thickness={capsule.thickness}
              wide={{ x: "0", y: "50%", angle: 0, from: capsule.wide.from }}
              compact={
                capsule.compact && { x: "100%", y: "50%", angle: 180, from: capsule.compact.from }
              }
            />
          </Capsule>
        ))}
      </div>
    </section>
  );
}
