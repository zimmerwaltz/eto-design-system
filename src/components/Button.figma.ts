// url=https://www.figma.com/design/m5quuVFYYv0FkOJeL6qAVM/ETO-Design-System?node-id=810-11785
// source=src/components/Button.tsx
// component=Button

import figma from "figma";

const instance = figma.selectedInstance;

const type = instance.getEnum("Type", {
  Primary: "primary",
  Secondary: "secondary",
  Outline: "outline",
  Success: "success",
  Error: "error",
  Warning: "warning",
});

const size = instance.getEnum("Size", {
  Small: "small",
  Regular: "regular",
  Large: "large",
});

const state = instance.getEnum("State", {
  Default: "default",
  Hover: "hover",
  Pressed: "pressed",
  Focused: "focused",
  Disabled: "disabled",
  Loading: "loading",
});

const leadingIcon = instance.getBoolean("Show Leading Icon")
  ? ' leadingIcon="add"'
  : "";
const trailingIcon = instance.getBoolean("Show Trailing Icon")
  ? ' trailingIcon="arrow-right"'
  : "";
const caret = instance.getBoolean("Show Caret") ? " caret" : "";

export default {
  example: figma.code`<Button type="${type}" size="${size}" state="${state}"${leadingIcon}${trailingIcon}${caret}>Button</Button>`,
  imports: ['import { Button } from "eto-design-system";'],
  id: "eto-button",
};
