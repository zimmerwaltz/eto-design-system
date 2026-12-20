
# DESIGN.md

## Document History

| Date | Updated By | Description |
|---|---|---|
| 20 December 2026 | Zubin Charles | Initial creation.|

# ETO Design System — Design Standards and Guidelines

**Version:** 0.1.0  
**Status:** Draft — Approved Baseline  
**Last Updated:** December 2026

---

# 1. PURPOSE

This document defines the global design standards, visual principles, design foundations, and design-to-code conventions for the ETO Design System.

It acts as the shared reference for designers, developers, and AI agents working with the design system.

The objective is to ensure consistency between Figma designs, coded components, and the documentation portal.

This document covers:

- Design principles and visual standards.
- Design token architecture and usage.
- Typography, color, spacing, elevation, strokes, and iconography.
- Responsive design conventions.
- Interaction states and accessibility.
- Design-to-code implementation guidance.
- Design system governance and maintenance.

Product vision, release scope, functional requirements, and acceptance criteria are defined in `PRD.md`.

AI operating procedures and agent workflows are defined in `.github/copilot-instructions.md`.

---

# 2. DESIGN PRINCIPLES

All design decisions should follow these principles.

## 2.1 Consistency

- Maintain a consistent visual language across all components and interfaces.
- Reuse established design tokens, components, and patterns wherever possible.
- Avoid introducing visual variations without a clear requirement.
- Ensure that equivalent interactions and components behave consistently.

## 2.2 Reusability

- Prioritize reusable components over one-off implementations.
- Design components to support clearly defined use cases and variants.
- Avoid unnecessary component duplication.
- Prefer composition when combining existing components into more complex interfaces.

## 2.3 Clarity and Usability

- Prioritize clear information hierarchy and predictable interaction patterns.
- Ensure that layouts communicate relationships between content and actions.
- Avoid unnecessary visual complexity.
- Make important actions, statuses, and feedback easy to identify.

## 2.4 Accessibility

- Design interfaces to meet WCAG 2.2 AA requirements.
- Maintain sufficient contrast, readable typography, and clear interaction states.
- Ensure that components support keyboard interaction and assistive technologies.
- Do not rely exclusively on color to communicate information.

## 2.5 Scalability

- Use a structured token architecture.
- Support responsive layouts across desktop, tablet, and mobile.
- Design components with extensibility in mind without introducing unnecessary complexity.
- Maintain consistency as the component library and documentation portal evolve.

---

# 3. DESIGN SOURCE OF TRUTH

The ETO Design System uses multiple sources of truth, depending on the type of information being referenced.

| Source | Responsibility |
|---|---|
| `PRD.md` | Product vision, requirements, release scope, and approved product decisions. |
| `DESIGN.md` | Global visual standards, design foundations, token usage, and design conventions. |
| Figma | Approved visual designs, component specifications, variants, and design intent. |
| Codebase | Actual implementation, component APIs, technical architecture, and runtime behaviour. |
| `.github/copilot-instructions.md` | Global AI operating rules and development workflows. |
| Agent files | Responsibilities, permissions, and task-specific execution workflows. |

## 3.1 Context-Dependent Authority

- Figma is the source of truth for approved visual design intent.
- The codebase is the source of truth for technical implementation and existing runtime behaviour.
- `DESIGN.md` defines global visual standards and design conventions.
- `PRD.md` defines product requirements and release priorities.
- AI agents must use the appropriate source for the information they are evaluating.

## 3.2 Handling Conflicts

When sources disagree:

- Identify the specific inconsistency.
- Determine which source governs the affected decision.
- Check whether the difference is intentional or represents outdated information.
- Document the discrepancy and recommend a resolution.
- Do not silently override an approved design, token, component API, or implementation decision.

Any significant change to established design foundations requires approval.

---

# 4. DESIGN TOKEN ARCHITECTURE

The ETO Design System uses design tokens to maintain consistency between Figma and code.

Tokens should be structured and reusable rather than implemented as arbitrary values throughout the interface.

