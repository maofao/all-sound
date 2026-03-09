import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { mockPopularArtists } from "@/shared/mocks";
import styles from "./popular-artists-widget.module.css";

export async function PopularArtistsWidget() {
  const t = await getTranslations("PopularArtists");
  return (
    <section className={styles.section} aria-labelledby="popular-artists-title">
      <div className={styles.header}>
        <h2 id="popular-artists-title" className={styles.title}>
          {t("title")}
        </h2>
        <Link href="/artists" className={styles.seeAll}>
          {t("seeAll")}
        </Link>
      </div>
      <div className={styles.grid} role="list">
        {mockPopularArtists.map((artist) => (
          <Link
            key={artist.id}
            href={artist.href}
            className={styles.link}
            role="listitem"
          >
            <Image
              src={artist.imageSrc}
              alt={artist.name}
              width={80}
              height={80}
              className={styles.avatar}
              sizes="80px"
            />
            <span className={styles.name}>{artist.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
