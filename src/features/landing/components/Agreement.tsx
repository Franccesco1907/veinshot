import type { LandingContent } from "../types";
import styles from "./Agreement.module.css";

export function Agreement({ content }: { content: LandingContent["agreement"] }) {
  return (
    <section className={`${styles.section} gutters`} aria-labelledby="agreement-headline">
      <h2 id="agreement-headline" className={`${styles.headline} display`}>
        <span className={styles.figure}>{content.figure} </span>
        <span className={styles.claim}>{content.claim}</span>
      </h2>
      <p className={styles.detail}>{content.detail}</p>
      <ul role="list" className={styles.terms}>
        {content.terms.map(({ headline, description }) => (
          <li key={headline}>
            <h3 className={`${styles.term} display`}>{headline}</h3>
            <p className={styles.termDescription}>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
