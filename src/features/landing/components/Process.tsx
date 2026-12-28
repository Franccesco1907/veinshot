import { TrunkAnchor } from "@/features/vein/VeinAnchor";

import type { LandingContent } from "../types";
import styles from "./Process.module.css";

/** Left lane, measured from inside the section's gutter. */
const LANE = "calc(var(--lane-left) - var(--gutter-left))";

export function Process({ content }: { content: LandingContent["process"] }) {
  return (
    <section id="process" className={`${styles.section} gutters`} aria-labelledby="process-headline">
      <h2 id="process-headline" className={`${styles.headline} display`}>
        {content.headline}
      </h2>
      <div className={styles.line}>
        <TrunkAnchor wide={{ x: LANE, y: "-70px", angle: 90 }} />
        <ol role="list" className={styles.steps}>
          {content.steps.map(({ name, description }) => (
            <li key={name}>
              <TrunkAnchor
                gauge
                wide={{ x: "27px", y: "27px", angle: 0 }}
                compact={{ x: LANE, y: "20px", angle: 90 }}
              />
              <h3 className={`${styles.name} display`}>{name}</h3>
              <p className={styles.description}>{description}</p>
            </li>
          ))}
        </ol>
        <TrunkAnchor wide={{ x: "calc(100% + var(--gutter) / 2 - 90px)", y: "27px", angle: 0 }} />
        <TrunkAnchor
          wide={{ x: "calc(100% + var(--gutter) / 2)", y: "130px", angle: 90 }}
          compact={{ x: LANE, y: "100%", angle: 90 }}
        />
      </div>
    </section>
  );
}
