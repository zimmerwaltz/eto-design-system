import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { ColorSwatch } from "../components/ColorSwatch";
import { FilterTabs } from "../components/FilterTabs";
import {
  colorCollections,
  colorTokens,
  contrastRatio,
  type ColorCollection,
} from "../data/colors";
import { registerColorTokens } from "../register-color-tokens";
import { copyTextToClipboard, type CodeFormat } from "../ui";

const contrastPairs = [
  ["Primary on white", "c_text-color/primary/default", "c_surface-color/light/0"],
  ["Dark text on light surface", "c_text-color/dark/0", "c_surface-color/light/0"],
  ["White text on primary", "c_text-color/light/0", "c_surface-color/primary/default"],
  ["Warning text on subtle warning", "c_text-color/warning/default", "c_surface-color/warning/default-subtle"],
  ["Error text on subtle error", "c_text-color/error/default", "c_surface-color/error/default-subtle"],
  ["Success text on subtle success", "c_text-color/success/default", "c_surface-color/success/default-subtle"],
  ["Info text on subtle info", "c_text-color/info/default", "c_surface-color/info/default-subtle"],
] as const;

const roles = ["All", "text", "icon", "surface", "stroke"] as const;
const filterCollections = colorCollections;

type ColorPageProps = {
  onToast: (message: string) => void;
};

