import type { ReactNode } from "react";
import styles from "./hero-section.module.css";

export type HeroSectionProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
};

export function HeroSection({ title, subtitle, children }: HeroSectionProps) {
  return (
    <section className={styles.root} aria-labelledby="hero-title">
      <h1 id="hero-title" className={styles.title}>
        {title}
      </h1>
      {subtitle != null ? <p className={styles.subtitle}>{subtitle}</p> : null}
      {children}
    </section>
  );
}
