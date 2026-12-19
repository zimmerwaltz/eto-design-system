/// <reference types="vite/client" />

import { createElement, useId, type ReactElement, type ReactNode } from "react";
import {
  iconMap,
  type IconMapAsset,
  type IconMapAttribute,
  type IconMapNode,
  type IconMapVariant,
  type IconName,
} from "../data/icon-map.generated";
import type { IconSizeToken } from "../data/iconography";

type IconAccessibilityProps =
  | { "aria-label": string; "aria-hidden"?: false }
  | { "aria-label"?: never; "aria-hidden"?: true };

export type IconProps = {
  name: IconName;
  size?: IconSizeToken["id"];
  variant?: IconMapVariant;
  className?: string;
} & IconAccessibilityProps;

const svgReferencePattern = /url\(\s*(["']?)#([^)"'\s]+)\1\s*\)/g;

function isDevelopment(): boolean {
  return import.meta.env.DEV;
}

function warnInDevelopment(message: string): void {
  if (isDevelopment()) {
    console.warn(message);
  }
}

function createSvgIdPrefix(reactId: string): string {
  const encoded = Array.from(reactId, (character) => (
    character.codePointAt(0)?.toString(16) ?? "0"
  )).join("-");
  return `eto-icon-${encoded}`;
}

function rewriteReferences(value: string, idPrefix: string): string {
  return value
    .replace(svgReferencePattern, (_match, quote: string, id: string) => (
      `url(${quote}#${idPrefix}-${id}${quote})`
    ));
}

function transformAttributeValue(name: string, value: string, idPrefix: string): string {
  if (name === "id") {
    return `${idPrefix}-${value}`;
  }
  if ((name === "href" || name.endsWith(":href")) && value.startsWith("#")) {
    return `${idPrefix}-${value.slice(1)}`;
  }
  if ((name === "fill" || name === "stroke") && value === "#0071D0") {
    return "currentColor";
  }
  return rewriteReferences(value, idPrefix);
}

function transformStyle(
  style: Readonly<Record<string, string>>,
  idPrefix: string,
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(style).map(([name, value]) => [
      name,
      transformAttributeValue(name, value, idPrefix),
    ]),
  );
}

function toReactAttributeName(name: string): string {
  if (name === "class") {
    return "className";
  }
  if (name.startsWith("aria-") || name.startsWith("data-")) {
    return name;
  }
  return name.replace(/[-:]([a-z])/g, (_match, character: string) => character.toUpperCase());
}

function mapAttributes(
  attributes: Readonly<Record<string, IconMapAttribute>>,
  idPrefix: string,
): Record<string, unknown> {
  const props: Record<string, unknown> = {};

  for (const [name, value] of Object.entries(attributes)) {
    const reactName = toReactAttributeName(name);
    if (name === "style" && typeof value !== "string") {
      props.style = transformStyle(value, idPrefix);
    } else if (typeof value === "string") {
      props[reactName] = transformAttributeValue(name, value, idPrefix);
    } else {
      throw new Error(`Unsupported structured SVG attribute "${name}"`);
    }
  }

  return props;
}

function renderNode(node: IconMapNode, idPrefix: string, key: string): ReactNode {
  if (typeof node === "string") {
    return node;
  }

  const props = mapAttributes(node.attributes, idPrefix);
  return createElement(
    node.tagName,
    { ...props, key },
    ...node.children.map((child, index) => renderNode(child, idPrefix, `${key}-${index}`)),
  );
}

function resolveAsset(
  name: IconName,
  variant: IconMapVariant | undefined,
): IconMapAsset | undefined {
  const availableVariants = iconMap[name];
  if (variant !== undefined) {
    const asset = availableVariants[variant];
    if (!asset) {
      warnInDevelopment(
        `ETO Icon "${name}" does not have a "${variant}" variant. `
        + `Available variants: ${Object.keys(availableVariants).join(", ")}.`,
      );
    }
    return asset;
  }

  return availableVariants.mono ?? availableVariants.bold;
}

export function Icon({
  name,
  size = "md",
  variant,
  className,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
}: IconProps): ReactElement | null {
  const reactId = useId();
  if (typeof name !== "string" || !Object.hasOwn(iconMap, name)) {
    warnInDevelopment(`ETO Icon received an unknown icon name: "${String(name)}".`);
    return null;
  }

  const asset = resolveAsset(name, variant);
  if (!asset) {
    return null;
  }

  const idPrefix = createSvgIdPrefix(reactId);
  const classNames = ["eto-icon", `eto-icon--${size}`, className].filter(Boolean).join(" ");
  const hasAccessibleLabel = typeof ariaLabel === "string" && ariaLabel.trim() !== "";
  const accessibilityProps = hasAccessibleLabel
    ? { role: "img", "aria-label": ariaLabel }
    : { "aria-hidden": ariaHidden ?? true };
  const children = asset.children.map((child, index) => (
    renderNode(child, idPrefix, `icon-${index}`)
  ));

  return createElement(
    "svg",
    {
      ...mapAttributes(asset.rootAttributes, idPrefix),
      width: asset.width,
      height: asset.height,
      viewBox: asset.viewBox,
      className: classNames,
      ...accessibilityProps,
    },
    ...children,
  );
}
