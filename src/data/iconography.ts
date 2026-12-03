export type IconSizeToken = {
  id: "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl";
  figmaName: `s_icon-size/${IconSizeToken["id"]}`;
  cssName: `--eto-icon-size-${IconSizeToken["id"]}`;
  scaleAlias: `p_scale/${string}`;
  value: number;
};

export const iconSizeTokens: IconSizeToken[] = [
  { id: "xxs", figmaName: "s_icon-size/xxs", cssName: "--eto-icon-size-xxs", scaleAlias: "p_scale/80", value: 8 },
  { id: "xs", figmaName: "s_icon-size/xs", cssName: "--eto-icon-size-xs", scaleAlias: "p_scale/160", value: 16 },
  { id: "sm", figmaName: "s_icon-size/sm", cssName: "--eto-icon-size-sm", scaleAlias: "p_scale/200", value: 20 },
  { id: "md", figmaName: "s_icon-size/md", cssName: "--eto-icon-size-md", scaleAlias: "p_scale/240", value: 24 },
  { id: "lg", figmaName: "s_icon-size/lg", cssName: "--eto-icon-size-lg", scaleAlias: "p_scale/320", value: 32 },
  { id: "xl", figmaName: "s_icon-size/xl", cssName: "--eto-icon-size-xl", scaleAlias: "p_scale/400", value: 40 },
  { id: "xxl", figmaName: "s_icon-size/xxl", cssName: "--eto-icon-size-xxl", scaleAlias: "p_scale/560", value: 56 },
  { id: "xxxl", figmaName: "s_icon-size/xxxl", cssName: "--eto-icon-size-xxxl", scaleAlias: "p_scale/640", value: 64 },
];
