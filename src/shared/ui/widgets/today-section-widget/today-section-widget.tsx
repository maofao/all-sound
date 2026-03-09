import Image from "next/image";
import { getTranslations } from "next-intl/server";
import styles from "./today-section-widget.module.css";

const SECTION_IMAGE = "/images/ye1.jpg";

export type TodaySectionWidgetProps = {
  imageOnly?: boolean;
};

export async function TodaySectionWidget({ imageOnly }: TodaySectionWidgetProps = {}) {
  const t = await getTranslations("TodaySection");
  if (imageOnly) {
    return (
      <figure className={styles.figure}>
        <Image
          src={SECTION_IMAGE}
          alt=""
          width={400}
          height={300}
          className={styles.image}
          sizes="(max-width: 768px) 100vw, 400px"
        />
        <figcaption className={styles.caption}>{t("caption")}</figcaption>
      </figure>
    );
  }
  return (
    <section className={styles.section} aria-labelledby="today-section-title">
      <h2 id="today-section-title" className={styles.title}>
        {t("title")}
      </h2>
      <div className={styles.row}>
        <p className={styles.text}>{t("body")}</p>
        <figure className={styles.figure}>
          <Image
            src={SECTION_IMAGE}
            alt=""
            width={400}
            height={300}
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <figcaption className={styles.caption}>{t("caption")}</figcaption>
        </figure>
      </div>
    </section>
  );
}
