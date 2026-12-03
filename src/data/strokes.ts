export type StrokeWidthToken = {
  id: "none" | "xs" | "sm" | "md" | "lg";
  figmaName: `s_stroke-width/${StrokeWidthToken["id"]}`;
  cssName: `--eto-stroke-width-${StrokeWidthToken["id"]}`;
  scaleAlias: `p_scale/${string}`;
  value: number;
};

export const strokeWidthTokens: StrokeWidthToken[] = [
  {
    id: "none",
    figmaName: "s_stroke-width/none",
    cssName: "--eto-stroke-width-none",
    scaleAlias: "p_scale/00",
    value: 0,
  },
  {
    id: "xs",
    figmaName: "s_stroke-width/xs",
    cssName: "--eto-stroke-width-xs",
    scaleAlias: "p_scale/10",
    value: 1,
  },
  {
    id: "sm",
    figmaName: "s_stroke-width/sm",
    cssName: "--eto-stroke-width-sm",
    scaleAlias: "p_scale/20",
    value: 2,
  },
  {
    id: "md",
    figmaName: "s_stroke-width/md",
    cssName: "--eto-stroke-width-md",
    scaleAlias: "p_scale/40",
    value: 4,
  },
  {
    id: "lg",
    figmaName: "s_stroke-width/lg",
    cssName: "--eto-stroke-width-lg",
    scaleAlias: "p_scale/80",
    value: 8,
  },
];

export type StrokeRadiusToken = {
  id: "none" | "xs" | "sm" | "md" | "lg" | "x-lg" | "rounded";
  figmaName: `s_stroke-radius/${StrokeRadiusToken["id"]}`;
  cssName: `--eto-stroke-radius-${StrokeRadiusToken["id"]}`;
  scaleAlias: `p_scale/${string}`;
  value: number;
};

export const strokeRadiusTokens: StrokeRadiusToken[] = [
  { id: "none", figmaName: "s_stroke-radius/none", cssName: "--eto-stroke-radius-none", scaleAlias: "p_scale/00", value: 0 },
  { id: "xs", figmaName: "s_stroke-radius/xs", cssName: "--eto-stroke-radius-xs", scaleAlias: "p_scale/20", value: 2 },
  { id: "sm", figmaName: "s_stroke-radius/sm", cssName: "--eto-stroke-radius-sm", scaleAlias: "p_scale/40", value: 4 },
  { id: "md", figmaName: "s_stroke-radius/md", cssName: "--eto-stroke-radius-md", scaleAlias: "p_scale/80", value: 8 },
  { id: "lg", figmaName: "s_stroke-radius/lg", cssName: "--eto-stroke-radius-lg", scaleAlias: "p_scale/160", value: 16 },
  { id: "x-lg", figmaName: "s_stroke-radius/x-lg", cssName: "--eto-stroke-radius-x-lg", scaleAlias: "p_scale/640", value: 64 },
  { id: "rounded", figmaName: "s_stroke-radius/rounded", cssName: "--eto-stroke-radius-rounded", scaleAlias: "p_scale/1200", value: 120 },
];
