import type { CSSProperties } from "react";

import { Drawing, step } from "./Drawing";
import styles from "./Drawing.module.css";

const WIDTH = 560;
const HEIGHT = 236;

/** Six weeks as six vials: four are full, two may not be needed. */
export function WeeksDrawing() {
  const vial = { y: 53, width: 44, height: 130, rx: 22 };
  const position = (index: number) => 103 + index * 62;

  return (
    <Drawing width={WIDTH} height={HEIGHT} background="var(--color-wine)">
      {[0, 1, 2, 3].map((week) => (
        <g key={week}>
          <rect
            {...vial}
            x={position(week)}
            className={`${styles.arterial} ${styles.growUp}`}
            style={step(week)}
          />
          <rect {...vial} x={position(week)} fill="none" stroke="var(--color-bone)" strokeWidth="6" />
        </g>
      ))}
      {[4, 5].map((week) => (
        <rect
          key={week}
          {...vial}
          x={position(week)}
          fill="none"
          stroke="var(--color-petal)"
          strokeWidth="6"
          strokeDasharray="11 10"
        />
      ))}
    </Drawing>
  );
}

/** Data, logic and interface stacked into one product. */
export function LayersDrawing() {
  const layer = { x: 105, width: 350, height: 52, rx: 26 };

  return (
    <Drawing width={WIDTH} height={HEIGHT} background="var(--color-bone)">
      <path className={styles.line} d="M210 70V166M350 70V166" stroke="var(--color-wine)" strokeWidth="12" />
      <rect {...layer} y="26" className={`${styles.petal} ${styles.growRight}`} style={step(4)} />
      <rect {...layer} y="92" className={`${styles.arterial} ${styles.growRight}`} style={step(2)} />
      <rect {...layer} y="158" className={`${styles.wine} ${styles.growRight}`} style={step(0)} />
      <g className={styles.wine}>
        {[137, 162, 187].map((cx) => (
          <circle key={cx} cx={cx} cy="52" r="8" />
        ))}
        <rect x="222" y="45" width="150" height="14" rx="7" />
      </g>
      <path className={styles.line} d="M151 118H222M244 118H315" stroke="var(--color-bone)" strokeWidth="6" />
      {[140, 233, 326].map((cx) => (
        <circle key={cx} className={styles.bone} cx={cx} cy="118" r="11" />
      ))}
      {[130, 206, 282, 358].map((x) => (
        <rect key={x} className={styles.petal} x={x} y="177" width="64" height="14" rx="7" />
      ))}
    </Drawing>
  );
}

/** Three manual tasks go through one node and come out done. */
export function AutomationDrawing() {
  const tasks = [
    { y: 32, mark: 48, path: "M166 56C226 56 206 118 256 118" },
    { y: 94, mark: 34, path: "M166 118H256" },
    { y: 156, mark: 42, path: "M166 180C226 180 206 118 256 118" },
  ];

  return (
    <Drawing width={WIDTH} height={HEIGHT} background="var(--color-petal)">
      <g stroke="var(--color-wine)" strokeWidth="9">
        {tasks.map(({ path }, index) => (
          <path
            key={path}
            className={`${styles.line} ${styles.draw}`}
            pathLength="1"
            d={path}
            style={step(index)}
          />
        ))}
        <path className={`${styles.line} ${styles.draw}`} pathLength="1" d="M326 118H376" style={step(4)} />
      </g>
      {tasks.map(({ y, mark }) => (
        <g key={y}>
          <rect className={styles.bone} x="84" y={y} width="82" height="48" rx="14" />
          <rect className={styles.arterial} x="98" y={y + 18} width={mark} height="12" rx="6" />
        </g>
      ))}
      <circle className={`${styles.arterial} ${styles.pop}`} cx="292" cy="118" r="44" style={step(3)} />
      <path
        className={styles.line}
        d="M266 118H280L288 98L298 138L305 118H318"
        stroke="var(--color-bone)"
        strokeWidth="7"
      />
      <g className={styles.pop} style={step(5)}>
        <rect className={styles.wine} x="376" y="66" width="116" height="104" rx="30" />
        <path className={styles.line} d="M412 119L428 135L458 102" stroke="var(--color-bone)" strokeWidth="11" />
      </g>
    </Drawing>
  );
}

/** Code read line by line, with the parts that need work marked. */
export function CodeScanDrawing() {
  const lines: { x: number; y: number; width: number; tone: "bone" | "petal" | "arterial" }[] = [
    { x: 112, y: 42, width: 92, tone: "petal" },
    { x: 216, y: 42, width: 140, tone: "bone" },
    { x: 140, y: 76, width: 74, tone: "bone" },
    { x: 226, y: 76, width: 176, tone: "arterial" },
    { x: 140, y: 110, width: 196, tone: "bone" },
    { x: 168, y: 144, width: 126, tone: "arterial" },
    { x: 306, y: 144, width: 62, tone: "petal" },
    { x: 112, y: 178, width: 110, tone: "bone" },
    { x: 234, y: 178, width: 66, tone: "bone" },
  ];

  return (
    <Drawing width={WIDTH} height={HEIGHT} background="var(--color-ink)">
      {lines.map(({ x, y, width, tone }) => (
        <rect key={`${x}-${y}`} className={styles[tone]} x={x} y={y} width={width} height="18" rx="9" />
      ))}
      <rect
        className={`${styles.petal} ${styles.scan}`}
        style={{ "--from-x": "-330px" } as CSSProperties}
        x="432"
        y="16"
        width="9"
        height="204"
        rx="4.5"
      />
    </Drawing>
  );
}
