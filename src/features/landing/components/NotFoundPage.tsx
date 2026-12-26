import { getContent } from "../content";
import type { Locale } from "../types";
import { ButtonLink } from "./ButtonLink";
import { FlatlinePulse } from "./FlatlinePulse";
import styles from "./NotFoundPage.module.css";
import { SiteFooter } from "./SiteFooter";
import { homeHref, SiteHeader } from "./SiteHeader";

export function NotFoundPage({ locale }: { locale: Locale }) {
  const { brand, nav, cta, notFound } = getContent(locale);
  const sectionBase = homeHref(locale);

  return (
    <div className={styles.root}>
      <div className={styles.page}>
        <SiteHeader locale={locale} brand={brand} nav={nav} cta={cta} sectionBase={sectionBase} />
        <main id="content" className={`${styles.content} gutters`}>
          <h1 className={`${styles.headline} display`}>{notFound.headline}</h1>
          <p className={styles.lead}>{notFound.lead}</p>
          <ButtonLink link={notFound.action} />
        </main>
        <FlatlinePulse className={styles.pulse} />
      </div>
      <SiteFooter brand={brand} nav={nav} sectionBase={sectionBase} />
    </div>
  );
}
