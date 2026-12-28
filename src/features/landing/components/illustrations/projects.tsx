import type { CSSProperties } from "react";

import { Drawing, step } from "./Drawing";
import styles from "./Drawing.module.css";

// Each project keeps its own palette, so these drawings carry their own colours.
const WIDTH = 800;
const HEIGHT = 400;

/** An answer that points at the sentence of the report it comes from. */
export function CitedAnswerDrawing() {
  return (
    <Drawing width={WIDTH} height={HEIGHT} background="#473a7d">
      <rect x="112" y="66" width="236" height="268" rx="24" fill="#f4f5f9" />
      <g fill="#c3bce6">
        <rect x="142" y="98" width="116" height="18" rx="9" />
        <rect x="142" y="134" width="176" height="18" rx="9" />
        <rect x="142" y="170" width="146" height="18" rx="9" />
        <rect x="142" y="264" width="176" height="18" rx="9" />
        <rect x="142" y="298" width="96" height="18" rx="9" />
      </g>
      <rect className={styles.growRight} x="130" y="204" width="200" height="44" rx="22" fill="#5bd0a8" />
      <rect x="148" y="217" width="140" height="18" rx="9" fill="#16182a" />
      <path
        className={`${styles.line} ${styles.draw}`}
        pathLength="1"
        d="M330 226C390 226 380 190 442 190"
        stroke="#5bd0a8"
        strokeWidth="12"
      />
      <path
        d="M476 98H662a34 34 0 0 1 34 34V252a34 34 0 0 1 -34 34H512L468 322V285A34 34 0 0 1 442 252V132a34 34 0 0 1 34 -34Z"
        fill="#fff"
      />
      <g fill="#473a7d">
        <rect x="474" y="128" width="186" height="18" rx="9" />
        <rect x="474" y="160" width="140" height="18" rx="9" />
        <rect x="474" y="192" width="166" height="18" rx="9" />
      </g>
      <g className={styles.pop}>
        <rect x="474" y="224" width="92" height="40" rx="20" fill="#5bd0a8" />
        <text
          x="520"
          y="253"
          fontFamily="var(--font-sans)"
          fontWeight="600"
          fontSize="28"
          textAnchor="middle"
          fill="#16182a"
        >
          10-K
        </text>
      </g>
    </Drawing>
  );
}

const CALENDAR_ROWS = [182, 229, 276];
const CALENDAR_COLUMNS = [0, 1, 2, 3, 4];

function CalendarMonth({
  x,
  label,
  header,
  /** Day that is drawn apart, as [column, row]. */
  marked,
}: {
  x: number;
  label: string;
  header: string;
  marked: readonly [number, number];
}) {
  return (
    <g>
      <rect x={x} y="82" width="262" height="236" rx="22" fill="#fff" />
      <path d={`M${x} 144V104a22 22 0 0 1 22-22H${x + 240}a22 22 0 0 1 22 22V144Z`} fill={header} />
      <text x={x + 26} y="125" fill="#fff" fontFamily="var(--font-sans)" fontWeight="600" fontSize="34">
        {label}
      </text>
      <g fill="#dfe1e2">
        {CALENDAR_ROWS.flatMap((cy, row) =>
          CALENDAR_COLUMNS.filter((column) => column !== marked[0] || row !== marked[1]).map(
            (column) => <circle key={`${column}-${row}`} cx={x + 41 + column * 45} cy={cy} r="13" />,
          ),
        )}
      </g>
    </g>
  );
}

/** An appointment that moves two months closer. */
export function CalendarDrawing({ months }: { months: readonly [string, string] }) {
  return (
    <Drawing width={WIDTH} height={HEIGHT} background="#f0f0f0">
      <CalendarMonth x={110} label={months[0]} header="#162e51" marked={[1, 1]} />
      <CalendarMonth x={428} label={months[1]} header="#565c65" marked={[3, 1]} />
      <circle cx="604" cy="229" r="15" fill="none" stroke="#565c65" strokeWidth="6" />
      <path
        className={`${styles.line} ${styles.draw}`}
        pathLength="1"
        d="M588 236C500 300 320 320 214 244"
        stroke="#b50909"
        strokeWidth="9"
      />
      <circle
        className={styles.hop}
        style={{ "--from-x": "408px" } as CSSProperties}
        cx="196"
        cy="229"
        r="23"
        fill="#005ea2"
      />
    </Drawing>
  );
}

/** Two bulletins a day with the sound of the voice between them. */
export function BulletinsDrawing() {
  const wave = [50, 112, 73, 162, 101, 196, 84, 134, 45];

  return (
    <Drawing width={WIDTH} height={HEIGHT} background="var(--color-arterial)">
      <g
        className={styles.bone}
        fontFamily="var(--font-display)"
        fontWeight="900"
        fontSize="118"
        letterSpacing="-2"
        textAnchor="middle"
      >
        <text x="184" y="241">
          08:00
        </text>
        <text x="616" y="241">
          18:00
        </text>
      </g>
      <g className={styles.petal}>
        {wave.map((height, index) => (
          <rect
            key={index}
            className={styles.pop}
            x={322 + index * 18}
            y={200 - height / 2}
            width="12"
            height={height}
            rx="6"
            style={step(index)}
          />
        ))}
      </g>
    </Drawing>
  );
}

const ROUTE = "M150 250C250 90 340 90 410 180S560 320 650 140";

/** A motorcycle on its way from the passenger to the destination. */
export function RouteDrawing() {
  return (
    <Drawing width={WIDTH} height={HEIGHT} background="#dde9df">
      <path d="M-20 330C200 280 480 390 820 318V420H-20Z" fill="#bfd9dc" />
      <path
        d="M-20 92L820 190M240 -20L160 420M470 -20L560 420M-20 250L820 60"
        fill="none"
        stroke="#f7f8f1"
        strokeWidth="22"
      />
      <path
        className={styles.line}
        d={ROUTE}
        stroke="#2a7657"
        strokeWidth="15"
      />
      <circle cx="150" cy="250" r="26" fill="#184e3a" stroke="#fff" strokeWidth="8" />
      <circle cx="150" cy="250" r="8" fill="#d9f06b" />
      <circle cx="650" cy="140" r="26" fill="#132018" stroke="#fff" strokeWidth="8" />
      <g className={styles.ride} style={{ offsetPath: `path("${ROUTE}")` }}>
        <circle r="36" fill="#d9f06b" stroke="#184e3a" strokeWidth="7" />
        <g fill="none" stroke="#184e3a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-15" cy="10" r="7.5" />
          <circle cx="16" cy="10" r="7.5" />
          <path d="M16 10L8 -13H2" />
          <path d="M-22 -6H-6C-4 -11 7 -12 10 -5L7 3L4 11H-5L-9 1Z" fill="#184e3a" strokeWidth="2.5" />
        </g>
      </g>
    </Drawing>
  );
}
