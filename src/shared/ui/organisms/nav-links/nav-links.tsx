import type { ElementType, ReactNode } from "react";
import styles from "./nav-links.module.css";

export type NavLinkItem = {
  href: string;
  label: ReactNode;
};

export type NavLinksProps = {
  items: NavLinkItem[];
  activeHref?: string;
  linkComponent?: ElementType<{ href: string; children: ReactNode; className?: string; "aria-current"?: "page" }>;
};

export function NavLinks({ items, activeHref, linkComponent: Link = "a" }: NavLinksProps) {
  return (
    <>
      {items.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={styles.link}
          aria-current={activeHref === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </>
  );
}
