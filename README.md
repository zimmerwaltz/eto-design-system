# ETO Design System

The package provides a React + TypeScript component library, a Vite-powered
documentation portal, and framework-independent CSS design tokens.

Use the large primary button in a React component. Components that use
component color tokens require registering the centralized color data on the
chosen CSS scope:

```tsx
import { Button, registerColorTokens } from "eto-design-system";
import "eto-design-system/styles.css";

registerColorTokens(document.documentElement);

export function Example() {
  return <Button>Button</Button>;
}
```

React and React DOM are peer dependencies and must be provided by the
consuming application.

## SVG icons

Run `npm run icons:normalize` to create normalized SVG copies in
`src/assets/icons/normalized/{bold,mono}`. The pipeline preserves the original
icons and registry, checks registry coverage and rendering-relevant SVG
structure, and writes per-asset before/after validation details to
`reports/svg-normalization-report.json`. See
`reports/svg-normalization-spec.md` for the preservation rules.

Run `npm run icons:compare-raster` to compare original and normalized SVG
renderings in Playwright Chromium. The comparison report, previews, difference
images, and review gallery are written under
`reports/svg-raster-comparison/`; neither icon tree nor the registry is changed.
