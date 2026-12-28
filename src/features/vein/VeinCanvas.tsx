"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { gaugeProgress, runsDown } from "./gauge";
import type { Beat, IntroTimeline } from "./intro";
import type { VeinNetwork, VeinPoint } from "./types";
import { useVeinNetwork } from "./useVeinNetwork";
import styles from "./VeinCanvas.module.css";

const TRUNK_ID = "vein-trunk";
const FRONT_CLIP_ID = "vein-front";
const maskId = (id: string) => `vein-intro-${id}`;

/**
 * Draws the vein behind and in front of the page sections. The sections stay
 * server-rendered; they only place the anchors the vein goes through.
 */
export function VeinCanvas({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { phase, network, timeline } = useVeinNetwork(rootRef);

  return (
    <div ref={rootRef} data-vein-phase={phase} className={styles.root}>
      {network && (
        <>
          <Vessels network={network} timeline={timeline} />
          {network.front && <FrontTrunk network={network} front={network.front} />}
          {network.gauge && <VeinGauge nodes={network.gauge} thickness={network.thickness} />}
        </>
      )}
      {children}
    </div>
  );
}

function Vessel({ body, highlight }: { body: string; highlight: string }) {
  return (
    <>
      <path d={body} className={styles.body} />
      <path d={highlight} className={styles.highlight} />
    </>
  );
}

function Vessels({
  network: { width, height, trunk, branches },
  timeline,
}: {
  network: VeinNetwork;
  timeline: IntroTimeline | null;
}) {
  const mask = (id: string) => (timeline ? `url(#${maskId(id)})` : undefined);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={`${styles.layer} ${styles.back}`}
      aria-hidden="true"
      focusable="false"
    >
      {timeline && (
        <defs>
          <IntroMask
            id="trunk"
            path={trunk.path}
            length={trunk.length}
            until={trunk.introLength}
            bottom={trunk.introBottom}
            beat={timeline.trunk}
          />
          {branches.map(
            ({ id, path, length }) =>
              timeline.branches[id] && (
                <IntroMask
                  key={id}
                  id={id}
                  path={path}
                  length={length}
                  until={length}
                  bottom={trunk.introBottom}
                  beat={timeline.branches[id]}
                />
              ),
          )}
        </defs>
      )}
      {branches.map(({ id, body, highlight }) => (
        <g key={id} mask={timeline?.branches[id] && mask(id)}>
          <Vessel body={body} highlight={highlight} />
        </g>
      ))}
      <g id={TRUNK_ID} mask={mask("trunk")}>
        {trunk.pieces.map((piece, index) => (
          <Vessel key={index} {...piece} />
        ))}
      </g>
    </svg>
  );
}

/** Reveals a vessel by growing a thick stroke along its centreline, only as far as `bottom`. */
function IntroMask({
  id,
  path,
  length,
  until,
  bottom,
  beat,
}: {
  id: string;
  path: string;
  length: number;
  until: number;
  bottom: number;
  beat: Beat;
}) {
  return (
    <mask id={maskId(id)} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height={bottom}>
      <path
        d={path}
        className={styles.grow}
        style={
          {
            "--from": length,
            "--to": length - until,
            strokeDasharray: length,
            animationDelay: `${beat.delay}s`,
            animationDuration: `${beat.duration}s`,
          } as CSSProperties
        }
      />
    </mask>
  );
}

/** The same trunk again, only where it has to cross in front of the content. */
function FrontTrunk({
  network: { width, height },
  front: { top, bottom },
}: {
  network: VeinNetwork;
  front: { top: number; bottom: number };
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={`${styles.layer} ${styles.front}`}
      aria-hidden="true"
      focusable="false"
    >
      <clipPath id={FRONT_CLIP_ID}>
        <rect x="0" y={top} width={width} height={Math.max(0, bottom - top)} />
      </clipPath>
      <g clipPath={`url(#${FRONT_CLIP_ID})`}>
        <use href={`#${TRUNK_ID}`} />
      </g>
    </svg>
  );
}

/** A stretch of the vein that fills as the visitor reads the steps along it. */
function VeinGauge({ nodes, thickness }: { nodes: readonly VeinPoint[]; thickness: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const vertical = runsDown(nodes);
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  const box = vertical
    ? {
        left: first.x - thickness / 2,
        top: first.y,
        width: thickness,
        height: last.y - first.y,
      }
    : {
        left: first.x,
        top: first.y - thickness / 2,
        width: last.x - first.x,
        height: thickness,
      };

  useEffect(() => {
    const gauge = ref.current;
    if (!gauge) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top } = gauge.getBoundingClientRect();
      const progress = gaugeProgress(nodes, top, window.innerHeight);
      gauge.style.setProperty("--vein-gauge", progress.toFixed(3));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [nodes]);

  return (
    <div ref={ref} className={styles.gauge} data-vertical={vertical} aria-hidden="true">
      <span className={styles.gaugeTrack} style={box} />
      <span className={styles.gaugeFill} style={box} />
      {nodes.map((node, index) => (
        <span
          key={index}
          className={styles.gaugeNode}
          style={
            {
              left: node.x,
              top: node.y,
              "--at": index === 0 ? 0.02 : index / (nodes.length - 1) - 0.02,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
