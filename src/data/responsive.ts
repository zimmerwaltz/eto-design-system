export type ResponsiveDimension = {
  id: "screen-width-max" | "screen-height-max" | "container-width-max" | "dialog-width-sm" | "dialog-width-lg";
  figmaName: string;
  cssName: string;
  mode: "Desktop";
  value: number;
};

export const responsiveDimensions: ResponsiveDimension[] = [
  {
    id: "screen-width-max",
    figmaName: "screen-width/max-width",
    cssName: "--eto-screen-width-max",
    mode: "Desktop",
    value: 1920,
  },
  {
    id: "screen-height-max",
    figmaName: "screen-height/max-height",
    cssName: "--eto-screen-height-max",
    mode: "Desktop",
    value: 1080,
  },
  {
    id: "container-width-max",
    figmaName: "container-width/max-width",
    cssName: "--eto-container-width-max",
    mode: "Desktop",
    value: 1792,
  },
  {
    id: "dialog-width-sm",
    figmaName: "dialog-width/sm",
    cssName: "--eto-dialog-width-sm",
    mode: "Desktop",
    value: 600,
  },
  {
    id: "dialog-width-lg",
    figmaName: "dialog-width/lg",
    cssName: "--eto-dialog-width-lg",
    mode: "Desktop",
    value: 1200,
  },
];
