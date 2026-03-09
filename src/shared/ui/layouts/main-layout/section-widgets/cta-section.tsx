import type { ReactNode } from "react";
import styles from "./cta-section.module.css";

export type CtaSectionProps = {
  children: ReactNode;
  variant?: "default" | "text";
  title?: string;
};

export function CtaSection({ children, variant = "default", title }: CtaSectionProps) {
  return (
    <div className={styles.root}>
      {variant === "text" ? (
        <div className={styles.textBlock}>
          {title != null ? <h2 className={styles.blockTitle}>{title}</h2> : null}
          <p className={styles.text}>{children}</p>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
