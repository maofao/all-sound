import { getTranslations } from "next-intl/server";
import { getLeaderboard } from "@/features/leaderboard";
import { LeaderboardTable } from "@/shared/ui/organisms/leaderboard-table";
import styles from "./leaderboard-widget.module.css";

export async function LeaderboardWidget() {
  const t = await getTranslations("Leaderboard");
  const data = getLeaderboard();
  return (
    <section aria-labelledby="leaderboard-title">
      <h2 id="leaderboard-title" className={styles.title}>
        {t("title")}
      </h2>
      <LeaderboardTable data={data} />
    </section>
  );
}
