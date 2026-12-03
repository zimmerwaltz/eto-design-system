import { useState } from "react";
import { FilterTabs } from "../components/FilterTabs";
import {
  TypeSpecimen,
  type TypographyCodeFormat,
} from "../components/TypeSpecimen";
import {
  typographyCategories,
  typographyStyles,
  type TypographyStyle,
} from "../data/typography";
import { copyTextToClipboard } from "../ui";

const initialSample = "The quick brown fox jumps over the lazy dog. $9876543210";
const filters = ["All", ...typographyCategories] as const;

type TypographyPageProps = {
  onToast: (message: string) => void;
};

export function TypographyPage({ onToast }: TypographyPageProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [sample, setSample] = useState(initialSample);
  const [codeFormat, setCodeFormat] = useState<TypographyCodeFormat>("React JSX");

  const copyStyle = async (style: TypographyStyle, currentSample: string) => {
    const content = style.sample ?? currentSample;
    const markup = codeFormat === "React JSX"
      ? style.html === "a"
        ? `<a className="${style.className}" href="#typography">${content}</a>`
        : `<${style.html} className="${style.className}">${content}</${style.html}>`
      : style.html === "a"
        ? `<a class="${style.className}" href="#typography">${content}</a>`
        : `<${style.html} class="${style.className}">${content}</${style.html}>`;
    onToast(
      await copyTextToClipboard(markup)
        ? `${style.label} ${codeFormat} copied`
        : "Copy failed. Select the code example manually.",
    );
  };

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Foundations / Typography</p>
          <h1>Typography</h1>
          <p className="page-header__description">
            A shared type scale for clear, consistent, and accessible interfaces. These styles use Helvetica Neue with explicit sizes, line heights, and weights from the ETO Figma design system.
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

      <section className="control-bar" aria-labelledby="playground-title">
        <div className="control-bar__copy">
          <p className="section-kicker" id="playground-title">Specimen playground</p>
          <p>Change the sample text and filter the type scale below.</p>
        </div>
        <label className="sample-control">
          <span>Preview text</span>
          <input
            id="sample-text"
            type="text"
            value={sample}
            maxLength={120}
            onChange={(event) => setSample(event.currentTarget.value)}
          />
        </label>
      </section>

      <section id="typography" className="type-library" aria-labelledby="type-scale-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">The system</p>
            <h2 id="type-scale-title">Typography type scale</h2>
          </div>
          <div className="type-library__controls">
            <FilterTabs
              id="typography-format"
              items={["React JSX", "HTML"] as const}
              activeItem={codeFormat}
              label="Choose typography code format"
              onChange={setCodeFormat}
            />
            <FilterTabs
              id="typography-filters"
              items={filters}
              activeItem={activeFilter}
              label="Filter typography styles"
              onChange={setActiveFilter}
            />
          </div>
        </div>
        <div className="specimen-list" id="specimen-list">
          {typographyStyles
            .filter((style) => activeFilter === "All" || style.category === activeFilter)
            .map((style) => (
              <TypeSpecimen
                key={style.id}
                style={style}
                sample={sample}
                format={codeFormat}
                onCopy={copyStyle}
              />
            ))}
        </div>
      </section>

      <section className="usage-section" aria-labelledby="usage-title">
        <div>
          <p className="section-kicker">Usage</p>
          <h2 id="usage-title">Build hierarchy with meaning</h2>
        </div>
        <div className="usage-grid">
          <article className="guidance-card guidance-card--do">
            <span className="guidance-card__label">Do</span>
            <h3>Use semantic HTML</h3>
            <p>Start with one page-level <code>h1</code>, then nest headings according to the content hierarchy.</p>
          </article>
          <article className="guidance-card guidance-card--avoid">
            <span className="guidance-card__label">Avoid</span>
            <h3>Style hierarchy with size alone</h3>
            <p>Do not choose heading levels based on appearance. Use the semantic element first.</p>
          </article>
          <article className="guidance-card">
            <span className="guidance-card__label">Responsive</span>
            <h3>Let display text adapt</h3>
            <p>Display typography progresses from 28px on mobile to 32px on tablet and 36px on desktop.</p>
          </article>
        </div>
      </section>
    </>
  );
}