export function ColorPage({ onToast }: ColorPageProps) {
  const [activeCollection, setActiveCollection] = useState<ColorCollection>("Primitives");
  const [activeRole, setActiveRole] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [codeFormat, setCodeFormat] = useState<CodeFormat>("React JSX");

  useEffect(() => {
    registerColorTokens(document.documentElement);
  }, []);

  const collections = useMemo(() => colorCollections.map((collection) => {
    const collectionTokens = colorTokens.filter((token) => token.collection === collection);
    const groups = [...new Set(collectionTokens.map(
      (token) => token.role ? `${token.role}/${token.group}` : token.group,
    ))];
    return {
      collection,
      tokens: collectionTokens,
      groups: groups.map((groupKey) => {
        const tokens = collectionTokens.filter(
          (token) => (token.role ? `${token.role}/${token.group}` : token.group) === groupKey,
        );
        const label = groupKey.split("/")
          .map((part) => part.replaceAll("-", " "))
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" · ");
        return { key: groupKey, label, tokens };
      }),
    };
  }), []);

  const visibleCount = colorTokens.filter((token) => {
    const collectionMatches = token.collection === activeCollection;
    const roleMatches =
      activeCollection !== "Components" ||
      activeRole === "All" ||
      token.role === activeRole;
    const searchText = `${token.path} ${token.alias ?? ""}`.toLowerCase();
    return collectionMatches && roleMatches && (!query.trim() || searchText.includes(query.trim().toLowerCase()));
  }).length;

  const copyColor = async (text: string) => {
    onToast(
      await copyTextToClipboard(text)
        ? text.startsWith("var(")
          ? "CSS variable copied"
          : `${codeFormat} copied`
        : "Copy failed. Select the token name manually.",
    );
  };

  const colorByPath = useMemo(
    () => new Map(colorTokens.map((token) => [token.path, token])),
    [],
  );

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Foundations / Color</p>
          <h1>Color</h1>
          <p className="page-header__description">
            A variable-first color system organized from raw Primitives, through purpose-driven Semantics, to applied Component values for text, icons, surfaces, and strokes.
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

      <section className="color-hierarchy" aria-label="Color token hierarchy">
        <article>
          <span className="color-hierarchy__step">01</span>
          <h2>Primitives</h2>
          <p>Raw, named palette values. Use through an alias rather than directly in components.</p>
        </article>
        <span className="color-hierarchy__arrow" aria-hidden="true">→</span>
        <article>
          <span className="color-hierarchy__step">02</span>
          <h2>Semantics</h2>
          <p>Purpose-based aliases that communicate intent such as primary, success, and error.</p>
        </article>
        <span className="color-hierarchy__arrow" aria-hidden="true">→</span>
        <article>
          <span className="color-hierarchy__step">03</span>
          <h2>Components</h2>
          <p>Applied values for text, icon, surface, and stroke roles, including interaction states.</p>
        </article>
      </section>

      <section className="color-library" aria-labelledby="color-library-title">
        <div className="section-heading color-library__heading">
          <div>
            <p className="section-kicker">Variables</p>
            <h2 id="color-library-title">Explore the collections</h2>
          </div>
          <p className="color-count" id="color-count">
            {visibleCount} {visibleCount === 1 ? "token" : "tokens"}
          </p>
        </div>
        <div className="color-toolbar">
          <div className="color-toolbar__filters">
            <div className="color-toolbar__collection-row">
              <FilterTabs
                id="color-filters"
                items={filterCollections}
                activeItem={activeCollection}
                label="Filter color collection"
                onChange={setActiveCollection}
              />
              <FilterTabs
                id="color-code-format"
                items={["React JSX", "CSS"] as const}
                activeItem={codeFormat}
                label="Choose color code format"
                onChange={setCodeFormat}
                hidden={activeCollection === "Primitives"}
              />
            </div>
            <FilterTabs
              id="component-role-tabs"
              items={roles}
              activeItem={activeRole}
              label="Filter component color role"
              className="component-role-tabs"
              buttonClassName="component-role-tab"
              hidden={activeCollection !== "Components"}
              onChange={setActiveRole}
              labelForItem={(role) =>
                role === "All"
                  ? "All roles"
                  : role.charAt(0).toUpperCase() + role.slice(1)
              }
            />
          </div>
          <label className="color-search">
            <span>Search tokens</span>
            <input
              type="search"
              id="color-search"
              placeholder="Search name, alias, or role"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </label>
        </div>
        <div className="color-collections" id="color-grid">
          {collections.map(({ collection, tokens, groups }) => {
            const collectionMatches = collection === activeCollection;
            const visibleGroups = groups.filter((group) => group.tokens.some((token) => {
              const roleMatches =
                collection !== "Components" ||
                activeRole === "All" ||
                token.role === activeRole;
              const searchText = `${token.path} ${token.alias ?? ""}`.toLowerCase();
              return roleMatches && (!query.trim() || searchText.includes(query.trim().toLowerCase()));
            }));
            return (
              <section
                className="color-collection"
                data-color-collection={collection}
                aria-labelledby={`collection-${collection.toLowerCase()}`}
                key={collection}
                hidden={!collectionMatches || visibleGroups.length === 0}
              >
                <div className="color-collection__heading">
                  <p className="section-kicker">Collection</p>
                  <h2 id={`collection-${collection.toLowerCase()}`}>{collection}</h2>
                  <p>{tokens.length} color tokens</p>
                </div>
                <div className="color-groups">
                  {groups.map((group) => {
                    const visibleTokens = group.tokens.filter((token) => {
                      const roleMatches =
                        collection !== "Components" ||
                        activeRole === "All" ||
                        token.role === activeRole;
                      const searchText = `${token.path} ${token.alias ?? ""}`.toLowerCase();
                      return roleMatches && (!query.trim() || searchText.includes(query.trim().toLowerCase()));
                    });
                    return (
                      <section
                        className="color-group"
                        data-color-group={`${collection}-${group.key}`}
                        key={group.key}
                        hidden={visibleTokens.length === 0}
                      >
                        <div className="color-group__heading">
                          <h3>{group.label}</h3>
                          <span>{group.tokens.length}</span>
                        </div>
                        <div className="color-grid">
                          {visibleTokens.map((token) => (
                            <ColorSwatch
                              key={token.path}
                              token={token}
                              format={codeFormat}
                              showUsage={collection !== "Primitives"}
                              onCopy={copyColor}
                            />
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
        <p className="color-empty" id="color-empty" hidden={visibleCount > 0}>
          No tokens match this search.
        </p>
      </section>

      <section className="contrast-section" aria-labelledby="contrast-title">
        <div>
          <p className="section-kicker">Applied combinations</p>
          <h2 id="contrast-title">Component contrast checks</h2>
          <p>Automated contrast ratios for representative component foreground and background token pairs.</p>
        </div>
        <div className="contrast-grid" id="contrast-grid">
          {contrastPairs.map(([label, foregroundPath, backgroundPath]) => {
            const foreground = colorByPath.get(foregroundPath);
            const background = colorByPath.get(backgroundPath);
            if (!foreground || !background) return null;
            const ratio = contrastRatio(foreground.value, background.value);
            const style = {
              "--contrast-foreground": foreground.value,
              "--contrast-background": background.value,
            } as CSSProperties;
            return (
              <article
                className="contrast-card"
                key={label}
                style={style}
              >
                <div className="contrast-card__sample">
                  <strong>Aa</strong><span>Readable status and content</span>
                </div>
                <div className="contrast-card__details">
                  <div><h3>{label}</h3><p>{ratio.toFixed(2)}:1</p></div>
                  <span className={`contrast-badge ${ratio >= 4.5 ? "contrast-badge--pass" : "contrast-badge--review"}`}>
                    {ratio >= 4.5 ? "AA normal text" : "Review"}
                  </span>
                </div>
                <code>{foregroundPath}<br />{backgroundPath}</code>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
