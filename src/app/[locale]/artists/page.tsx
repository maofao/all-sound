import { setRequestLocale } from "next-intl/server";
import { MainLayout, artistsPageLayoutConfig } from "@/shared/ui/layouts/main-layout";
import { SearchBarSection } from "@/shared/ui/widgets/search-bar-widget";
import { FiltersWidget } from "@/shared/ui/widgets/filters-widget";
import { ArtistsListWidget } from "@/shared/ui/widgets/artists-list-widget";
import { artistsFilterGroups } from "@/shared/config/artists-filters";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ArtistsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const slots = {
    searchBar: <SearchBarSection />,
    filters: <FiltersWidget groups={artistsFilterGroups} />,
    content: <ArtistsListWidget />,
  };

  return <MainLayout config={artistsPageLayoutConfig} slots={slots} />;
}
