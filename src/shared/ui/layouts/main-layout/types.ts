export type LayoutColumn = {
  widget: string;
  span?: number;
};

export type LayoutSection =
  | { type: "single"; widget: string }
  | { type: "columns"; columns: LayoutColumn[] };

export type MainLayoutConfig = {
  sections: LayoutSection[];
};