## 4.1 Token Hierarchy

The token architecture follows three levels:

1. **Primitive tokens:** Raw foundational values such as color values, spacing scales, and typography measurements.
2. **Semantic tokens:** Tokens that communicate purpose or meaning, such as text, surface, border, and interactive colors.
3. **Component tokens:** Tokens associated with specific component properties or states.

Use the appropriate token level based on the context and existing implementation.

## 4.2 Token Usage Rules

- Reuse existing tokens wherever an appropriate token is available.
- Do not introduce new values when an existing token already satisfies the requirement.
- Maintain consistency between Figma variables and code-level CSS custom properties.
- Do not duplicate token definitions unnecessarily.
- Do not modify foundational tokens without approval.
- If a required token does not exist, identify the gap before introducing a replacement.

## 4.3 Strict Token Adherence

The following properties must use existing design tokens wherever those tokens are available:

- Spacing and padding.
- Border radius.
- Stroke width.
- Elevation and shadows.
- Other foundational properties represented in the token system.

Do not introduce arbitrary values for these properties when an appropriate token exists.

## 4.4 Exceptions

One-off values may be used when a genuine design or implementation requirement cannot be satisfied by the existing token system.

When using a hardcoded value:

- Identify the exact value.
- Identify the affected element or property.
- Explain why an existing token is unsuitable.
- Disclose the exception in the implementation summary.

Do not silently introduce hardcoded values as permanent design conventions.

---

# 5. COLOR

Color usage must remain consistent with the established ETO color foundations.

## 5.1 Color Token Usage

- Use existing color tokens by default.
- Prefer semantic color tokens when they communicate the intended purpose.
- Avoid introducing duplicate colors with slightly different values.
- Maintain consistency across component states and interaction states.
- Do not modify existing color tokens without approval.

## 5.2 Color Application

Color should communicate visual hierarchy, interaction, status, and information.

Consider the following applications:

- Primary and secondary actions.
- Text and supporting content.
- Backgrounds and surfaces.
- Borders and dividers.
- Interactive and focus states.
- Feedback and status indicators.

Use existing semantic definitions wherever available.

## 5.3 Color Exceptions

If a one-off color is required:

- Use it only for the specific requirement.
- Do not register it as a new token without approval.
- Disclose the exact color value, affected element, and reason.

## 5.4 Accessibility

- Maintain WCAG 2.2 AA contrast requirements.
- Ensure that text and interactive elements remain distinguishable.
- Do not rely on color alone to communicate status or meaning.
- Validate contrast for relevant component states.

---

# 6. TYPOGRAPHY

The ETO Design System uses **Helvetica Neue** as its established typeface.

## 6.1 Typography Usage

- Use Helvetica Neue consistently across the design system.
- Reuse existing typography styles and tokens from Figma and the codebase.
- Maintain the established hierarchy between headings, body text, labels, and supporting content.
- Avoid introducing additional typefaces without approval.
- Do not create arbitrary typography variations when an existing style is suitable.

## 6.2 Typography Consistency

Typography should support:

- Clear content hierarchy.
- Readability across different screen sizes.
- Consistent component layouts.
- Predictable text sizing and spacing.
- Accessible presentation of information.

When implementing typography, inspect the existing design tokens and styles rather than relying on visual approximation.

---

# 7. SPACING AND LAYOUT

Spacing and layout must follow the established ETO spacing foundations.

## 7.1 Spacing Usage

- Use existing spacing tokens for margins, padding, and gaps.
- Maintain consistent spacing relationships between related elements.
- Avoid arbitrary spacing values when an appropriate token exists.
- Preserve the intended alignment and proportions of the approved design.
- Do not introduce new spacing scales without approval.

## 7.2 Layout Principles

- Use consistent alignment and grouping.
- Maintain clear separation between independent content sections.
- Preserve the visual hierarchy established in the design.
- Avoid unnecessary nesting and excessive container complexity.
- Ensure layouts remain usable at supported responsive breakpoints.

## 7.3 Responsive Layouts

