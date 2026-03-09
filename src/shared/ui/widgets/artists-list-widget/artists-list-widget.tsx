import { mockArtistsList } from "@/shared/mocks";
import { ArtistRowCard } from "@/shared/ui/molecules/artist-row-card";
import styles from "./artists-list-widget.module.css";

export function ArtistsListWidget() {
  return (
    <section className={styles.section} role="list" aria-label="Список артистов">
      {mockArtistsList.map((artist) => (
        <ArtistRowCard key={artist.id} artist={artist} />
      ))}
    </section>
  );
}
