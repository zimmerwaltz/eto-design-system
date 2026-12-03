import { StrokeSpecimen } from "../components/StrokeSpecimen";
import { StrokeRadiusSpecimen } from "../components/StrokeRadiusSpecimen";
import { useState } from "react";
import { FilterTabs } from "../components/FilterTabs";
import { strokeRadiusTokens, strokeWidthTokens } from "../data/strokes";
import { copyTextToClipboard, type CodeFormat } from "../ui";

type StrokePageProps = {
  onToast: (message: string) => void;
};

export function StrokePage({ onToast }: StrokePageProps) {
  const [activeStrokeType, setActiveStrokeType] = useState<"Width" | "Radius">("Width");
  const [codeFormat, setCodeFormat] = useState<CodeFormat>("React JSX");

  const copyStroke = async (text: string) => {
    onToast(
      await copyTextToClipboard(text)
        ? `${codeFormat} copied`
        : "Copy failed. Select the token name manually.",
    );
  };

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Foundations / Stroke</p>
          <h1>Stroke</h1>
          <p className="page-header__description">
            A fixed stroke-width scale for borders, outlines, dividers, and component states. Stroke widths are semantic aliases of the primitive scale.
          </p>
        </div>
        <a
          className="figma-link"
          href="https://www.figma.com/design/m5quuVFYYv0FkOJeL6qAVM/ETO-Design-System?node-id=17806-15930"
          target="_blank"
          rel="noreferrer"
        >
          Open in Figma <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="stroke-library" aria-labelledby="stroke-library-title">
        <div className="stroke-type-tabs">
          <FilterTabs
            id="stroke-type-tabs"
            items={["Width", "Radius"] as const}
            activeItem={activeStrokeType}
            label="Choose stroke specification"
            onChange={setActiveStrokeType}
          />
        </div>
        <div className="section-heading">
          <div>
            <p className="section-kicker">Allowed values</p>
            <h2 id="stroke-library-title">
              {activeStrokeType === "Width" ? "Stroke width scale" : "Stroke radius scale"}
            </h2>
          </div>
          <p className="stroke-count">
            {activeStrokeType === "Width" ? strokeWidthTokens.length : strokeRadiusTokens.length} tokens
          </p>
        </div>
        <div className="stroke-toolbar">
          <FilterTabs
            id="stroke-code-format"
            items={["React JSX", "CSS"] as const}
            activeItem={codeFormat}
            label="Choose stroke code format"
            onChange={setCodeFormat}
          />
        </div>
        {activeStrokeType === "Width" ? (
          <div className="stroke-list">
            {strokeWidthTokens.map((token) => (
              <StrokeSpecimen
                key={token.id}
                token={token}
                format={codeFormat}
                onCopy={copyStroke}
              />
            ))}
          </div>
        ) : (
          <div className="stroke-list">
            {strokeRadiusTokens.map((token) => (
              <StrokeRadiusSpecimen
                key={token.id}
                token={token}
                format={codeFormat}
                onCopy={copyStroke}
              />
            ))}
          </div>
        )}
      </section>

      <section className="usage-section" aria-labelledby="stroke-usage-title">
        <div>
          <p className="section-kicker">Usage</p>
          <h2 id="stroke-usage-title">
            {activeStrokeType === "Width" ? "Use strokes to define structure" : "Use radius to shape surfaces"}
          </h2>
        </div>
        <div className="usage-grid">
          <article className="guidance-card guidance-card--do">
            <span className="guidance-card__label">Do</span>
            <h3>{activeStrokeType === "Width" ? "Choose a semantic width" : "Choose a semantic radius"}</h3>
            <p>
              {activeStrokeType === "Width"
                ? <>Use <code>var(--eto-stroke-width-sm)</code> for a standard 2px card border.</>
                : <>Use <code>var(--eto-stroke-radius-md)</code> for an 8px card corner.</>}
            </p>
          </article>
          <article className="guidance-card guidance-card--avoid">
            <span className="guidance-card__label">Avoid</span>
            <h3>{activeStrokeType === "Width" ? "Do not invent widths" : "Do not invent radii"}</h3>
            <p>
              {activeStrokeType === "Width"
                ? "Use the approved scale instead of arbitrary border values such as 3px or 5px."
                : "Use the approved radius scale instead of arbitrary corner values."}
            </p>
          </article>
          <article className="guidance-card">
            <span className="guidance-card__label">Alias model</span>
            <h3>Scale → Stroke</h3>
            <ul className="spacing-usage-list">
              <li><code>p_scale/20</code> stores the primitive 2px value.</li>
              <li><code>s_stroke-width/sm</code> exposes it for borders.</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
