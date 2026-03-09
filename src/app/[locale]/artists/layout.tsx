import { HeaderWidget } from "@/shared/ui/widgets/header-widget";
import { FooterWidget } from "@/shared/ui/widgets/footer-widget";

export default function ArtistsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HeaderWidget />
      <div style={{ paddingTop: "var(--header-height)" }}>{children}</div>
      <FooterWidget />
    </>
  );
}
