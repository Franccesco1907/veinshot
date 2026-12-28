import type { Link } from "../types";
import styles from "./ButtonLink.module.css";

export function ButtonLink({
  link,
  tone = "arterial",
  className = "",
}: {
  link: Link;
  tone?: "arterial" | "bone";
  className?: string;
}) {
  return (
    <a href={link.href} className={`${styles.button} ${styles[tone]} ${className}`}>
      {link.label}
    </a>
  );
}
