import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import "@/shared/ui/styles/globals.css";

const oswald = Oswald({
  weight: ["200", "300"],
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Allsound",
  description: "Allsound",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={oswald.className}>{children}</body>
    </html>
  );
}
