import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Carousel } from "@/shared/ui/molecules/carousel";
import { CarouselCard } from "@/shared/ui/molecules/carousel-card";
import { mockLatestChanges } from "@/shared/mocks";
import styles from "./latest-changes-widget.module.css";

export async function LatestChangesWidget() {
  const t = await getTranslations("LatestChanges");
  return (
    <section className={styles.section} aria-labelledby="latest-changes-title">
      <h2 id="latest-changes-title" className={styles.title}>
        {t("title")}
      </h2>
      <Carousel ariaLabel={t("ariaLabel")}>
        {mockLatestChanges.map((item) => (
          <CarouselCard
            key={item.id}
            href={item.href}
            image={
              <Image
                src={item.imageSrc}
                alt={item.title}
                width={180}
                height={180}
                sizes="180px"
              />
            }
            title={item.title}
            description={item.description}
          />
        ))}
      </Carousel>
    </section>
  );
}
