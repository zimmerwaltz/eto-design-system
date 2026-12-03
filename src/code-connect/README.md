# Figma Code Connect templates

Code Connect is configured to discover `src/**/*.figma.ts` template files and
present their snippets with the `React` / `jsx` label. Use Figma's
framework-agnostic template format for new mappings.

Only add a template after verifying both:

- The Figma URL points to an actual main component or component set in the
  ETO Design System file.
- The referenced implementation is an existing exported component from this
  package.

Put each template beside its component when practical. Its required metadata
comment must use the exact Figma component URL and code source path, and its
snippet must reflect the component's real public React API. Do not infer node
IDs or publish mappings from a frame or canvas that does not contain a verified
component target.

The first verified mapping is the `Button` component set:

- Figma: `https://www.figma.com/design/m5quuVFYYv0FkOJeL6qAVM/ETO-Design-System?node-id=810-11785`
- Implementation: `src/components/Button.tsx`
- Template: `src/components/Button.figma.ts`

The template maps Figma `Type`, `Size`, and `State` properties to the coded
React `type`, `size`, and `state` APIs. It is limited to the implemented Large
button size.

Official references:

- [Code Connect quickstart](https://developers.figma.com/docs/code-connect/quickstart-guide/)
- [Writing template files](https://developers.figma.com/docs/code-connect/template-files/)
