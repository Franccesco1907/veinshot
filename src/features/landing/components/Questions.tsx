import { TrunkAnchor } from "@/features/vein/VeinAnchor";

import type { LandingContent } from "../types";
import styles from "./Questions.module.css";

export function Questions({ content }: { content: LandingContent["questions"] }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <section
      id="questions"
      className={`${styles.section} gutters`}
      aria-labelledby="questions-headline"
    >
      <div className={styles.columns}>
        <div>
          <h2 id="questions-headline" className={`${styles.headline} display`}>
            {content.headline}
          </h2>
          <p className={styles.lead}>{content.lead}</p>
        </div>
        <div className={styles.list}>
          {content.items.map(({ question, answer }) => (
            <details key={question} className={styles.item}>
              <summary className={styles.question}>{question}</summary>
              <p className={styles.answer}>{answer}</p>
            </details>
          ))}
        </div>
      </div>
      <TrunkAnchor
        wide={{ x: "var(--lane-right)", y: "100%", angle: 90 }}
        compact={{ x: "var(--lane-left)", y: "100%", angle: 90 }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}
