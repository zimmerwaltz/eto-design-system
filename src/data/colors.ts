export type ColorCollection = "Primitives" | "Semantics" | "Components";

export type ColorToken = {
  collection: ColorCollection;
  group: string;
  name: string;
  path: string;
  cssName: string;
  value: string;
  alias?: string;
  role?: string;
};

type RampEntry = readonly [string, string];

const primitiveRamps: Record<string, readonly RampEntry[]> = {
  blue: [
    ["0", "F1F9FF"], ["05", "D4EDFF"], ["10", "B6E1FE"], ["15", "90D1FF"],
    ["20", "6BC1FF"], ["25", "3EAFFF"], ["30", "0092F3"], ["40 (d)", "0071D0"],
    ["50", "005DAA"], ["60", "00467F"], ["70", "013560"], ["80", "00294A"],
    ["90", "001E36"], ["100", "001222"],
  ],
  pink: [
    ["0", "FFF0F9"], ["05", "FFE1F3"], ["10", "FFCDE3"], ["15", "FFB1D3"],
    ["20", "FF92C2"], ["25", "FF70AA"], ["30", "FF5091"], ["40 (d)", "FF1D7B"],
    ["50", "DC0265"], ["60", "B60150"], ["70", "860842"], ["80", "640D36"],
    ["90", "410520"], ["100", "2A0712"],
  ],
  red: [
    ["0", "FFF4F4"], ["05", "FDE4E4"], ["10", "FCC9C9"], ["15", "FDABAB"],
    ["20", "FB9090"], ["25", "FF6D6D"], ["30", "FE494B"], ["40 (d)", "FD292C"],
    ["50", "E71316"], ["60", "C40003"], ["70", "A00000"], ["80", "790000"],
    ["90", "560000"], ["100", "310000"],
  ],
  orange: [
    ["0", "FFEBD6"], ["05", "FFDDC2"], ["10", "FFCDA8"], ["15", "FFB782"],
    ["20", "FF9F58"], ["25", "FF8B34"], ["30", "F56A00"], ["40 (d)", "F35200"],
    ["50", "D14700"], ["60", "AD3B00"], ["70", "8C3001"], ["80", "6C2501"],
    ["90", "491901"], ["100", "2B0F00"],
  ],
  yellow: [
    ["0", "FFF9E1"], ["05", "FFF5C5"], ["10", "FFEC94"], ["15", "FFE15D"],
    ["20", "FFD043"], ["25", "FEB323"], ["30", "F79905"], ["40 (d)", "DE7A00"],
    ["50", "B05900"], ["60", "8D4700"], ["70", "763C01"], ["80", "5C2E00"],
    ["90", "462300"], ["100", "2D1700"],
  ],
  lime: [
    ["0", "FDFFDD"], ["05", "FCFFB8"], ["10", "F8FC8A"], ["15", "EAF059"],
    ["20", "D3DC00"], ["25", "B5BD00"], ["30", "8D9F00"], ["40 (d)", "698300"],
    ["50", "4F6C00"], ["60", "3D5C01"], ["70", "2D4B00"], ["80", "203900"],
    ["90", "152C00"], ["100", "0F1F00"],
  ],
  green: [
    ["0", "EFFFF3"], ["05", "D9FBE2"], ["10", "BEFBBB"], ["15", "7FF87D"],
    ["20", "22F24E"], ["25", "00D82D"], ["30", "00A824"], ["40 (d)", "01891E"],
    ["50", "006816"], ["60", "005512"], ["70", "00420E"], ["80", "00330A"],
    ["90", "002808"], ["100", "001D06"],
  ],
  turquoise: [
    ["0", "E8FFFD"], ["05", "C8FFFB"], ["10", "A4FFFA"], ["15", "7EFFF8"],
    ["20", "38F0E6"], ["25", "00DACE"], ["30", "00BDB3"], ["40 (d)", "009990"],
    ["50", "007972"], ["60", "015D58"], ["70", "004742"], ["80", "003633"],
    ["90", "002824"], ["100", "001D1A"],
  ],
  teal: [
    ["0", "EAFBFF"], ["05", "CEF6FF"], ["10", "AFF0FF"], ["15", "8DE4F8"],
    ["20", "68D1E9"], ["25", "42BDD9"], ["30", "25A1BE"], ["40 (d)", "05819D"],
    ["50", "00677F"], ["60", "004E61"], ["70", "003B49"], ["80", "002D38"],
    ["90", "00232B"], ["100", "001A20"],
  ],
  sapphire: [
    ["0", "F3F7FE"], ["05", "DFEEFF"], ["10", "C7E0FF"], ["15", "ABCCFF"],
    ["20", "86B2FF"], ["25", "679FFF"], ["30", "498DFF"], ["40 (d)", "2678FF"],
    ["50", "025DF2"], ["60", "0049C8"], ["70", "00399C"], ["80", "002874"],
    ["90", "001D54"], ["100", "00143A"],
  ],
  steel: [
    ["0", "F5F7FF"], ["05", "E1E9FF"], ["10", "CAD5F4"], ["15", "B3C0EF"],
    ["20", "9DB0EA"], ["25", "869BDB"], ["30", "7688C7"], ["40 (d)", "606EA6"],
    ["50", "4E5987"], ["60", "3E486B"], ["70", "343B57"], ["80", "293044"],
    ["90", "1E2432"], ["100", "13161F"],
  ],
  indigo: [
    ["0", "F4F4FF"], ["05", "E8E7FF"], ["10", "D5D2FF"], ["15", "C1BDFC"],
    ["20", "B0ABFD"], ["25", "9993FC"], ["30", "7D76EE"], ["40 (d)", "6058DF"],
    ["50", "4A42CD"], ["60", "3A339F"], ["70", "2C287A"], ["80", "201C5C"],
    ["90", "161249"], ["100", "0B0834"],
  ],
  purple: [
    ["0", "F6F0FD"], ["05", "EEDFFF"], ["10", "E1CEFF"], ["15", "D5BAFE"],
    ["20", "C3A7FE"], ["25", "AB87FF"], ["30", "9061FC"], ["40 (d)", "802EFF"],
    ["50", "6100CE"], ["60", "4C00A4"], ["70", "3E0181"], ["80", "300066"],
    ["90", "230048"], ["100", "160031"],
  ],
  gray: [
    ["black", "1B1B1D"], ["white", "FFFFFF"], ["0", "F7F7F7"], ["05", "E5E5E5"],
    ["10", "CCCCCC"], ["15", "B8B7BC"], ["20", "A5A5AE"], ["25", "92929E"],
    ["30", "81828C"], ["40 (d)", "70707A"], ["50", "61616B"], ["60", "54545C"],
    ["70", "43434A"], ["80", "38383E"], ["90", "2B2B30"],
  ],
};

