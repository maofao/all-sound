import type { ReactNode } from "react";
import styles from "./carousel.module.css";

export type CarouselProps = {
  children: ReactNode;
  ariaLabel?: string;
};

export function Carousel({ children, ariaLabel = "Carousel" }: CarouselProps) {
  return (
    <div className={styles.viewport} aria-label={ariaLabel}>
      <div className={styles.track} role="list">
        {children}
        {children}
      </div>
    </div>
  );
}
