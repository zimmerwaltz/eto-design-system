import { useEffect, useRef, useState } from "react";
import { ComponentsPage } from "./pages/ComponentsPage";
import { ColorPage } from "./pages/ColorPage";
import { EffectsPage } from "./pages/EffectsPage";
import { IconographyPage } from "./pages/IconographyPage";
import { SpacingPage } from "./pages/SpacingPage";
import { StrokePage } from "./pages/StrokePage";
import { TypographyPage } from "./pages/TypographyPage";
import { LoginTemplate } from "./templates/Login";

const pageTitles = {
  color: "Color",
  components: "Components",
  effects: "Effects",
  "figma-variables": "Figma Variables",
  iconography: "Iconography",
  login: "Login",
  spacing: "Spacing",
  stroke: "Stroke",
  typography: "Typography",
} as const;

type PageId = keyof typeof pageTitles;

const foundationNavigationItems: [PageId, string][] = [
  ["figma-variables", pageTitles["figma-variables"]],
  ["typography", pageTitles.typography],
  ["color", pageTitles.color],
  ["iconography", pageTitles.iconography],
  ["spacing", pageTitles.spacing],
  ["stroke", pageTitles.stroke],
  ["effects", pageTitles.effects],
];

function getActivePage(): PageId {
  const hash = window.location.hash.slice(1);
  return hash in pageTitles ? hash as PageId : "typography";
}

function FigmaVariablesPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Foundations / Figma Variables</p>
          <h1>Figma Variables</h1>
          <p className="page-header__description">
            The ETO variable architecture creates a deliberate relationship between raw values, semantic intent, and component usage.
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

      <section className="color-hierarchy" aria-label="Figma variable hierarchy">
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

      <section className="variable-example" aria-labelledby="variable-example-title">
        <div>
          <p className="section-kicker">Alias relationship</p>
          <h2 id="variable-example-title">From palette value to component use</h2>
          <p>This chain lets the component API stay meaningful while the underlying brand value is controlled centrally.</p>
        </div>
        <div className="variable-example__chain">
          <article className="variable-example__token">
            <span className="variable-example__swatch variable-example__swatch--blue" aria-hidden="true" />
            <p className="section-kicker">Primitive</p>
            <code>p_color/blue/40 (d)</code>
            <strong>#0071D0</strong>
            <p>The raw blue value stored in the Primitives collection.</p>
          </article>
          <span className="variable-example__arrow" aria-hidden="true">→</span>
          <article className="variable-example__token">
            <span className="variable-example__swatch variable-example__swatch--blue" aria-hidden="true" />
            <p className="section-kicker">Semantic</p>
            <code>s_color/primary/40 (d)</code>
            <strong>#0071D0</strong>
            <p>An intent-based alias that can be updated without changing the component token.</p>
          </article>
          <span className="variable-example__arrow" aria-hidden="true">→</span>
          <article className="variable-example__token">
            <span className="variable-example__swatch variable-example__swatch--blue" aria-hidden="true" />
            <p className="section-kicker">Component</p>
            <code>c_surface-color/primary/default</code>
            <strong>#0071D0</strong>
            <p>The applied token used by primary component surfaces.</p>
          </article>
        </div>
      </section>
    </>
  );
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(getActivePage);
  const [toastMessage, setToastMessage] = useState("");
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const toastTimeout = useRef<number | undefined>(undefined);

  useEffect(() => {
    const updatePage = () => setActivePage(getActivePage());
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  useEffect(() => {
    document.title = `${pageTitles[activePage]} — ETO Design System`;
  }, [activePage]);

  useEffect(
    () => () => window.clearTimeout(toastTimeout.current),
    [],
  );

  useEffect(() => {
    const updateVisibility = () => {
      setShowScrollToTop(window.scrollY >= window.innerHeight);
    };
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    updateVisibility();
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const notify = (message: string) => {
    setToastMessage(message);
    window.clearTimeout(toastTimeout.current);
    toastTimeout.current = window.setTimeout(() => setToastMessage(""), 2400);
  };

  if (activePage === "login") {
    return <LoginTemplate />;
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <aside className="sidebar" aria-label="Design system navigation">
        <a className="brand" href="/" aria-label="ETO Design System home">
          <span className="brand__mark" aria-hidden="true">E</span>
          <span><strong>ETO</strong><small>Design System</small></span>
        </a>
        <nav className="side-nav" aria-label="Design system navigation">
          <p className="side-nav__label">Foundations</p>
          {foundationNavigationItems.map(([id, title]) => {
            const isActive = id === activePage;
            return (
              <a
                className={`side-nav__link${isActive ? " side-nav__link--active" : ""}`}
                href={`#${id}`}
                key={id}
                aria-current={isActive ? "page" : undefined}
              >
                {title}
              </a>
            );
          })}
          <p className="side-nav__label">Components</p>
          <a
            className={`side-nav__link${activePage === "components" ? " side-nav__link--active" : ""}`}
            href="#components"
            aria-current={activePage === "components" ? "page" : undefined}
          >
            Button
          </a>
          <p className="side-nav__label">Templates</p>
          <a className="side-nav__link" href="#login">
            Login
          </a>
        </nav>
        <div className="sidebar__footer">
          <span className="status-dot" aria-hidden="true" />
          Foundation in progress
        </div>
      </aside>

      <main id="main-content" className="main-content">
        <div className="page-panel" hidden={activePage !== "typography"}>
          <TypographyPage onToast={notify} />
        </div>
        <div className="page-panel" hidden={activePage !== "color"}>
          <ColorPage onToast={notify} />
        </div>
        <div className="page-panel" hidden={activePage !== "iconography"}>
          <IconographyPage onToast={notify} />
        </div>
        <div className="page-panel" hidden={activePage !== "spacing"}>
          <SpacingPage onToast={notify} />
        </div>
        <div className="page-panel" hidden={activePage !== "stroke"}>
          <StrokePage onToast={notify} />
        </div>
        <div className="page-panel" hidden={activePage !== "effects"}>
          <EffectsPage onToast={notify} />
        </div>
        <div className="page-panel" hidden={activePage !== "figma-variables"}>
          <FigmaVariablesPage />
        </div>
        <div className="page-panel" hidden={activePage !== "components"}>
          <ComponentsPage />
        </div>
      </main>

      <div
        className={`toast${toastMessage ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toastMessage}
      </div>
      <button
        className="scroll-to-top"
        type="button"
        aria-label="Scroll to top"
        hidden={!showScrollToTop}
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          });
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 14 6-6 6 6" />
        </svg>
      </button>
    </div>
  );
}
