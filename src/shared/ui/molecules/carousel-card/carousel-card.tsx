import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import styles from "./carousel-card.module.css";

export type CarouselCardProps = {
  image: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  href?: string;
  className?: string;
};

export function CarouselCard({
  image,
  title,
  description,
  href,
  className,
}: CarouselCardProps) {
  const content = (
    <>
      <div className={styles.imageWrap}>{image}</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        {description != null ? (
          <p className={styles.description}>{description}</p>
        ) : null}
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={[styles.root, styles.link, className].filter(Boolean).join(" ")}
        role="listitem"
      >
        {content}
      </Link>
    );
  }

  return (
    <article className={[styles.root, className].filter(Boolean).join(" ")} role="listitem">
      {content}
    </article>
  );
}
