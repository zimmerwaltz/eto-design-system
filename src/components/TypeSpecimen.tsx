import { createElement, type ElementType } from "react";
import type { TypographyStyle } from "../data/typography";

export type TypographyCodeFormat = "React JSX" | "HTML";

export type TypeSpecimenProps = {
  style: TypographyStyle;
  sample: string;
  format?: TypographyCodeFormat;
  onCopy?: (style: TypographyStyle, sample: string) => void;
};

export function TypeSpecimen({
  style,
  sample,
  format = "React JSX",
  onCopy,
}: TypeSpecimenProps) {
  const tag = style.html as ElementType;
  const markupContent = style.sample ?? sample;
  const previewContent = tag === "h1" ||
    tag === "h2" ||
    tag === "h3" ||
    tag === "h4" ||
    tag === "h5" ||
    tag === "h6"
    ? `${style.label}: ${markupContent}`
    : markupContent;
  const markup = format === "React JSX"
    ? tag === "a"
      ? `<a className="${style.className}" href="#typography">${markupContent}</a>`
      : `<${style.html} className="${style.className}">${markupContent}</${style.html}>`
    : tag === "a"
      ? `<a class="${style.className}" href="#typography">${markupContent}</a>`
      : `<${style.html} class="${style.className}">${markupContent}</${style.html}>`;
  const previewProps = {
    className: `type-specimen__sample ${style.className}`,
    "data-preview": "",
    ...(tag === "a" ? { href: "#typography" } : {}),
  };

  return (
    <article className="type-specimen" data-category={style.category}>
      <header className="type-specimen__header">
        <div>
          <h3 className="type-specimen__name">{style.label}</h3>
          <p className="type-specimen__token">{style.id}</p>
        </div>
        <dl className="type-specimen__metrics" aria-label={`${style.label} properties`}>
          <div><dt>Size</dt><dd>{style.size}px</dd></div>
          <div><dt>Line</dt><dd>{style.lineHeight}px</dd></div>
          <div><dt>Weight</dt><dd>{style.weight}</dd></div>
          <div><dt>Tracking</dt><dd>0px</dd></div>
        </dl>
      </header>
      <div className="type-specimen__canvas">
        {createElement(
          tag,
          previewProps,
          previewContent,
        )}
      </div>
      <div className="type-specimen__code">
        <code>{markup}</code>
        <button
          className="copy-button"
          type="button"
          onClick={() => onCopy?.(style, sample)}
          aria-label={`Copy ${style.label} ${format}`}
        >
          Copy
        </button>
      </div>
    </article>
  );
}
