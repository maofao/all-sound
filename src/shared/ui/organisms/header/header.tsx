import type { ReactNode } from "react";
import styles from "./header.module.css";

export type HeaderProps = {
  logo: ReactNode;
  nav: ReactNode;
  actions?: ReactNode;
  className?: string;
};

export function Header({ logo, nav, actions, className }: HeaderProps) {
  return (
    <header className={[styles.wrapper, className].filter(Boolean).join(" ")}>
      <div className={styles.inner}>
        <div className={styles.logo}>{logo}</div>
        <nav className={styles.nav} aria-label="Main">
          {nav}
        </nav>
        {actions != null ? <div className={styles.actions}>{actions}</div> : null}
      </div>
    </header>
  );
}