const semanticSelections: Record<string, readonly (readonly [string, string])[]> = {
  primary: [["0", "blue/0"], ["05", "blue/05"], ["10", "blue/10"], ["20", "blue/20"], ["40 (d)", "blue/40 (d)"], ["50", "blue/50"], ["60", "blue/60"]],
  info: [["0", "steel/0"], ["05", "steel/05"], ["40 (d)", "steel/40 (d)"], ["50", "steel/50"], ["60", "steel/60"], ["80", "steel/80"]],
  error: [["0", "red/0"], ["05", "red/05"], ["20", "red/20"], ["50 (d)", "red/50"], ["60", "red/60"], ["70", "red/70"], ["80", "red/80"]],
  warning: [["0", "orange/0"], ["05", "orange/05"], ["40 (d)", "orange/40 (d)"], ["50", "orange/50"], ["60", "orange/60"], ["70", "orange/70"], ["80", "orange/80"]],
  success: [["0", "green/0"], ["05", "green/05"], ["20", "green/20"], ["40 (d)", "green/40 (d)"], ["50", "green/50"], ["60", "green/60"], ["80", "green/80"]],
  indigo: [["0", "indigo/0"], ["05", "indigo/05"], ["10", "indigo/10"], ["40 (d)", "indigo/40 (d)"], ["50", "indigo/50"], ["60", "indigo/60"], ["70", "indigo/70"], ["80", "indigo/80"]],
  lime: [["0", "lime/0"], ["05", "lime/05"], ["40 (d)", "lime/40 (d)"], ["50", "lime/50"], ["60", "lime/60"], ["80", "lime/80"]],
  pink: [["0", "pink/0"], ["05", "pink/05"], ["40 (d)", "pink/40 (d)"], ["50", "pink/50"]],
  purple: [["0", "purple/0"], ["05", "purple/05"], ["40 (d)", "purple/40 (d)"], ["50", "purple/50"], ["60", "purple/60"], ["80", "purple/80"]],
  sapphire: [["0", "sapphire/0"], ["05", "sapphire/05"], ["40 (d)", "sapphire/40 (d)"], ["50", "sapphire/50"], ["60", "sapphire/60"], ["80", "sapphire/80"]],
  teal: [["0", "teal/0"], ["05", "teal/05"], ["40 (d)", "teal/40 (d)"], ["50", "teal/50"]],
  turquoise: [["0", "turquoise/0"], ["05", "turquoise/05"], ["40 (d)", "turquoise/40 (d)"], ["50", "turquoise/50"], ["60", "turquoise/60"], ["80", "turquoise/80"]],
  yellow: [["0", "yellow/0"], ["05", "yellow/05"], ["10", "yellow/10"], ["25 (d)", "yellow/25"], ["30", "yellow/30"], ["40", "yellow/40 (d)"], ["50", "yellow/50"]],
  gray: [["0", "gray/0"], ["05", "gray/05"], ["10", "gray/10"], ["15", "gray/15"], ["20", "gray/20"], ["25", "gray/25"], ["30", "gray/30"], ["40 (d)", "gray/40 (d)"], ["50", "gray/50"], ["60", "gray/60"], ["70", "gray/70"], ["80", "gray/80"], ["90", "gray/90"]],
  black: [["black", "gray/black"]],
  white: [["white", "gray/white"]],
};

