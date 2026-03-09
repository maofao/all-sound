import type { ImgHTMLAttributes, ReactNode } from "react";
import styles from "./card.module.css";

export type CardProps = {
  image: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Card({ image, children, className }: CardProps) {
  return (
    <article className={[styles.root, className].filter(Boolean).join(" ")}>
      <div className={styles.imageWrap}>{image}</div>
      <div className={styles.content}>{children}</div>
    </article>
  );
}

export type CardImageProps = ImgHTMLAttributes<HTMLImageElement>;

export function CardImage({ alt = "", className, ...props }: CardImageProps) {
  return (
    <img
      alt={alt}
      className={[styles.image, className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
