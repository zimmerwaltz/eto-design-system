import type { CSSProperties } from "react";
import type { SpacingToken } from "../data/spacing";
import type { CodeFormat } from "../ui";

function formatRem(value: number): string {
  return `${Number((value / 16).toFixed(4))}rem`;
}

export type SpacingSpecimenProps = {
  token: SpacingToken;
  format?: CodeFormat;
  onCopy?: (text: string) => void;
};

export function SpacingSpecimen({ token, format = "React JSX", onCopy }: SpacingSpecimenProps) {
  const cssText = `gap: var(${token.cssName});`;
  const reactText = `style={{ gap: "var(${token.cssName})" }}`;
  const usageText = format === "CSS" ? cssText : reactText;
  return (
    <article
      className="spacing-specimen"
      data-spacing-category={token.category}
      data-spacing-search={`${token.figmaName} ${token.cssName} ${token.scaleAlias} ${token.value}px ${formatRem(token.value)}`}
    >
      <header className="spacing-specimen__header">
        <div>
          <p className="spacing-specimen__category">{token.category}</p>
          <h3>{token.figmaName}</h3>
          <code>var({token.cssName})</code>
        </div>
        <dl
          className="spacing-specimen__metrics"
          aria-label={`${token.figmaName} values`}
        >
          <div><dt>Pixels</dt><dd>{token.value}px</dd></div>
          <div><dt>Rem</dt><dd>{formatRem(token.value)}</dd></div>
        </dl>
      </header>
      <div className="spacing-specimen__preview">
        <div className="spacing-specimen__measure">
          <span
            className="spacing-specimen__bar"
            style={{ "--spacing-value": `var(${token.cssName})` } as CSSProperties}
            aria-hidden="true"
          />
          <span>{token.value}px</span>
        </div>
        <div className="spacing-specimen__box-demo">
          <div style={{ padding: `var(${token.cssName})` }}>
            <span>Padding</span>
          </div>
          <div
            className="spacing-specimen__gap-demo"
            style={{ gap: `var(${token.cssName})` }}
          >
            <span>Item</span><span>Item</span><small>Gap</small>
          </div>
        </div>
      </div>
      <footer className="spacing-specimen__footer">
        <p><span aria-hidden="true">↳</span> Aliases <code>{token.scaleAlias}</code></p>
        <code className="spacing-specimen__usage">{usageText}</code>
        <button
          className="copy-button"
          type="button"
          onClick={() => onCopy?.(usageText)}
          aria-label={`Copy ${token.cssName} as ${format}`}
        >
          Copy token
        </button>
      </footer>
    </article>
  );
}
