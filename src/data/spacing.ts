export type SpacingCategory =
  | "Micro"
  | "Compact"
  | "Standard"
  | "Large"
  | "Layout";

export type SpacingToken = {
  id: string;
  figmaName: string;
  cssName: string;
  scaleAlias: string;
  value: number;
  category: SpacingCategory;
};

export type PrimitiveScaleToken = {
  id: string;
  figmaName: `p_scale/${string}`;
  cssName: `--eto-scale-${string}`;
  value: number;
};

const primitiveScaleDefinitions = [
  ["00", 0],
  ["05", 0.5],
  ["10", 1],
  ["20", 2],
  ["40", 4],
  ["50", 5],
  ["60", 6],
  ["80", 8],
  ["100", 10],
  ["120", 12],
  ["140", 14],
  ["160", 16],
  ["180", 18],
  ["200", 20],
  ["220", 22],
  ["240", 24],
  ["280", 28],
  ["320", 32],
  ["360", 36],
  ["400", 40],
  ["480", 48],
  ["500", 50],
  ["560", 56],
  ["600", 60],
  ["640", 64],
  ["720", 72],
  ["800", 80],
  ["880", 88],
  ["960", 96],
  ["1200", 120],
  ["1600", 160],
  ["2400", 240],
  ["4800", 480],
  ["neg-80", -8],
  ["neg-60", -6],
  ["neg-40", -4],
  ["neg-20", -2],
] as const satisfies ReadonlyArray<readonly [string, number]>;

export const primitiveScaleTokens: PrimitiveScaleToken[] =
  primitiveScaleDefinitions.map(([id, value]) => ({
    id,
    figmaName: `p_scale/${id}`,
    cssName: `--eto-scale-${id}`,
    value,
  }));

const spacingDefinitions = [
  ["00", 0, "Micro"],
  ["10", 1, "Micro"],
  ["20", 2, "Micro"],
  ["40", 4, "Micro"],
  ["80", 8, "Compact"],
  ["120", 12, "Compact"],
  ["160", 16, "Compact"],
  ["200", 20, "Compact"],
  ["240", 24, "Standard"],
  ["320", 32, "Standard"],
  ["360", 36, "Standard"],
  ["400", 40, "Standard"],
  ["480", 48, "Standard"],
  ["560", 56, "Large"],
  ["640", 64, "Large"],
  ["800", 80, "Large"],
  ["1200", 120, "Layout"],
  ["2400", 240, "Layout"],
] as const satisfies ReadonlyArray<
  readonly [string, number, SpacingCategory]
>;

export const spacingTokens: SpacingToken[] = spacingDefinitions.map(
  ([id, value, category]) => ({
  id,
  figmaName: `s_spacing/${id}`,
  cssName: `--eto-spacing-${id}`,
  scaleAlias: `p_scale/${id}`,
  value,
  category,
  }),
);

export const spacingCategories = [
  "Micro",
  "Compact",
  "Standard",
  "Large",
  "Layout",
] as const;
