import type { ElementType, ReactNode } from "react";
import styles from "./footer.module.css";

export type FooterColumn = {
  title: string;
  links: { href: string; label: string }[];
};

export type FooterProps = {
  brand: ReactNode;
  columns: FooterColumn[];
  copyright: string;
  linkComponent?: ElementType<{ href: string; children: ReactNode; className?: string }>;
  className?: string;
};

export function Footer({
  brand,
  columns,
  copyright,
  linkComponent: Link = "a",
  className,
}: FooterProps) {
  return (
    <footer className={[styles.wrapper, className].filter(Boolean).join(" ")}>
      <div className={styles.inner}>
        <div className={styles.brand}>{brand}</div>
        <div className={styles.grid} role="navigation" aria-label="Footer">
          {columns.map((col, i) => (
            <div key={i} className={styles.column}>
              <h3 className={styles.columnTitle}>{col.title}</h3>
              <ul className={styles.list}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={styles.copyright}>{copyright}</p>
      </div>
    </footer>
  );
}