Layouts should adapt to available screen space without compromising content hierarchy or usability.

Use the responsive conventions defined in Section 11.

---

# 8. ELEVATION AND EFFECTS

Elevation and visual effects must follow the established ETO foundations.

## 8.1 Elevation

- Reuse existing elevation tokens.
- Apply elevation consistently to elements that require visual separation.
- Avoid introducing arbitrary shadow values.
- Do not use elevation as a substitute for clear layout hierarchy.

## 8.2 Effects

- Reuse established effects and styles from Figma where available.
- Maintain consistency between design specifications and coded implementations.
- Avoid introducing unnecessary decorative effects.
- Preserve the intended visual appearance of approved components.

Any new foundational elevation or effect values require approval.

---

# 9. STROKES AND BORDERS

Stroke widths, border treatments, and corner radii must follow the established design foundations.

## 9.1 Stroke Usage

- Use existing stroke-width tokens.
- Maintain consistent border treatments across related components.
- Avoid arbitrary stroke widths.
- Preserve the visual hierarchy between primary, secondary, and subtle borders.

## 9.2 Border Radius

- Use existing border-radius tokens.
- Maintain consistent corner treatments across components.
- Avoid introducing one-off radius values when an appropriate token exists.

## 9.3 Dividers and Separators

- Use established border and color tokens.
- Maintain consistent thickness and visual weight.
- Ensure separators support content grouping without creating unnecessary visual noise.

---

# 10. ICONOGRAPHY

The ETO Design System uses a centralized icon registry and a standardized collection of SVG assets.

## 10.1 Icon Source

- Reuse icons from the established icon registry.
- Do not create duplicate icons when an equivalent asset already exists.
- Use the available bold and mono icon styles based on the intended design.
- Respect the available size variants and existing icon size tokens.
- Do not replace established icons with Unicode characters or arbitrary icon libraries.

## 10.2 Icon Variants

The icon system supports two visual styles:

- **Bold:** Use the bold variant when the design requires the established bold icon treatment.
- **Mono:** Use the mono variant when the design requires the established mono icon treatment.

When both variants are available, select the variant that matches the approved Figma design.

If only one variant exists, use the available asset rather than creating an unapproved replacement.

## 10.3 Icon Sizing

- Use existing icon size tokens.
- Preserve the intended proportions and viewBox of the SVG.
- Do not distort icons to fit arbitrary dimensions.
- Use the appropriate size variant for the component and context.

## 10.4 SVG Preservation

When working with existing SVG assets:

- Preserve path geometry and viewBox definitions.
- Preserve SVG definitions, clip paths, and other rendering-relevant structures.
- Preserve intentional multicolor treatments.
- Do not globally replace SVG fills or strokes without checking the asset.
- Apply `currentColor` compatibility only where the asset is designed to support it.

## 10.5 Icon Accessibility

- Decorative icons should not create unnecessary announcements for assistive technologies.
- Icons that communicate meaning must have an accessible name or an equivalent text label.
- Do not rely exclusively on an icon to communicate an important action when its meaning is ambiguous.

---

# 11. RESPONSIVE DESIGN

The ETO Design System targets responsive web applications across desktop, tablet, and mobile.

Desktop and tablet experiences receive priority in the initial implementation scope. Mobile layouts must still follow the established responsive conventions.

## 11.1 Breakpoints

Use the following breakpoint definitions consistently:

| Device | Breakpoint |
|---|---|
| Mobile | 0–767px |
| Tablet | 768–1280px |
| Desktop | 1281px and above |

These ranges represent the project's agreed responsive breakpoints.

## 11.2 Responsive Behaviour

- Preserve content hierarchy across screen sizes.
- Maintain appropriate spacing and alignment.
- Ensure components remain usable within available viewport dimensions.
- Avoid unnecessary horizontal scrolling.
- Adapt layouts when the available width requires it.
- Preserve important content and actions when layouts change.

## 11.3 Missing Mobile Specifications

When a Figma design does not include a mobile reference:

