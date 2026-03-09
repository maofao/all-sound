"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useAuth } from "@/shared/contexts/auth-context";
import { Header } from "@/shared/ui/organisms/header";
import { NavLinks } from "@/shared/ui/organisms/nav-links";
import { SearchBarWidget } from "@/shared/ui/widgets/search-bar-widget";

export function HeaderWidget() {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const { user } = useAuth();

  const navItems = [
    { href: "/", label: t("nav.home") },
    { href: "/artists", label: t("nav.artists") },
    { href: "/bible", label: t("nav.bible") },
    { href: "/review", label: t("nav.review") },
    { href: "/balling", label: t("nav.balling") },
    { href: "/profile", label: t("nav.profile") },
  ];

  const logoText = user ? `Allsound's (${user.name})` : "Allsound";

  return (
    <Header
      logo={<Link href="/">{logoText}</Link>}
      nav={
        <NavLinks
          items={navItems}
          activeHref={pathname}
          linkComponent={Link}
        />
      }
      actions={
        <div style={{ width: "100%", maxWidth: "200px" }}>
          <SearchBarWidget />
        </div>
      }
    />
  );
}
