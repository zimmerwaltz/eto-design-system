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
