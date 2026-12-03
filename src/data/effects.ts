export type EffectType = "Drop shadow" | "Inner shadow";

export type EffectToken = {
  id: string;
  figmaName: string;
  cssName: string;
  type: EffectType;
  x: number;
  y: number;
  blur: number;
  spread: number;
  opacity: number;
};

export const effectTokens: EffectToken[] = [
  {
    id: "drop-shadow-2dp",
    figmaName: "dropShadow/2dp",
    cssName: "--eto-effect-drop-shadow-2dp",
    type: "Drop shadow",
    x: 0,
    y: 2,
    blur: 4,
    spread: 0,
    opacity: 10,
  },
  {
    id: "drop-shadow-4dp",
    figmaName: "dropShadow/4dp",
    cssName: "--eto-effect-drop-shadow-4dp",
    type: "Drop shadow",
    x: 0,
    y: 4,
    blur: 6,
    spread: 0,
    opacity: 10,
  },
  {
    id: "drop-shadow-8dp",
    figmaName: "dropShadow/8dp",
    cssName: "--eto-effect-drop-shadow-8dp",
    type: "Drop shadow",
    x: 0,
    y: 6,
    blur: 8,
    spread: 0,
    opacity: 10,
  },
  {
    id: "drop-shadow-minus-8dp",
    figmaName: "dropShadow/-8dp",
    cssName: "--eto-effect-drop-shadow-minus-8dp",
    type: "Drop shadow",
    x: 0,
    y: -6,
    blur: 8,
    spread: 0,
    opacity: 10,
  },
  {
    id: "drop-shadow-16dp",
    figmaName: "dropShadow/16dp",
    cssName: "--eto-effect-drop-shadow-16dp",
    type: "Drop shadow",
    x: 0,
    y: 12,
    blur: 10,
    spread: 0,
    opacity: 15,
  },
  {
    id: "drop-shadow-minus-8dp-left",
    figmaName: "dropShadow/-8dp-left",
    cssName: "--eto-effect-drop-shadow-minus-8dp-left",
    type: "Drop shadow",
    x: -8,
    y: 12,
    blur: 10,
    spread: 0,
    opacity: 15,
  },
  {
    id: "drop-shadow-4dp-right",
    figmaName: "dropShadow/4dp-right",
    cssName: "--eto-effect-drop-shadow-4dp-right",
    type: "Drop shadow",
    x: 4,
    y: 12,
    blur: 10,
    spread: 0,
    opacity: 15,
  },
  {
    id: "inner-shadow-2dp",
    figmaName: "innerShadow/2dp",
    cssName: "--eto-effect-inner-shadow-2dp",
    type: "Inner shadow",
    x: 0,
    y: 2,
    blur: 5,
    spread: 0,
    opacity: 25,
  },
  {
    id: "inner-shadow-minus-2dp",
    figmaName: "innerShadow/-2dp",
    cssName: "--eto-effect-inner-shadow-minus-2dp",
    type: "Inner shadow",
    x: 0,
    y: -2,
    blur: 5,
    spread: 0,
    opacity: 25,
  },
];

export const effectTypes = ["Drop shadow", "Inner shadow"] as const;