- Do not assume that the desktop layout should simply scale down.
- Use established responsive patterns and existing component behaviour.
- Make low-risk visual and layout inferences where necessary.
- Document the inferred behaviour and relevant assumptions.
- Escalate significant structural or interaction changes for approval.

---

# 12. INTERACTION AND COMPONENT STATES

Components must provide consistent and predictable interaction behaviour.

## 12.1 Component States

Implement the states relevant to each component and its intended use case.

These may include:

- Default.
- Hover.
- Focus.
- Active or pressed.
- Disabled.
- Loading.
- Selected.
- Error.
- Success.
- Read-only.

Not every component requires every state. State requirements should be determined by the component's functionality and approved design.

## 12.2 Interaction Consistency

- Maintain consistent interaction patterns across similar components.
- Provide clear feedback for user actions.
- Ensure interactive elements have visible focus states.
- Do not introduce interaction behaviour that conflicts with the approved design.
- Preserve predictable behaviour across responsive breakpoints.

## 12.3 Motion and Transitions

- Use motion only when it supports interaction clarity or user feedback.
- Keep transitions purposeful and consistent.
- Avoid unnecessary decorative animation.
- Respect reduced-motion preferences where applicable.
- Do not introduce complex motion patterns without an established requirement.

---

# 13. ACCESSIBILITY

Accessibility is a foundational requirement of the ETO Design System.

The target standard is **WCAG 2.2 AA**.

## 13.1 Visual Accessibility

- Maintain sufficient text and non-text contrast.
- Use readable typography.
- Ensure important information is not communicated through color alone.
- Maintain visible focus indicators.
- Avoid relying exclusively on visual position or appearance to communicate meaning.

## 13.2 Interaction Accessibility

- Support keyboard navigation for interactive components.
- Maintain logical focus order.
- Ensure controls have accessible names and appropriate semantic roles.
- Provide clear feedback for errors and state changes.
- Ensure disabled and read-only states are distinguishable.

## 13.3 Component Accessibility

- Use appropriate semantic HTML elements.
- Implement accessible labels and descriptions where required.
- Support relevant ARIA attributes when native HTML semantics are insufficient.
- Ensure interactive controls can be operated using supported input methods.
- Validate accessibility as part of component implementation and testing.

---

# 14. CSS AND STYLING CONVENTIONS

The ETO Design System uses plain CSS with custom properties.

Tailwind CSS is not part of the approved technology stack.

## 14.1 CSS Architecture

- Use plain CSS for component styling.
- Use CSS custom properties for design tokens.
- Follow the existing project stylesheet organization.
- Keep component styles maintainable and scoped appropriately.
- Avoid introducing unnecessary styling dependencies.

## 14.2 Naming Conventions

Use the `--eto-` prefix for ETO-specific CSS custom properties and follow the established project naming conventions.

Maintain consistency with existing component class naming patterns.

## 14.3 Token Integration

- Connect coded styles to the existing token definitions.
- Avoid duplicating token values in component stylesheets.
- Maintain consistency between token definitions and their usage.
- Keep framework-independent token definitions separate from framework-specific implementation concerns.

## 14.4 Styling Restrictions

- Do not introduce Tailwind CSS.
- Do not create arbitrary global styles that conflict with existing foundations.
- Do not override established component styles without understanding their dependencies.
- Avoid unnecessary CSS refactoring.
- Do not modify foundational token definitions without approval.

---

# 15. DESIGN-TO-CODE IMPLEMENTATION GUIDANCE

Design implementation must preserve the intent of the approved Figma design while following the technical architecture of the existing codebase.

## 15.1 Figma Inspection

Before implementation:

- Inspect the relevant Figma frame and component hierarchy.
- Review component variants and properties.
- Inspect variables, typography, spacing, effects, and icon usage.
- Identify existing component mappings through Figma Code Connect.
- Review relevant interaction and responsive specifications.
- Identify missing or ambiguous design specifications.

## 15.2 Component Reuse

- Reuse existing ETO components wherever appropriate.
- Prefer extending an existing component over creating a duplicate.
- Use composition for more complex interfaces.
- Avoid introducing unnecessary component variants.
- Ensure that new components follow established API and styling conventions.

