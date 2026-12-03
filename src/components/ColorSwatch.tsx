import type { CSSProperties } from "react";
import type { ColorToken } from "../data/colors";
import type { CodeFormat } from "../ui";

function readableText(value: string): string {
  const channels = value
    .replace("#", "")
    .match(/.{2}/g)!
    .map((channel) => Number.parseInt(channel, 16));
  const luminance =
    channels[0] * 0.299 + channels[1] * 0.587 + channels[2] * 0.114;
  return luminance > 155
    ? "var(--eto-color-text-primary)"
    : "var(--eto-color-text-inverse)";
}

export type ColorSwatchProps = {
  token: ColorToken;
  format?: CodeFormat;
  showUsage?: boolean;
  onCopy?: (text: string) => void;
};

export function ColorSwatch({
  token,
  format = "React JSX",
  showUsage = true,
  onCopy,
}: ColorSwatchProps) {
  const previewStyle = {
    "--swatch-color": token.value,
    "--swatch-text": readableText(token.value),
  } as CSSProperties;
  const cssProperty =
    token.role === "surface"
      ? "background-color"
      : token.role === "stroke"
        ? "border-color"
        : "color";
  const reactProperty =
    cssProperty === "background-color"
      ? "backgroundColor"
      : cssProperty === "border-color"
        ? "borderColor"
        : "color";
  const copyText = !showUsage
    ? `var(${token.cssName})`
    : format === "CSS"
      ? `${cssProperty}: var(${token.cssName});`
      : `style={{ ${reactProperty}: "var(${token.cssName})" }}`;
  const displayText = format === "CSS"
    ? `var(${token.cssName})`
    : `style={{ ${reactProperty}: "var(${token.cssName})" }}`;

  return (
    <article
      className="color-swatch"
      data-collection={token.collection}
      data-role={token.role ?? ""}
      data-search={`${token.path.toLowerCase()} ${token.alias?.toLowerCase() ?? ""}`}
    >
      <button
        className="color-swatch__preview"
        type="button"
        onClick={() => onCopy?.(copyText)}
        style={previewStyle}
        aria-label={
          showUsage
            ? `Copy ${token.cssName} as ${format}`
            : `Copy ${token.cssName} CSS variable`
        }
      >
        <span>{token.value}</span>
        <span aria-hidden="true">Copy</span>
      </button>
      <div className="color-swatch__content">
        <div className="color-swatch__heading">
          <span className="color-swatch__name">{token.name}</span>
          <span className="color-swatch__collection">{token.collection}</span>
        </div>
        <code>{token.path}</code>
        {showUsage && (
          <code className="color-swatch__usage">{displayText}</code>
        )}
        {token.alias && (
          <p className="color-swatch__alias">
            <span aria-hidden="true">↳</span> {token.alias}
          </p>
        )}
      </div>
    </article>
  );
}
