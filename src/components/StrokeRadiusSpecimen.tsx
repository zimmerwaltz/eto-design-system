import type { StrokeRadiusToken } from "../data/strokes";
import type { CodeFormat } from "../ui";

export type StrokeRadiusSpecimenProps = {
  token: StrokeRadiusToken;
  format?: CodeFormat;
  onCopy?: (text: string) => void;
};

export function StrokeRadiusSpecimen({
  token,
  format = "React JSX",
  onCopy,
}: StrokeRadiusSpecimenProps) {
  const cssText = `border-radius: var(${token.cssName});`;
  const reactText = `style={{ borderRadius: "var(${token.cssName})" }}`;
  const usageText = format === "CSS" ? cssText : reactText;

  return (
    <article className="stroke-radius-specimen">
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
      <div className="stroke-radius-specimen__preview">
        <div
          className="stroke-radius-specimen__shape"
          style={{ borderRadius: `var(${token.cssName})` }}
        >
          <span>{token.id.toUpperCase()}</span>
        </div>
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
