import type { EffectToken } from "../data/effects";
import type { CodeFormat } from "../ui";

export type EffectSpecimenProps = {
  effect: EffectToken;
  format?: CodeFormat;
  onCopy?: (text: string) => void;
};

export function EffectSpecimen({ effect, format = "React JSX", onCopy }: EffectSpecimenProps) {
  const cssText = `box-shadow: var(${effect.cssName});`;
  const reactText = `style={{ boxShadow: "var(${effect.cssName})" }}`;
  const usageText = format === "CSS" ? cssText : reactText;

  return (
    <article
      className="effect-specimen"
      data-effect-type={effect.type}
      data-effect-search={`${effect.figmaName} ${effect.cssName} ${effect.type} ${effect.id}`}
    >
      <header className="effect-specimen__header">
        <div>
          <p className="effect-specimen__category">{effect.type}</p>
          <h3>{effect.figmaName}</h3>
          <code>var({effect.cssName})</code>
        </div>
        <dl
          className="effect-specimen__metrics"
          aria-label={`${effect.figmaName} properties`}
        >
          <div><dt>X</dt><dd>{effect.x}px</dd></div>
          <div><dt>Y</dt><dd>{effect.y}px</dd></div>
          <div><dt>Blur</dt><dd>{effect.blur}px</dd></div>
          <div><dt>Spread</dt><dd>{effect.spread}px</dd></div>
        </dl>
      </header>
      <div className="effect-specimen__canvas">
        <div
          className="effect-specimen__sample"
          style={{ boxShadow: `var(${effect.cssName})` }}
        >
          <span>{effect.type}</span>
          <strong>{effect.figmaName.split("/").at(-1)}</strong>
        </div>
      </div>
      <footer className="effect-specimen__footer">
        <code>{usageText}</code>
        <button
          className="copy-button"
          type="button"
          onClick={() => onCopy?.(usageText)}
          aria-label={`Copy ${effect.figmaName} as ${format}`}
        >
          Copy token
        </button>
      </footer>
    </article>
  );
}