type ComponentGroup = {
  category: "c_text-color" | "c_icon-color" | "c_surface-color" | "c_stroke-color";
  group: string;
  tokens: readonly (readonly [string, string])[];
};

const standardStates = [
  ["default-subtle", "0"], ["default-subtle-hover", "05"],
  ["default", "40 (d)"], ["default-hover", "50"],
] as const;

const componentGroups: ComponentGroup[] = [
  { category: "c_text-color", group: "dark", tokens: [["0", "black/black"], ["1", "gray/60"], ["2", "gray/30"], ["3", "gray/20"]] },
  { category: "c_text-color", group: "light", tokens: [["0", "white/white"], ["1", "gray/20"], ["2", "gray/30"], ["3", "gray/60"]] },
  { category: "c_text-color", group: "primary", tokens: [["on-color", "primary/10"], ["on-color-hover", "primary/20"], ["default", "primary/40 (d)"], ["default-hover", "primary/50"], ["default-dark", "primary/60"]] },
  { category: "c_text-color", group: "success", tokens: [["on-color", "success/0"], ["default-subtle-hover", "success/05"], ["default", "success/50"], ["default-hover", "success/60"]] },
  { category: "c_text-color", group: "warning", tokens: [["on-color", "warning/0"], ["default-subtle-hover", "warning/05"], ["default", "warning/60"], ["default-hover", "warning/70"]] },
  { category: "c_text-color", group: "error", tokens: [["on-color", "error/0"], ["on-color-hover", "error/05"], ["default", "error/60"], ["default-hover", "error/70"]] },
  { category: "c_text-color", group: "info", tokens: [["on-color", "info/0"], ["on-color-hover", "info/05"], ["default", "info/40 (d)"], ["default-hover", "info/50"]] },
  { category: "c_text-color", group: "disabled", tokens: [["on-color", "gray/05"], ["default", "gray/25"]] },
  { category: "c_text-color", group: "placeholder", tokens: [["on-color", "gray/10"], ["default", "gray/30"]] },
  { category: "c_icon-color", group: "dark", tokens: [["0", "black/black"], ["1", "gray/60"], ["2", "gray/30"], ["3", "gray/20"]] },
  { category: "c_icon-color", group: "light", tokens: [["0", "white/white"], ["1", "gray/60"], ["2", "gray/30"], ["3", "gray/20"]] },
  { category: "c_icon-color", group: "primary", tokens: [["on-color", "primary/10"], ["on-color-hover", "primary/20"], ["default", "primary/40 (d)"], ["default-hover", "primary/50"]] },
  { category: "c_icon-color", group: "success", tokens: [["on-color", "success/0"], ["default-subtle-hover", "success/05"], ["default", "success/50"], ["default-hover", "success/60"]] },
  { category: "c_icon-color", group: "warning", tokens: [["on-color", "warning/0"], ["on-color-hover", "warning/05"], ["default", "warning/60"], ["default-hover", "warning/70"]] },
  { category: "c_icon-color", group: "error", tokens: [["on-color", "error/0"], ["on-color-hover", "error/05"], ["default", "error/60"], ["default-hover", "error/70"]] },
  { category: "c_icon-color", group: "info", tokens: [["on-color", "info/0"], ["on-color-hover", "info/05"], ["default", "info/40 (d)"], ["default-hover", "info/50"]] },
  { category: "c_icon-color", group: "indigo", tokens: [["default-subtle", "indigo/0"], ["default-subtle-hover", "indigo/05"], ["default", "indigo/70"], ["default-hover", "indigo/80"]] },
  { category: "c_icon-color", group: "yellow", tokens: [["default-subtle", "yellow/0"], ["default-subtle-hover", "yellow/05"], ["default", "yellow/40"], ["default-hover", "yellow/50"]] },
  { category: "c_icon-color", group: "disabled", tokens: [["on-color", "gray/05"], ["default", "gray/25"]] },
  { category: "c_surface-color", group: "light", tokens: [["0", "white/white"], ["1", "gray/0"], ["2", "gray/05"], ["3", "gray/10"], ["4", "gray/20"]] },
  { category: "c_surface-color", group: "dark", tokens: [["0", "black/black"], ["1", "gray/60"], ["2", "gray/30"], ["3", "gray/20"]] },
  ...["primary"].map((group) => ({ category: "c_surface-color" as const, group, tokens: standardStates.map(([name, step]) => [name, `${group}/${step}`] as const) })),
  { category: "c_surface-color", group: "success", tokens: [["default-subtle", "success/0"], ["default-subtle-hover", "success/05"], ["default", "success/50"], ["default-hover", "success/60"]] },
  { category: "c_surface-color", group: "warning", tokens: [["default-subtle", "warning/0"], ["default-subtle-hover", "warning/05"], ["default", "warning/60"], ["default-hover", "warning/70"]] },
  { category: "c_surface-color", group: "error", tokens: [["default-subtle", "error/0"], ["default-subtle-hover", "error/05"], ["default", "error/60"], ["default-hover", "error/70"]] },
  { category: "c_surface-color", group: "info", tokens: standardStates.map(([name, step]) => [name, `info/${step}`] as const) },
  { category: "c_surface-color", group: "indigo", tokens: [["default-subtle", "indigo/0"], ["default-subtle-hover", "indigo/05"], ["default", "indigo/70"], ["default-hover", "indigo/80"]] },
  { category: "c_surface-color", group: "teal", tokens: standardStates.map(([name, step]) => [name, `teal/${step}`] as const) },
  { category: "c_surface-color", group: "yellow", tokens: [["default-subtle", "yellow/0"], ["default-subtle-hover", "yellow/05"], ["default", "yellow/40"], ["default-hover", "yellow/50"]] },
  { category: "c_surface-color", group: "disabled", tokens: [["default", "gray/0"], ["on-color", "gray/25"]] },
  { category: "c_stroke-color", group: "dark", tokens: [["0", "gray/10"], ["1", "gray/20"], ["2", "gray/30"], ["3", "gray/60"], ["4", "black/black"]] },
  { category: "c_stroke-color", group: "light", tokens: [["0", "white/white"], ["1", "gray/20"], ["2", "gray/10"]] },
  ...["primary"].map((group) => ({ category: "c_stroke-color" as const, group, tokens: standardStates.map(([name, step]) => [name, `${group}/${step}`] as const) })),
  { category: "c_stroke-color", group: "success", tokens: [["default-subtle", "success/0"], ["default-subtle-hover", "success/05"], ["default", "success/50"], ["default-hover", "success/60"]] },
  { category: "c_stroke-color", group: "warning", tokens: [["default-subtle", "warning/0"], ["default-subtle-hover", "warning/05"], ["default", "warning/60"], ["default-hover", "warning/70"]] },
  { category: "c_stroke-color", group: "error", tokens: [["default-subtle", "error/0"], ["default-subtle-hover", "error/05"], ["default", "error/60"], ["default-hover", "error/70"]] },
  { category: "c_stroke-color", group: "info", tokens: standardStates.map(([name, step]) => [name, `info/${step}`] as const) },
  { category: "c_stroke-color", group: "focus", tokens: [["default-subtle", "pink/0"], ["default-subtle-hover", "pink/05"], ["default", "pink/40 (d)"], ["default-hover", "pink/50"]] },
  { category: "c_stroke-color", group: "disabled", tokens: [["default", "gray/20"], ["on-color", "gray/40 (d)"]] },
];

