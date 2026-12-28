import Link from "next/link";

import { TrunkAnchor } from "@/features/vein/VeinAnchor";

import type { LandingContent, Locale } from "../types";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

const localeLinks: { locale: Locale; label: string; name: string; href: string }[] = [
  { locale: "en", label: "EN", name: "English", href: "/en" },
  { locale: "es", label: "ES", name: "Español", href: "/es" },
];

export function homeHref(locale: Locale): string {
  return locale === "en" ? "/" : `/${locale}`;
}

export function SiteHeader({
  locale,
  brand,
  nav,
  cta,
  sectionBase = "",
}: {
  locale: Locale;
  brand: LandingContent["brand"];
  nav: LandingContent["nav"];
  cta: LandingContent["cta"];
  /** Path of the page that holds the sections, when it is not this one. */
  sectionBase?: string;
}) {
  return (
    <header className={`${styles.header} gutters`}>
      <Link href={homeHref(locale)} className={styles.logo} aria-label={brand.homeLabel}>
        <span className={styles.mark}>
          <Logo />
          <TrunkAnchor
            wide={{ x: "99.8%", y: "37%", angle: 0 }}
            compact={{ x: "99.8%", y: "37%", angle: 70 }}
          />
        </span>
      </Link>
      <nav className={styles.nav} aria-label={nav.label}>
        {nav.items.map(({ label, href }) => (
          <a key={href} href={`${sectionBase}${href}`} className={styles.link}>
            {label}
          </a>
        ))}
      </nav>
      <nav className={styles.locales} aria-label={nav.localeLabel}>
        {localeLinks.map((link) => (
          // A document load, not a client navigation: the router can answer from its
          // cache, and then the proxy would not store the chosen language.
          <a
            key={link.locale}
            href={link.href}
            hrefLang={link.locale}
            lang={link.locale}
            aria-label={`${link.label}, ${link.name}`}
            aria-current={locale === link.locale ? "true" : undefined}
            className={styles.link}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <ButtonLink
        link={{ ...cta, href: `${sectionBase}${cta.href}` }}
        className={styles.cta}
      />
    </header>
  );
}
