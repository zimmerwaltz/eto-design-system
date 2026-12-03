import type { StrokeWidthToken } from "../data/strokes";
import type { CodeFormat } from "../ui";

export type StrokeSpecimenProps = {
  token: StrokeWidthToken;
  format?: CodeFormat;
  onCopy?: (text: string) => void;
};

export function StrokeSpecimen({ token, format = "React JSX", onCopy }: StrokeSpecimenProps) {
  const cssText = `border-width: var(${token.cssName});`;
  const reactText = `style={{ borderWidth: "var(${token.cssName})" }}`;
  const usageText = format === "CSS" ? cssText : reactText;
  return (
    <article className="stroke-specimen">
      <header className="stroke-specimen__header">
        <div>
          <p className="stroke-specimen__label">{token.id.toUpperCase()}</p>
          <h3>{token.figmaName}</h3>
          <code>var({token.cssName})</code>
        </div>
        <dl className="stroke-specimen__metrics" aria-label={`${token.figmaName} values`}>
          <div><dt>Pixels</dt><dd>{token.value}px</dd></div>
          <div><dt>Rem</dt><dd>{token.value / 16}rem</dd></div>
        </dl>
      </header>
      <div className="stroke-specimen__preview">
        <article
          className="stroke-specimen__card"
          style={{ borderWidth: `var(${token.cssName})` }}
        >
          <span>Card preview</span>
          <strong>{token.id.toUpperCase()} stroke</strong>
          <p>Consistent borders for content surfaces and controls.</p>
        </article>
      </div>
      <footer className="stroke-specimen__footer">
        <p><span aria-hidden="true">↳</span> Aliases <code>{token.scaleAlias}</code></p>
        <code className="stroke-specimen__usage">{usageText}</code>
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
