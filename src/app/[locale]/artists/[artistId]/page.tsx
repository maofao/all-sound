import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  MainLayout,
  PlaceholderSection,
  artistPageLayoutConfig,
} from "@/shared/ui/layouts/main-layout";

type Props = {
  params: Promise<{ locale: string; artistId: string }>;
};

export default async function ArtistPage({ params }: Props) {
  const { locale, artistId } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("ArtistPage");

  const slots = {
    placeholder: <PlaceholderSection label={t("placeholder")} />,
  };

  return <MainLayout config={artistPageLayoutConfig} slots={slots} />;
}
