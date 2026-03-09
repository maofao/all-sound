export type MockFooterLink = {
  href: string;
  labelKey: string;
};

export type MockFooterColumn = {
  titleKey: string;
  links: MockFooterLink[];
};

export const mockFooterColumns: MockFooterColumn[] = [
  {
    titleKey: "navTitle",
    links: [
      { href: "/", labelKey: "nav.home" },
      { href: "/artists", labelKey: "nav.artists" },
      { href: "/review", labelKey: "nav.review" },
    ],
  },
  {
    titleKey: "infoTitle",
    links: [
      { href: "/about", labelKey: "links.about" },
      { href: "/contact", labelKey: "links.contact" },
      { href: "/faq", labelKey: "links.faq" },
    ],
  },
  {
    titleKey: "legalTitle",
    links: [
      { href: "/privacy", labelKey: "links.privacy" },
      { href: "/terms", labelKey: "links.terms" },
    ],
  },
];
