"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Footer } from "@/shared/ui/organisms/footer";
import { mockFooterColumns } from "@/shared/mocks";

export function FooterWidget() {
  const t = useTranslations("Footer");

  const columns = mockFooterColumns.map((col) => ({
    title: t(col.titleKey),
    links: col.links.map((link) => ({
      href: link.href,
      label: t(link.labelKey),
    })),
  }));

  return (
    <Footer
      brand={<Link href="/">{t("brand")}</Link>}
      columns={columns}
      copyright={t("copyright")}
      linkComponent={Link}
    />
  );
}