## 15.3 Design Fidelity

- Preserve the approved visual hierarchy, proportions, spacing, and alignment.
- Use existing design tokens wherever available.
- Match component states and variants to the approved design.
- Avoid unnecessary visual interpretation when the Figma specification is clear.
- Document low-risk visual inferences when specifications are incomplete.

## 15.4 Design and Code Discrepancies

When Figma and the codebase differ:

- Identify the exact discrepancy.
- Determine whether the design or implementation represents the intended approved state.
- Check for existing implementation constraints or established component behaviour.
- Recommend a resolution before making significant changes.
- Do not silently change either source.

---

# 16. AI AGENT DESIGN GUIDANCE

AI agents working on the ETO Design System must follow the design standards defined in this document.

## 16.1 General Rules

- Read and follow `PRD.md` and `DESIGN.md` before making relevant design or implementation decisions.
- Inspect existing Figma specifications and codebase conventions.
- Reuse existing tokens, components, and patterns.
- Do not invent new design foundations when established ones are available.
- Identify missing specifications rather than silently assuming requirements.
- Document low-risk inferences and disclose deviations.

## 16.2 Design Decisions

Agents may make low-risk visual and layout inferences when the design specification is incomplete, provided they document the decision and its rationale.

Significant decisions require approval, including changes to:

- Foundational design tokens.
- Global typography and color conventions.
- Public component APIs.
- Component architecture.
- Accessibility standards.
- Approved product and release scope.

## 16.3 Agent Responsibilities

- The Design Planner evaluates design intent, feasibility, reuse, and implementation requirements without modifying project files.
- The Frontend Engineer implements approved design plans while following the established design and technical standards.
- Both agents must follow the global operating rules defined in `.github/copilot-instructions.md`.

## 16.4 Specialized Agent Skills

When relevant specialized Agent Skills are available, agents may use them to perform focused tasks such as copy refinement or other design-related workflows.

- Discover relevant skills through the project's established skill discovery conventions.
- Use only skills relevant to the current task.
- Follow the skill instructions without overriding the requirements in `PRD.md`, `DESIGN.md`, or global Copilot instructions.
- Do not assume that a skill changes the permissions or responsibilities of an agent.

---

# 17. DESIGN SYSTEM GOVERNANCE AND MAINTENANCE

The design system must evolve without compromising consistency or introducing undocumented variations.

## 17.1 Design Foundation Changes

Changes to foundational design elements require review and approval.

These include:

- Color tokens.
- Typography foundations.
- Spacing scales.
- Elevation and effects.
- Stroke widths and border radius.
- Iconography conventions.
- Responsive breakpoints.
- Accessibility standards.

## 17.2 Component-Level Changes

Component-level changes should:

- Follow the established global design foundations.
- Preserve consistency with related components.
- Avoid unnecessary variants or exceptions.
- Maintain alignment between Figma specifications and coded implementations.
- Be documented where they affect component usage or behaviour.

## 17.3 Documentation Maintenance

When design standards change:

- Update this document when global design conventions are affected.
- Update `PRD.md` when product requirements or release scope change.
- Update component documentation when component specifications or usage change.
- Update relevant agent instructions when AI workflows or responsibilities change.
- Keep Figma and code aligned with approved decisions.

Do not duplicate detailed component specifications in this document. Component-specific API, usage, and behaviour documentation belongs in the design system documentation portal.

---

# 18. FINAL DESIGN PRINCIPLE

The ETO Design System must maintain a consistent relationship between design intent, reusable foundations, and coded implementation.

Every design and implementation decision should prioritize:

- Consistency with established foundations.
- Reuse of existing tokens and components.
- Accessibility and usability.
- Clear and predictable interaction behaviour.
- Responsive adaptability.
- Maintainability and scalability.

When a requirement cannot be satisfied using the existing design system, identify the gap, explain the impact, and recommend an appropriate change rather than introducing an undocumented exception.
