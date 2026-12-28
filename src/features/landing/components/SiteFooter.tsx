import type { LandingContent } from "../types";
import { Logo } from "./Logo";
import styles from "./SiteFooter.module.css";

export function SiteFooter({
  brand,
  nav,
  sectionBase = "",
}: {
  brand: LandingContent["brand"];
  nav: LandingContent["nav"];
  sectionBase?: string;
}) {
  const links = [
    ...nav.items.map(({ label, href }) => ({ label, href: `${sectionBase}${href}` })),
    brand.email,
  ];

  return (
    <footer className={`${styles.footer} gutters`}>
      <Logo className={styles.logo} />
      <nav className={styles.nav} aria-label={nav.footerLabel}>
        {links.map(({ label, href }) => (
          <a key={href} href={href} className={styles.link}>
            {label}
          </a>
        ))}
      </nav>
      <p className={styles.tagline}>Veinshot. {brand.tagline}</p>
    </footer>
  );
}
