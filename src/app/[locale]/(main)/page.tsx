import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Button } from "@/shared/ui/atoms/button";
import { VinylRecordIcon } from "@/shared/ui/atoms/icons";
import {
  MainLayout,
  HeroSection,
  CtaSection,
  PlaceholderSection,
  mainPageLayoutConfig,
} from "@/shared/ui/layouts/main-layout";
import { Link } from "@/i18n/navigation";
import { Card } from "@/shared/ui/molecules/card";
import { LeaderboardWidget } from "@/shared/ui/widgets/leaderboard-widget";
import { LatestChangesWidget } from "@/shared/ui/widgets/latest-changes-widget";
import { PopularArtistsWidget } from "@/shared/ui/widgets/popular-artists-widget";
import { TodaySectionWidget } from "@/shared/ui/widgets/today-section-widget";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function MainPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("MainPage");

  const slots = {
    hero: <HeroSection title={t("title")} />,
    cta: (
      <CtaSection variant="text">
        {t("heroText")}
      </CtaSection>
    ),
    placeholder: <PlaceholderSection label="Widget" />,
    todaySection: <TodaySectionWidget imageOnly />,
    leaderboard: <LeaderboardWidget />,
    latestChanges: <LatestChangesWidget />,
    popularArtists: <PopularArtistsWidget />,
    card: (
      <Card
        image={
          <Image
            src="/images/ye1.jpg"
            alt={t("cardTitle")}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
          />
        }
      >
        <h3>{t("cardTitle")}</h3>
        <p>{t("cardDescription")}</p>
        <Link href="/review" data-card-action>
          <Button variant="primary">{t("cardCta")}</Button>
        </Link>
      </Card>
    ),
  };

  return <MainLayout config={mainPageLayoutConfig} slots={slots} />;
}
