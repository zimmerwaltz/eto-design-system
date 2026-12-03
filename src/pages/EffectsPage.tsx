import { useState } from "react";
import { EffectSpecimen } from "../components/EffectSpecimen";
import { FilterTabs } from "../components/FilterTabs";
import { effectTokens, effectTypes } from "../data/effects";
import { copyTextToClipboard, type CodeFormat } from "../ui";

const filters = ["All", ...effectTypes] as const;

type EffectsPageProps = {
  onToast: (message: string) => void;
};

export function EffectsPage({ onToast }: EffectsPageProps) {
  const [activeType, setActiveType] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [codeFormat, setCodeFormat] = useState<CodeFormat>("React JSX");

  const visibleEffects = effectTokens.filter((effect) => {
    const typeMatches = activeType === "All" || effect.type === activeType;
    const searchText =
      `${effect.figmaName} ${effect.cssName} ${effect.type} ${effect.id}`.toLowerCase();
    return typeMatches && (!query.trim() || searchText.includes(query.trim().toLowerCase()));
  });

  const copyEffect = async (text: string) => {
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
          <p className="eyebrow">Foundations / Effects</p>
          <h1>Effects</h1>
          <p className="page-header__description">
            Approved drop and inner shadows that communicate layering, elevation, and depth without introducing decorative effects.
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

      <section className="effects-library" aria-labelledby="effects-library-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Approved styles</p>
            <h2 id="effects-library-title">Shadow scale</h2>
          </div>
          <p className="effects-count" id="effects-count">
            {visibleEffects.length} {visibleEffects.length === 1 ? "effect" : "effects"}
          </p>
        </div>
        <div className="effects-toolbar">
          <FilterTabs
            id="effects-code-format"
            items={["React JSX", "CSS"] as const}
            activeItem={codeFormat}
            label="Choose effect code format"
            onChange={setCodeFormat}
          />
          <FilterTabs
            id="effects-filters"
            items={filters}
            activeItem={activeType}
            label="Filter effect type"
            onChange={setActiveType}
          />
          <label className="effects-search">
            <span>Search effects</span>
            <input
              type="search"
              id="effects-search"
              placeholder="Search name or type"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </label>
        </div>
        <div className="effects-list" id="effects-list">
          {visibleEffects.map((effect) => (
            <EffectSpecimen
              key={effect.id}
              effect={effect}
              format={codeFormat}
              onCopy={copyEffect}
            />
          ))}
        </div>
        <p className="effects-empty" id="effects-empty" hidden={visibleEffects.length > 0}>
          No effects match your search.
        </p>
      </section>

      <section className="usage-section" aria-labelledby="effects-usage-title">
        <div>
          <p className="section-kicker">Usage</p>
          <h2 id="effects-usage-title">Use depth to explain hierarchy</h2>
        </div>
        <div className="usage-grid">
          <article className="guidance-card guidance-card--do">
            <span className="guidance-card__label">Do</span>
            <h3>Match shadow to elevation</h3>
            <p>Use subtle effects for nearby layers and stronger effects only for prominent overlays.</p>
          </article>
          <article className="guidance-card guidance-card--avoid">
            <span className="guidance-card__label">Avoid</span>
            <h3>Do not decorate every surface</h3>
            <p>Shadows should communicate position and interaction, not distinguish all visual sections.</p>
          </article>
          <article className="guidance-card">
            <span className="guidance-card__label">Token</span>
            <h3>Use the complete effect</h3>
            <p>Apply <code>box-shadow: var(--eto-effect-drop-shadow-4dp);</code> rather than rebuilding the effect.</p>
          </article>
        </div>
      </section>
    </>
  );
}
