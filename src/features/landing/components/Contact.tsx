import type { CSSProperties, ReactNode } from "react";

import { BranchAnchor, TrunkAnchor } from "@/features/vein/VeinAnchor";

import type { LandingContent } from "../types";
import { ButtonLink } from "./ButtonLink";
import styles from "./Contact.module.css";
import {
  AutomationDrawing,
  CodeScanDrawing,
  LayersDrawing,
  WeeksDrawing,
} from "./illustrations/solutions";
import { OpeningCapsule } from "./OpeningCapsule";

const LANE = "calc(var(--lane-left) - var(--gutter-left))";
const THICKNESS = [8, 15] as const;

interface ContactCapsule {
  id: string;
  drawing: ReactNode;
  wide: { left: string; top: string; width: string };
  compactWidth: string;
  /** Height at which the capsule feeds the trunk, on wide screens. */
  outlet: string;
}

const capsules: readonly ContactCapsule[] = [
  {
    id: "contact-weeks",
    drawing: <WeeksDrawing />,
    wide: { left: "62%", top: "9%", width: "15vw" },
    compactWidth: "300px",
    outlet: "20%",
  },
  {
    id: "contact-automation",
    drawing: <AutomationDrawing />,
    wide: { left: "79%", top: "27%", width: "13vw" },
    compactWidth: "380px",
    outlet: "36%",
  },
  {
    id: "contact-scan",
    drawing: <CodeScanDrawing />,
    wide: { left: "72%", top: "42%", width: "15vw" },
    compactWidth: "340px",
    outlet: "52%",
  },
  {
    id: "contact-layers",
    drawing: <LayersDrawing />,
    wide: { left: "68%", top: "59%", width: "14vw" },
    compactWidth: "400px",
    outlet: "65%",
  },
];

/** The branches flow back into the trunk, which ends in the button. */
export function Contact({
  content,
  email,
}: {
  content: LandingContent["contact"];
  email: LandingContent["brand"]["email"];
}) {
  return (
    <section id="contact" className={`${styles.section} gutters`} aria-labelledby="contact-headline">
      <h2 id="contact-headline" className={`${styles.headline} display`}>
        {content.headline.map((line) => (
          <span key={line}>{line} </span>
        ))}
      </h2>
      <div className={styles.text}>
        <p>{content.lead}</p>
        <a className={styles.email} href={email.href}>
          {email.label}
        </a>
      </div>
      <div className={styles.field} aria-hidden="true">
        {capsules.map(({ id, drawing, wide, compactWidth }) => (
          <OpeningCapsule
            key={id}
            className={styles.capsule}
            style={
              {
                "--wide-left": wide.left,
                "--wide-top": wide.top,
                "--wide-width": wide.width,
                "--compact-width": compactWidth,
              } as CSSProperties
            }
          >
            {drawing}
            <BranchAnchor
              id={id}
              thickness={THICKNESS}
              wide={{ x: "100%", y: "50%", angle: 0, to: `${id}-outlet` }}
              compact={{ x: "0", y: "50%", angle: 180, to: `${id}-outlet` }}
            />
            <TrunkAnchor
              id={`${id}-outlet`}
              compact={{ x: LANE, y: "calc(50% + 40px)", angle: 90 }}
            />
          </OpeningCapsule>
        ))}
      </div>
      {capsules.map(({ id, outlet }) => (
        <TrunkAnchor
          key={id}
          id={`${id}-outlet`}
          wide={{ x: "var(--lane-right)", y: outlet, angle: 90 }}
        />
      ))}
      <div className={styles.action}>
        <ButtonLink link={content.action} className={styles.button} />
        <TrunkAnchor
          wide={{ x: "100%", y: "50%", angle: 180 }}
          compact={{ x: "0", y: "50%", angle: 0 }}
        />
      </div>
    </section>
  );
}
