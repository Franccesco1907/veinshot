import type { CSSProperties, ReactNode } from "react";

import { TrunkAnchor } from "@/features/vein/VeinAnchor";

import type { LandingContent, Project, ProjectId } from "../types";
import { ButtonLink } from "./ButtonLink";
import {
  BulletinsDrawing,
  CalendarDrawing,
  CitedAnswerDrawing,
  RouteDrawing,
} from "./illustrations/projects";
import { ProjectFilm } from "./ProjectFilm";
import { ProjectStack } from "./ProjectStack";
import { ProjectWindow } from "./ProjectWindow";
import styles from "./Work.module.css";

const LANE_START = { x: "var(--lane-left)", y: "0", angle: 90 };
const LANE_END = { x: "var(--lane-left)", y: "100%", angle: 90 };

/** The longest word sets how large a title can be without leaving its column. */
const fitWord = (title: string) =>
  ({
    "--longest-word": Math.max(...title.split(" ").map((word) => word.length)),
  }) as CSSProperties;

/** One full-screen colour band per project; each one slides over the one before. */
export function Work({ content, cta }: { content: LandingContent["work"]; cta: LandingContent["cta"] }) {
  const drawings: Record<Exclude<ProjectId, "tcaps">, ReactNode> = {
    chatbot: <CitedAnswerDrawing />,
    visa: <CalendarDrawing months={content.months} />,
    novaris: <BulletinsDrawing />,
    ruvia: <RouteDrawing />,
  };

  const media = ({ id, mediaAlt }: Project) =>
    id === "tcaps" ? (
      <div className={styles.window}>
        <ProjectFilm
          src="/work/tcaps.mp4"
          poster="/work/tcaps.jpg"
          label={mediaAlt}
          labels={content.film}
        />
      </div>
    ) : (
      <ProjectWindow label={mediaAlt} className={styles.window}>
        {drawings[id]}
      </ProjectWindow>
    );

  return (
    <section id="work" className={styles.section} aria-labelledby="work-headline">
      <TrunkAnchor wide={LANE_START} compact={LANE_START} />
      <div className={`${styles.intro} gutters`}>
        <h2
          id="work-headline"
          className={`${styles.headline} display`}
          style={fitWord(content.headline)}
        >
          {content.headline}
        </h2>
        <p className={styles.lead}>{content.lead}</p>
      </div>

      <ProjectStack className={styles.stack}>
        <TrunkAnchor wide={LANE_START} compact={LANE_START} />
        {content.projects.map((project) => (
          <article key={project.id} className={`${styles.band} gutters`} data-project={project.id}>
            <div className={styles.text}>
              <h3 className={`${styles.name} display`} style={fitWord(project.name)}>
                {project.name}
              </h3>
              <div className={styles.about}>
                <p className={styles.description}>{project.description}</p>
                {project.href ? (
                  <a className={styles.stage} href={project.href}>
                    {project.stage}
                  </a>
                ) : (
                  <p className={styles.stage}>{project.stage}</p>
                )}
              </div>
            </div>
            {media(project)}
          </article>
        ))}
        <article className={`${styles.band} gutters`} data-project="yours" data-vein-front-end>
          <div className={styles.text}>
            <h3 className={`${styles.name} display`} style={fitWord(content.yours.name)}>
              {content.yours.name}
            </h3>
            <div className={styles.about}>
              <p className={styles.description}>{content.yours.description}</p>
              <ButtonLink link={cta} tone="bone" className={styles.action} />
            </div>
          </div>
          <div className={styles.window} aria-hidden="true">
            <span className={styles.plus} />
          </div>
        </article>
        <TrunkAnchor wide={LANE_END} compact={LANE_END} />
      </ProjectStack>
      <div className={`${styles.note} gutters`}>
        <p>{content.note}</p>
      </div>
    </section>
  );
}
