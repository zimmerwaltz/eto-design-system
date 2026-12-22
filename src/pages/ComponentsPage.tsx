import { useState } from "react";
import { Button } from "../components/Button";
import { FilterTabs } from "../components/FilterTabs";
import { TextField, type TextFieldState } from "../components/TextField";

const buttonSetupSnippet = `import { Button, registerColorTokens } from "eto-design-system";
import "eto-design-system/styles.css";

registerColorTokens(
  document.documentElement,
);
`;

const buttonTypes = [
  "primary",
  "secondary",
  "outline",
  "success",
  "error",
  "warning",
] as const;

const buttonSizes = ["large", "regular", "small"] as const;
const buttonStates = ["default", "hover", "pressed", "focused", "disabled", "loading"] as const;
const textFieldStates: TextFieldState[] = [
  "placeholder",
  "filled",
  "hover-placeholder",
  "hover-filled",
  "focus-placeholder",
  "focus-filled",
  "error-placeholder",
  "error-filled",
  "disabled",
  "type-ahead-dropdown",
];

const textFieldReactSnippet = `import { TextField, registerColorTokens } from "eto-design-system";
import "eto-design-system/styles.css";

registerColorTokens(
  document.documentElement,
);

export function Example() {
  return (
    <TextField
      alignment="default"
      state="placeholder"
      label="Change Text"
      placeholder="Placeholder"
      required
    />
  );
}`;

export function ComponentsPage() {
  const [activeButtonSize, setActiveButtonSize] = useState<(typeof buttonSizes)[number]>("large");

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Components</p>
          <h1>Components</h1>
          <p className="page-header__description">
            Reusable ETO components, built from the design system foundations.
          </p>
        </div>
        <a
          className="figma-link"
          href="https://www.figma.com/design/m5quuVFYYv0FkOJeL6qAVM/ETO-Design-System?node-id=810-11785"
          target="_blank"
          rel="noreferrer"
        >
          Open Button in Figma <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="component-library" aria-labelledby="button-component-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">
              {activeButtonSize[0].toUpperCase() + activeButtonSize.slice(1)}
            </p>
            <h2 id="button-component-title">Button</h2>
            <p>
              {activeButtonSize[0].toUpperCase() + activeButtonSize.slice(1)} button
              states and implementation examples for each button type.
            </p>
          </div>
        </div>
        <article className="component-example component-example--button">
          <div className="component-example__preview button-documentation-preview">
            <div className="button-common-setup">
              <p className="section-kicker">Common setup</p>
              <pre><code>{buttonSetupSnippet}</code></pre>
              <div className="button-icon-examples">
                <Button leadingIcon="add">Leading icon</Button>
                <Button trailingIcon="arrow-right">Trailing icon</Button>
                <Button caret>With caret</Button>
              </div>
            </div>
            <div className="button-size-toggle">
              <span className="button-size-toggle__label">Button size</span>
              <FilterTabs
                items={buttonSizes}
                activeItem={activeButtonSize}
                label="Button size"
                onChange={setActiveButtonSize}
                labelForItem={(item) => item[0].toUpperCase() + item.slice(1)}
              />
            </div>
          </div>
        </article>
      </section>

      {buttonTypes.map((buttonType) => (
        <section
          className="component-library"
          aria-labelledby={`${buttonType}-button-title`}
          key={buttonType}
        >
          <div className="section-heading">
            <div>
              <p className="section-kicker">{buttonType[0].toUpperCase() + buttonType.slice(1)}</p>
              <h2 id={`${buttonType}-button-title`}>
                {buttonType[0].toUpperCase() + buttonType.slice(1)} Button
              </h2>
            </div>
          </div>
          {buttonSizes
            .filter((buttonSize) => buttonSize === activeButtonSize)
            .map((buttonSize) => (
            <div className="button-size-example" key={buttonSize}>
              <div className="button-size-heading">
                <p className="section-kicker">
                  {buttonSize[0].toUpperCase() + buttonSize.slice(1)}
                </p>
                <pre className="button-type-snippet">
                  <code>{`<Button type="${buttonType}" size="${buttonSize}">Button</Button>`}</code>
                </pre>
              </div>
              <article className="button-type-example">
                <div className="button-state-row">
                  {buttonStates.map((state) => (
                    <div className="button-state-example" key={state}>
                      <p className="button-state-example__label">{state}</p>
                      <Button
                        type={buttonType}
                        size={buttonSize}
                        state={state}
                        loadingLabel="Loading"
                      >
                        Button
                      </Button>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </section>
      ))}

      <section className="component-library" aria-labelledby="text-field-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Default / Text Field</p>
            <h2 id="text-field-title">Text Field</h2>
            <p>Default-alignment text field states from the ETO Figma component set.</p>
          </div>
        </div>
        <article className="component-example">
          <div className="component-example__preview text-field-state-grid">
            {textFieldStates.map((state) => (
              <div className="text-field-state-example" key={state}>
                <p className="text-field-state-example__label">
                  {state.replaceAll("-", " ")}
                </p>
                <TextField
                  alignment="default"
                  state={state}
                  id={`text-field-${state}`}
                  label="Change Text"
                  placeholder="Placeholder"
                  required
                />
              </div>
            ))}
          </div>
          <div className="component-example__code">
            <p className="section-kicker">React</p>
            <pre><code>{textFieldReactSnippet}</code></pre>
          </div>
        </article>
      </section>
    </>
  );
}
