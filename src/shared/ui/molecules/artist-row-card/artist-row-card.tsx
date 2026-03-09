"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { MockArtistListItem } from "@/shared/mocks/artists-list";
import styles from "./artist-row-card.module.css";

export type ArtistRowCardProps = {
  artist: MockArtistListItem;
};

export function ArtistRowCard({ artist }: ArtistRowCardProps) {
  const t = useTranslations("Filters");
  const genresLabel = artist.genreLabelKeys.map((key) => t(key)).join(", ");

  return (
    <Link
      href={artist.href}
      className={styles.root}
      role="listitem"
    >
      <Image
        src={artist.imageSrc}
        alt={artist.name}
        width={48}
        height={48}
        className={styles.avatar}
        sizes="48px"
      />
      <div className={styles.meta}>
        <span className={styles.name}>{artist.name}</span>
        <span className={styles.tags}>
          {genresLabel} · {t(artist.countryLabelKey)} · {t(artist.coastLabelKey)}
        </span>
      </div>
      <div className={styles.popularity}>
        {artist.trend === "up" && (
          <TrendingUp className={styles.trendIcon} size={16} aria-hidden />
        )}
        {artist.trend === "down" && (
          <TrendingDown className={[styles.trendIcon, styles.trendDown].join(" ")} size={16} aria-hidden />
        )}
        <span className={styles.popularityValue}>
          {artist.popularity.toLocaleString()}
        </span>
      </div>
    </Link>
  );
}
