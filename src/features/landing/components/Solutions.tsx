import type { ReactNode } from "react";

import { BranchAnchor, TrunkAnchor } from "@/features/vein/VeinAnchor";

import type { LandingContent, SolutionId } from "../types";
import {
  AutomationDrawing,
  CodeScanDrawing,
  LayersDrawing,
  WeeksDrawing,
} from "./illustrations/solutions";
import { OpeningCapsule } from "./OpeningCapsule";
import styles from "./Solutions.module.css";

const drawings: Record<SolutionId, ReactNode> = {
  mvp: <WeeksDrawing />,
  product: <LayersDrawing />,
  ai: <AutomationDrawing />,
  rescue: <CodeScanDrawing />,
};

/** Left lane, measured from inside the section's gutter. */
const LANE = "calc(var(--lane-left) - var(--gutter-left))";
const THICKNESS = [15, 8] as const;

export function Solutions({ content }: { content: LandingContent["solutions"] }) {
  return (
    <section id="solutions" className={`${styles.section} gutters`} aria-labelledby="solutions-headline">
      <div className={styles.intro}>
        <h2 id="solutions-headline" className={`${styles.headline} display`}>
          {content.headline}
        </h2>
        <p className={styles.lead}>{content.lead}</p>
      </div>
      <ul role="list">
        {content.items.map(({ id, pain, offer, description }, index) => {
          const mirrored = index % 2 === 1;
          const isLast = index === content.items.length - 1;

          return (
            <li key={id} className={styles.item} data-mirrored={mirrored || undefined}>
              <TrunkAnchor
                wide={{ x: "50%", y: "0", angle: 90 }}
                compact={{ x: LANE, y: "0", angle: 90 }}
              />
              <TrunkAnchor id={`${id}-fork`} wide={{ x: "50%", y: "16%", angle: 90 }} />
              <div className={styles.text}>
                <h3 className={`${styles.pain} display`}>{pain}</h3>
                <p className={styles.offer}>{offer}</p>
                <p className={styles.description}>{description}</p>
              </div>
              <div className={styles.visual}>
                <OpeningCapsule from={mirrored ? "right" : "left"} className={styles.capsule}>
                  {drawings[id]}
                  <BranchAnchor
                    id={`${id}-capsule`}
                    thickness={THICKNESS}
                    wide={
                      mirrored
                        ? { x: "100%", y: "50%", angle: 180, from: `${id}-fork` }
                        : { x: "0", y: "50%", angle: 0, from: `${id}-fork` }
                    }
                    compact={{ x: "0", y: "50%", angle: 0, from: `${id}-lane` }}
                  />
                </OpeningCapsule>
                <TrunkAnchor id={`${id}-lane`} compact={{ x: LANE, y: "-46px", angle: 90 }} />
              </div>
              {isLast && <TrunkAnchor wide={{ x: "50%", y: "100%", angle: 90 }} />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
