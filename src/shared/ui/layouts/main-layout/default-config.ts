import type { MainLayoutConfig } from "./types";

export const defaultMainLayoutConfig: MainLayoutConfig = {
  sections: [
    { type: "single", widget: "hero" },
    { type: "single", widget: "cta" },
  ],
};

export const twoColumnMainLayoutConfig: MainLayoutConfig = {
  sections: [
    { type: "single", widget: "hero" },
    {
      type: "columns",
      columns: [
        { widget: "cta", span: 1 },
        { widget: "placeholder", span: 1 },
      ],
    },
  ],
};

export const threeColumnMainLayoutConfig: MainLayoutConfig = {
  sections: [
    { type: "single", widget: "hero" },
    {
      type: "columns",
      columns: [
        { widget: "leaderboard", span: 1 },
        { widget: "cta", span: 2 },
      ],
    },
  ],
};

export const mainPageLayoutConfig: MainLayoutConfig = {
  sections: [
    {
      type: "columns",
      columns: [
        { widget: "leaderboard", span: 1 },
        { widget: "card", span: 2 },
      ],
    },
    { type: "single", widget: "latestChanges" },
    { type: "single", widget: "popularArtists" },
    { type: "single", widget: "hero" },
    {
      type: "columns",
      columns: [
        { widget: "cta", span: 1 },
        { widget: "todaySection", span: 1 },
      ],
    },
  ],
};

export const artistPageLayoutConfig: MainLayoutConfig = {
  sections: [{ type: "single", widget: "placeholder" }],
};

export const artistsPageLayoutConfig: MainLayoutConfig = {
  sections: [
    { type: "single", widget: "searchBar" },
    {
      type: "columns",
      columns: [
        { widget: "filters", span: 1 },
        { widget: "content", span: 3 },
      ],
    },
  ],
};