function cssToken(path: string): string {
  return `--eto-${path
    .toLowerCase()
    .replaceAll("_", "-")
    .replaceAll("/", "-")
    .replaceAll(" (d)", "-default")
    .replaceAll(/[^a-z0-9-]+/g, "-")}`;
}

function primitiveValue(path: string): string {
  const [group, name] = path.split("/");
  const entry = primitiveRamps[group]?.find(([token]) => token === name);
  if (!entry) throw new Error(`Missing primitive color: ${path}`);
  return `#${entry[1]}`;
}

export const primitiveColors: ColorToken[] = Object.entries(primitiveRamps).flatMap(
  ([group, entries]) =>
    entries.map(([name, value]) => {
      const path = `p_color/${group}/${name}`;
      return { collection: "Primitives", group, name, path, cssName: cssToken(path), value: `#${value}` };
    }),
);

const semanticAliasValue: Map<string, string> = new Map(
  Object.entries(primitiveRamps).flatMap(([group, entries]) =>
    entries.map(([name, value]) => [`${group}/${name}`, `#${value}`] as const),
  ),
);

export const semanticColors: ColorToken[] = Object.entries(semanticSelections).flatMap(
  ([group, entries]) =>
    entries.map(([name, primitive]) => {
      const path = `s_color/${group}/${name}`;
      const value = semanticAliasValue.get(primitive);
      if (!value) throw new Error(`Missing semantic alias value: ${primitive}`);
      return {
        collection: "Semantics", group, name, path, cssName: cssToken(path), value,
        alias: `p_color/${primitive}`,
      };
    }),
);

const semanticValues = new Map(semanticColors.map((token) => [token.path, token.value]));
semanticValues.set("s_color/black/black", "#1B1B1D");
semanticValues.set("s_color/white/white", "#FFFFFF");

export const componentColors: ColorToken[] = componentGroups.flatMap(
  ({ category, group, tokens }) =>
    tokens.map(([name, semantic]) => {
      const alias = `s_color/${semantic}`;
      const path = `${category}/${group}/${name}`;
      const value = semanticValues.get(alias);
      if (!value) throw new Error(`Missing component alias value: ${alias}`);
      return {
        collection: "Components",
        group,
        role: category.replace("c_", "").replace("-color", ""),
        name,
        path,
        cssName: cssToken(path),
        value,
        alias,
      };
    }),
);

export const colorTokens = [
  ...primitiveColors,
  ...semanticColors,
  ...componentColors,
];

export const colorCollections: ColorCollection[] = [
  "Primitives",
  "Semantics",
  "Components",
];

export function contrastRatio(first: string, second: string): number {
  const luminance = (hex: string) => {
    const channels = hex
      .replace("#", "")
      .match(/.{2}/g)!
      .map((channel) => Number.parseInt(channel, 16) / 255)
      .map((channel) =>
        channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4,
      );
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}
