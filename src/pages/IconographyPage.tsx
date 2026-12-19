import { useMemo, useState } from "react";
import { Icon, type IconProps } from "../components/Icon";
import iconRegistryData from "../assets/icons/icon-registry.json";
import { iconSizeTokens, type IconSizeToken } from "../data/iconography";
import { FilterTabs } from "../components/FilterTabs";
import { copyTextToClipboard } from "../ui";

const iconStyles = ["mono", "bold"] as const;
type IconStyle = (typeof iconStyles)[number];
type IconName = IconProps["name"];
type IconSize = IconSizeToken["id"];

const iconRegistry = iconRegistryData.map((icon) => ({
  ...icon,
  name: icon.name as IconName,
}));

const allCategories = "all";

function formatLabel(value: string): string {
  return value
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

type IconographyPageProps = {
  onToast: (message: string) => void;
};

export function IconographyPage({ onToast }: IconographyPageProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(allCategories);
  const [style, setStyle] = useState<IconStyle>("mono");
  const [size, setSize] = useState<IconSize>("md");
  const [selectedName, setSelectedName] = useState<IconName | null>(null);

  const categories = useMemo(
    () => [...new Set(iconRegistry.map((icon) => icon.category))].sort(),
    [],
  );
  const filteredIcons = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return iconRegistry.filter((icon) => {
      const matchesCategory = category === allCategories || icon.category === category;
      const searchableText = `${icon.name} ${icon.category} ${icon.tags.join(" ")}`
        .toLocaleLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [category, query]);
  const selectedIcon = filteredIcons.find((icon) => icon.name === selectedName);
  const selectedStyleAvailable = selectedIcon?.styles.includes(style) ?? false;
  const usageExample = selectedIcon
    ? `<Icon name="${selectedIcon.name}" size="${size}" variant="${style}" />`
    : "";
  const visibleVariantCount = filteredIcons.reduce(
    (count, icon) => count + icon.styles.length,
    0,
  );

  const resetControls = () => {
    setQuery("");
    setCategory(allCategories);
    setStyle("mono");
    setSize("md");
    setSelectedName(null);
  };

  const updateSize = (value: string) => {
    const token = iconSizeTokens.find((item) => item.id === value);
    if (!token) {
      throw new Error(`Unknown icon size token "${value}".`);
    }
    setSize(token.id);
  };

  const copyUsageExample = async () => {
    if (!selectedIcon || !selectedStyleAvailable) {
      return;
    }

    onToast(
      await copyTextToClipboard(usageExample)
        ? "Icon usage example copied"
        : "Copy failed. Select the example manually.",
    );
  };

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Foundations / Iconography</p>
          <h1>Iconography</h1>
          <p className="page-header__description">
            Explore the ETO icon library. Browse available icons, compare visual styles and sizes, and copy implementation-ready React examples.
          </p>
        </div>
      </header>

      <section className="iconography-library" aria-labelledby="iconography-library-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Icon library</p>
            <h2 id="iconography-library-title">Browse the collection</h2>
          </div>
          <p className="color-count" aria-live="polite" aria-atomic="true">
            {filteredIcons.length} of {iconRegistry.length} icons · {visibleVariantCount} variants
          </p>
        </div>

        <div className="iconography-toolbar">
          <div className="iconography-controls">
            <label className="iconography-control iconography-control--search">
              <span>Search icons</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
                placeholder="Search name, category, or tag"
              />
            </label>

            <label className="iconography-control">
              <span>Category</span>
              <select
                className="iconography-select"
                value={category}
                onChange={(event) => setCategory(event.currentTarget.value)}
              >
                <option value={allCategories}>All categories</option>
                {categories.map((item) => (
                  <option value={item} key={item}>{formatLabel(item)}</option>
                ))}
              </select>
            </label>

            <label className="iconography-control">
              <span>Preview size</span>
              <select
                className="iconography-select"
                value={size}
                onChange={(event) => updateSize(event.currentTarget.value)}
              >
                {iconSizeTokens.map((token) => (
                  <option value={token.id} key={token.id}>
                    {token.id} ({token.value}px)
                  </option>
                ))}
              </select>
            </label>

            <div className="iconography-style-control">
              <span className="iconography-control__label">Style</span>
              <FilterTabs
                id="iconography-style"
                items={iconStyles}
                activeItem={style}
                label="Choose icon style"
                labelForItem={formatLabel}
                onChange={setStyle}
              />
            </div>
          </div>

          <div className="iconography-toolbar__summary">
            <p>Unavailable variants are marked on each icon and are not substituted.</p>
            <button
              className="iconography-reset"
              type="button"
              onClick={resetControls}
              disabled={!query && category === allCategories && style === "mono" && size === "md" && !selectedName}
            >
              Reset controls
            </button>
          </div>
        </div>

        {selectedIcon && (
          <section className="iconography-details" id="iconography-details" aria-labelledby="iconography-details-title">
            <div className="iconography-details__heading">
              <div>
                <p className="section-kicker">Selected icon</p>
                <h3 id="iconography-details-title">{formatLabel(selectedIcon.name)}</h3>
                <p>{formatLabel(selectedIcon.category)}</p>
              </div>
              <button
                className="iconography-reset"
                type="button"
                onClick={() => setSelectedName(null)}
                aria-label={`Close ${selectedIcon.name} details`}
              >
                Close details
              </button>
            </div>

            <div className="iconography-details__content">
              <div className="iconography-details__preview">
                {selectedStyleAvailable
                  ? <Icon name={selectedIcon.name} size={size} variant={style} aria-hidden={true} />
                  : <span className="iconography-unavailable">No {formatLabel(style)} variant</span>}
              </div>
              <dl className="iconography-details__metadata">
                <div>
                  <dt>Variants</dt>
                  <dd>{iconStyles.map((item) => (
                    <span key={item}>{formatLabel(item)}: {selectedIcon.styles.includes(item) ? "available" : "unavailable"}</span>
                  ))}</dd>
                </div>
                <div>
                  <dt>Registry sizes</dt>
                  <dd>{selectedIcon.sizes.length
                    ? selectedIcon.sizes.map((item) => `${item}px`).join(", ")
                    : "Not specified"}</dd>
                </div>
                <div>
                  <dt>Figma component set</dt>
                  <dd>{selectedIcon.figmaComponentSetId
                    ? <code>{selectedIcon.figmaComponentSetId}</code>
                    : "Not available"}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{formatLabel(selectedIcon.status)}</dd>
                </div>
              </dl>
              <div className="iconography-details__example">
                <div>
                  <p className="section-kicker">React example</p>
                  <pre><code>{usageExample}</code></pre>
                  {!selectedStyleAvailable && (
                    <p className="iconography-details__note">
                      This icon has no {formatLabel(style)} variant. Choose an available style to copy a working example.
                    </p>
                  )}
                </div>
                <button
                  className="iconography-copy"
                  type="button"
                  onClick={copyUsageExample}
                  disabled={!selectedStyleAvailable}
                  aria-label={`Copy ${selectedIcon.name} React usage example`}
                >
                  Copy example
                </button>
              </div>
            </div>
          </section>
        )}

        {filteredIcons.length > 0 ? (
          <div className="iconography-grid" aria-label="Icon results">
            {filteredIcons.map((icon) => {
              const isSelected = icon.name === selectedName;
              const hasSelectedStyle = icon.styles.includes(style);
              return (
                <button
                  className={`iconography-card${isSelected ? " is-selected" : ""}`}
                  type="button"
                  key={icon.name}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedName(isSelected ? null : icon.name)}
                >
                  <span className="iconography-card__preview">
                    {hasSelectedStyle
                      ? <Icon name={icon.name} size={size} variant={style} aria-hidden={true} />
                      : <span className="iconography-unavailable">
                          No {formatLabel(style)} variant
                        </span>}
                  </span>
                  <span className="iconography-card__name">{formatLabel(icon.name)}</span>
                  <span className="iconography-card__category">{formatLabel(icon.category)}</span>
                  <span className="iconography-card__availability">
                    {iconStyles.map((item) => (
                      <span
                        className={icon.styles.includes(item) ? "is-available" : "is-unavailable"}
                        key={item}
                      >
                        {formatLabel(item)} {icon.styles.includes(item) ? "available" : "unavailable"}
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="iconography-empty" role="status">
            No icons match your search and category. Try a different term or reset the controls.
          </p>
        )}
      </section>
    </>
  );
}
