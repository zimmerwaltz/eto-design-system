import { useState } from "react";
import { FilterTabs } from "../components/FilterTabs";
import { SpacingSpecimen } from "../components/SpacingSpecimen";
import {
  spacingCategories,
  spacingTokens,
} from "../data/spacing";
import { copyTextToClipboard, type CodeFormat } from "../ui";

const filters = ["All", ...spacingCategories] as const;

function formatRem(value: number): string {
  return `${Number((value / 16).toFixed(4))}rem`;
}

type SpacingPageProps = {
  onToast: (message: string) => void;
};

export function SpacingPage({ onToast }: SpacingPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [codeFormat, setCodeFormat] = useState<CodeFormat>("React JSX");

  const visibleTokens = spacingTokens.filter((token) => {
    const categoryMatches =
      activeCategory === "All" || token.category === activeCategory;
    const searchText =
      `${token.figmaName} ${token.cssName} ${token.scaleAlias} ${token.value}px ${formatRem(token.value)}`
        .toLowerCase();
    return categoryMatches && (!query.trim() || searchText.includes(query.trim().toLowerCase()));
  });

  const copySpacing = async (text: string) => {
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
          <p className="eyebrow">Foundations / Spacing</p>
          <h1>Spacing</h1>
          <p className="page-header__description">
            A constrained spacing scale for consistent padding, gaps, margins, and layout rhythm. Every spacing token aliases an approved primitive scale value.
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

      <section className="spacing-library" aria-labelledby="spacing-library-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Allowed values</p>
            <h2 id="spacing-library-title">Spacing scale</h2>
          </div>
          <p className="spacing-count" id="spacing-count">
            {visibleTokens.length} {visibleTokens.length === 1 ? "token" : "tokens"}
          </p>
        </div>
        <div className="spacing-toolbar">
          <FilterTabs
            id="spacing-code-format"
            items={["React JSX", "CSS"] as const}
            activeItem={codeFormat}
            label="Choose spacing code format"
            onChange={setCodeFormat}
          />
          <FilterTabs
            id="spacing-filters"
            items={filters}
            activeItem={activeCategory}
            label="Filter spacing category"
            onChange={setActiveCategory}
          />
          <label className="spacing-search">
            <span>Search tokens</span>
            <input
              type="search"
              id="spacing-search"
              placeholder="Search name or value"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </label>
        </div>
        <div className="spacing-list" id="spacing-list">
          {visibleTokens.map((token) => (
            <SpacingSpecimen
              key={token.id}
              token={token}
              format={codeFormat}
              onCopy={copySpacing}
            />
          ))}
        </div>
        <p className="spacing-empty" id="spacing-empty" hidden={visibleTokens.length > 0}>
          No spacing tokens match this search.
        </p>
      </section>

      <section className="usage-section" aria-labelledby="spacing-usage-title">
        <div>
          <p className="section-kicker">Usage</p>
          <h2 id="spacing-usage-title">Choose from the scale</h2>
        </div>
        <div className="usage-grid">
          <article className="guidance-card guidance-card--do">
            <span className="guidance-card__label">Do</span>
            <h3>Use semantic spacing tokens</h3>
            <p>Apply <code>var(--eto-spacing-160)</code> for a 16px gap, inset, or padding value.</p>
          </article>
          <article className="guidance-card guidance-card--avoid">
            <span className="guidance-card__label">Avoid</span>
            <h3>Do not invent values</h3>
            <p>Use only values from this page rather than introducing arbitrary pixel spacing.</p>
          </article>
          <article className="guidance-card">
            <span className="guidance-card__label">Alias model</span>
            <h3>Scale → Spacing</h3>
            <ul className="spacing-usage-list">
              <li><code>p_scale/160</code> stores the primitive 16px value.</li>
              <li><code>s_spacing/160</code> exposes it for approved UI spacing.</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
