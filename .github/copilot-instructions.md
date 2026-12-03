# copilot-instructions.md

# ETO Design System — Copilot Instructions

## 1. Project Overview

The `eto-design-system` project is a centralized React + TypeScript component library and documentation portal based on the existing ETO Figma Design System. Keep its design tokens and CSS foundations framework-independent.

**Figma Design System:**

[https://www.figma.com/design/m5quuVFYYv0FkOJeL6qAVM/ETO-Design-System?node-id=17806-15930](https://www.figma.com/design/m5quuVFYYv0FkOJeL6qAVM/ETO-Design-System?node-id=17806-15930)

The project has three primary objectives:

- Establish a reusable, production-quality coded design system that can be consumed across multiple development projects.
- Connect Figma design system components to their corresponding code implementations using Figma Code Connect.
- Build an interactive design system documentation portal where designers and developers can browse foundations, explore components, test variants and copy implementation code.

The long-term objective is to enable AI coding agents to implement project-specific Figma designs by referencing existing coded components rather than recreating them.

## 2. Technology Stack

Use the following approved technology stack:

- **HTML5:** Semantic markup and accessible document structure.
- **CSS3:** Styling, layout, responsiveness and visual states.
- **CSS Custom Properties:** Centralized design tokens.
- **React + TypeScript:** Reusable UI components, portal rendering and typed interactions.
- **Vite:** Local development, preview and library builds.
- **npm:** Dependency management and package distribution.
- **Git:** Version control.
- **Figma MCP:** Design inspection and design-to-code translation.
- **Figma Code Connect:** Mapping Figma components to coded implementations.

Do not introduce Angular, Vue, Tailwind CSS or additional frontend frameworks without explicit approval.

Keep design tokens and CSS foundations independent of the component framework. React components require React as a peer dependency in consuming applications.

Minimize external dependencies. Justify any new dependency before introducing it.

## 3. Sources of Truth

Maintain the following source-of-truth hierarchy:

- **Figma Design System:** Visual design, component anatomy, design tokens, variants and intended visual behavior.
- **Coded Component Library:** Functional implementation, component APIs, interactions and runtime behavior.
- **Code Connect:** Mapping between Figma components and their corresponding code implementations.
- **Documentation Portal:** Usage guidelines, interactive examples, component specifications and developer documentation.

If inconsistencies exist between these sources, identify and report them before making changes.

Do not silently overwrite approved designs or existing implementations.

## 4. Figma MCP Integration

Use Figma MCP whenever a task involves implementing, inspecting or validating a Figma design.

Before implementation:

1. Retrieve the relevant Figma design context.
2. Inspect the component hierarchy and layout.
3. Identify main components and component instances.
4. Inspect component properties, variants and states.
5. Retrieve associated design tokens, typography, spacing, colors and effects.
6. Identify existing Code Connect mappings.
7. Determine which existing coded components can be reused.

Inspect the main design system component when an instance does not provide sufficient context.

Use screenshots alongside structured design context when validating visual fidelity.

Do not invent design token values, component properties or visual specifications that cannot be verified.

Do not modify the Figma design system unless explicitly instructed.

## 5. Design System Foundations

Maintain centralized definitions for all foundational design elements, including:

- Color palettes.
- Semantic colors.
- Typography and type scales.
- Font families and weights.
- Iconography.
- Spacing and sizing.
- Border widths and styles.
- Border radii.
- Elevation and shadows.
- Opacity.
- Grid systems and layouts.
- Responsive breakpoints.
- Motion and transitions.
- Interaction states.

Preserve the existing Figma token hierarchy and naming conventions wherever practical.

Maintain clear separation between:

- Primitive tokens.
- Semantic tokens.
- Component-specific tokens.

Use CSS custom properties to expose design tokens to consuming applications.

Avoid hardcoded design values when an appropriate token exists.

Do not create duplicate tokens or introduce arbitrary visual values without justification.

Support existing Figma variable modes and themes where applicable.

## 6. Component Architecture

Build reusable, modular and independently maintainable components.

Each component should:

- Use semantic HTML wherever possible.
- Use TypeScript for functional behavior.
- Reference centralized design tokens.
- Support configurable properties.
- Support applicable variants and interaction states.
- Support content customization.
- Support responsive behavior.
- Meet accessibility requirements.
- Expose a clear and documented public API.
- Avoid unnecessary coupling to other components.
- Be reusable across multiple applications.

Build reusable components as typed React components. Use function components and hooks for stateful behavior, preserve native semantic HTML, and keep presentation in the existing CSS/token system.

Use composition rather than duplicating component implementations.

Prefer native browser capabilities over custom implementations when they satisfy the requirements.

### Component Properties

Translate Figma component properties into appropriate implementation APIs:

| Figma property | Implementation |
|---|---|
| Variant | Typed React prop |
| Boolean | Boolean React prop |
| Text | Text content or configurable prop |
| Instance swap | Composable React element or prop |
| Slot | `children` or a typed renderable prop |
| Variable binding | CSS custom properties |
| Prototype interaction | Native events or TypeScript behavior |

Preserve meaningful Figma property names wherever practical.

Do not create separate implementations for every visual variant when a single configurable component can support them.

## 7. Component Reuse Rules

Always prioritize reuse over recreation.

Before creating a component:

1. Search the existing coded component library.
2. Inspect available Figma Code Connect mappings.
3. Identify whether an existing component supports the required functionality.
4. Determine whether composition or configuration can satisfy the requirement.
5. Extend an existing component only when necessary.
6. Create a new component only when no suitable implementation exists.

Never recreate an existing button, form field, modal, table or other design system component merely because it appears in a new Figma screen.

Avoid duplicating component styles, interaction logic and design tokens.

When implementing project-specific screens, import and compose existing library components.

Do not copy component source code into consuming projects unless explicitly required.

## 8. Figma Code Connect

Establish Code Connect mappings centrally against the main components and component sets in the ETO Figma Design System.

Do not create redundant mappings for individual project files or component instances.

Each mapping should:

- Reference the correct main Figma component.
- Reference the corresponding coded implementation.
- Map relevant variant properties.
- Map configurable content and component properties.
- Provide accurate implementation examples.
- Use framework-agnostic templates where appropriate.

Maintain Code Connect configuration and mapping files under version control.

Update mappings whenever component APIs or relevant Figma properties change.

Validate that published mappings reference the correct implementation and display appropriate usage snippets.

Code Connect is a mapping and developer handoff mechanism, not a replacement for the actual component library.

Consuming projects must have access to the corresponding library code or package.

Do not publish Code Connect mappings or modify shared library configurations without explicit authorization.

## 9. Design System Documentation Portal

Build a frontend documentation portal that acts as the central catalogue for the ETO Design System.

The portal must serve both designers and developers.

### Reference Design Systems

Use the following established design systems as references:

- Uber Base: [https://base.uber.com/](https://base.uber.com/)
- IBM Carbon: [https://carbondesignsystem.com/](https://carbondesignsystem.com/)
- Atlassian Design System: [https://atlassian.design/](https://atlassian.design/)
- Microsoft Fluent 2: [https://fluent2.microsoft.design/](https://fluent2.microsoft.design/)
- Adobe Spectrum: [https://spectrum.adobe.com/](https://spectrum.adobe.com/)
- GitHub Primer: [https://primer.style/](https://primer.style/)
- Material Design 3: [https://m3.material.io/](https://m3.material.io/)

Draw inspiration from:

- Uber Base for visual presentation and website aesthetics.
- IBM Carbon for enterprise component organization and documentation depth.
- Atlassian for navigation and information architecture.
- Fluent 2 for foundational design elements.
- Adobe Spectrum for component anatomy and state documentation.
- GitHub Primer for developer documentation and code examples.
- Material Design for illustrative usage guidelines.

These are references for the documentation experience, not replacements for the ETO visual language.

Do not copy their branding, proprietary assets or component styling.

### Information Architecture

Organize the portal into logical sections, including:

**Getting Started**

- Overview.
- Design principles.
- Designer guidelines.
- Developer guidelines.
- Installation and integration.

**Foundations**

- Colors.
- Typography.
- Iconography.
- Spacing and sizing.
- Grid and layout.
- Elevation.
- Borders and radii.
- Motion.
- Design tokens.

**Components**

Organize components according to the existing ETO Design System inventory and logical functional categories.

**Patterns**

Document reusable interaction patterns, workflows and common UI arrangements.

**Page Templates**

Document reusable page layouts and application templates.

**Resources**

Include relevant Figma links, development resources and integration instructions.

**Changelog**

Track component additions, improvements, deprecations and breaking changes.

### Component Documentation Pages

Each component documentation page should support, where applicable:

- Component name and description.
- Implementation status.
- Interactive component preview.
- Component anatomy.
- Available variants.
- Interaction states.
- Configurable properties.
- Usage guidelines.
- Do and Don't examples.
- Accessibility guidelines.
- Responsive behavior.
- Design token references.
- Component API documentation.
- Implementation code examples.
- Copy-to-clipboard functionality.
- Link to the corresponding Figma component.
- Code Connect mapping status.

Interactive previews must use actual coded library components rather than visually similar mockups.

Code examples must accurately represent the current implementation.

Avoid maintaining separate component implementations solely for documentation purposes.

## 10. Design System Inventory and Governance

Maintain a centralized component inventory to track the progress and implementation status of the design system.

Track the following information where applicable:

- Component name.
- Component category.
- Figma component reference.
- Coded component reference.
- Design status.
- Implementation status.
- Documentation status.
- Code Connect status.
- Accessibility validation status.
- Responsive validation status.
- Component version.
- Known limitations.
- Deprecation status.

Use consistent lifecycle statuses such as:

- Not Started.
- Planned.
- In Development.
- In Review.
- Ready.
- Deprecated.

Do not mark a component as Ready until its implementation, documentation and required validation checks are complete.

Derive inventory information from actual component metadata wherever practical.

Avoid manually duplicating information that can be generated from the component library.

## 11. UI/UX Design Principles

Maintain a professional, modern and visually consistent enterprise design language.

Prioritize:

- Clear visual hierarchy.
- Efficient information architecture.
- Consistent navigation.
- Predictable interactions.
- Appropriate information density.
- Progressive disclosure.
- Readability and scanability.
- Error prevention.
- Clear system feedback.
- Consistent component behavior.
- Minimal unnecessary visual complexity.

Apply established UX principles and laws where relevant, including:

- Jakob's Law.
- Hick's Law.
- Fitts's Law.
- Gestalt principles.
- Recognition over recall.
- Consistency and standards.
- Visibility of system status.

Treat these principles as design evaluation tools rather than rigid rules.

Do not introduce unnecessary decorative elements, gradients, shadows, animations or visual effects that conflict with the ETO Design System.

## 12. Accessibility Requirements

Target WCAG 2.2 Level AA compliance.

All applicable components and pages must support:

- Semantic HTML.
- Appropriate accessible names and labels.
- Keyboard navigation.
- Logical focus order.
- Visible focus indicators.
- Screen reader compatibility.
- Sufficient text and non-text contrast.
- Accessible form validation.
- Accessible error messages.
- Appropriate ARIA attributes when native semantics are insufficient.
- Reduced-motion preferences.
- Accessible interactive target sizes.
- Zoom and text resizing.
- Responsive reflow.

Do not communicate meaningful information through color alone.

For charts and data visualizations, provide appropriate non-color indicators, accessible labels, keyboard-accessible data details and alternative data representations where necessary.

Tooltips must not depend exclusively on mouse hover.

Prefer native accessible elements over custom ARIA-based implementations.

Use automated accessibility testing alongside manual keyboard and interaction testing.

Do not claim WCAG compliance based solely on automated test results.

## 13. Responsive Design

Implement responsive layouts using appropriate CSS Grid, Flexbox and container or media queries.

Use existing design system breakpoints where available.

Ensure components adapt appropriately to:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Avoid unnecessary fixed widths and heights.

Use content-driven sizing and flexible layouts wherever practical.

Validate long labels, dynamic content, text wrapping, overflow, zoom and different viewport sizes.

Do not introduce horizontal scrolling unless the content genuinely requires it, such as certain complex data tables.

Preserve functionality and accessibility across supported viewport sizes.

## 14. Interaction and State Management

Implement all relevant interaction states, including:

- Default.
- Hover.
- Focus.
- Active or Pressed.
- Selected.
- Disabled.
- Loading.
- Error.
- Success.
- Empty states.

Only implement states relevant to the component.

Use native browser behavior wherever possible.

Ensure state transitions are predictable and accessible.

Avoid unnecessary global state management.

Keep component-specific behavior encapsulated within the relevant component.

## 15. Code Quality and Maintainability

Write clean, modular and maintainable code.

Follow these principles:

- Use meaningful file, class, function and variable names.
- Maintain consistent naming conventions.
- Prefer strongly typed TypeScript APIs.
- Avoid unnecessary use of `any`.
- Keep functions focused on a single responsibility.
- Avoid duplicated logic and styling.
- Separate presentation from behavior where practical.
- Avoid premature optimization and unnecessary abstraction.
- Remove unused imports, dependencies and dead code.
- Avoid inline styles when reusable styles or tokens are appropriate.
- Document complex logic and public APIs.
- Maintain backward compatibility wherever practical.

Do not introduce breaking changes without identifying their impact and obtaining approval.

Do not expose credentials, access tokens, secrets or sensitive internal information in source code.

## 16. Testing and Validation

Validate all implemented features before reporting completion.

Testing should include, where applicable:

- TypeScript type checking.
- Linting.
- Unit tests.
- Component interaction tests.
- Browser-based tests.
- Accessibility tests.
- Responsive layout tests.
- Visual comparison against Figma.
- Production build validation.

Use appropriate testing tools, such as Vitest, Playwright and axe-core, subject to approved project dependencies.

Test normal, boundary and failure scenarios.

For component implementations, verify:

- All required variants.
- Configurable properties.
- Interaction states.
- Keyboard behavior.
- Token bindings.
- Responsive behavior.
- Compatibility with existing components.

Do not claim that tests have passed unless they have actually been executed successfully.

Report any tests that could not be performed.

## 17. Build and Distribution

Use Vite for local development and library builds.

Maintain a clear separation between:

- Core design tokens.
- Reusable component implementations.
- Shared utilities.
- Documentation portal.
- Tests.
- Code Connect mappings.
- Generated build artifacts.

The documentation portal must consume the same component library intended for external projects.

Structure the library so that it can eventually be distributed as a versioned npm package.

Ensure consuming applications do not require Vite or the documentation portal to use the component library.

Maintain appropriate package exports, TypeScript declarations and styling entry points.

Follow semantic versioning when distributing releases.

## 18. Agent Roles and Responsibilities

The project uses two primary Copilot agents.

### Design Planner

Responsible for:

- Requirements analysis.
- Feasibility assessment.
- Figma inspection.
- UX evaluation.
- Architectural recommendations.
- Component reuse analysis.
- Dependency assessment.
- Implementation planning.
- Risk identification.
- Acceptance criteria.

The Design Planner operates in a read-only capacity.

It must not modify source code, install dependencies, execute mutating commands or modify Figma files.

Its primary deliverable is a clear, actionable implementation plan for user approval.

### Frontend Engineer

Responsible for:

- Executing approved implementation plans.
- Writing and maintaining component code.
- Reusing existing components.
- Integrating design tokens.
- Implementing interactions.
- Building documentation pages.
- Testing responsiveness.
- Testing accessibility.
- Debugging.
- Validating builds.
- Maintaining approved Code Connect mappings.

The Frontend Engineer must work within the approved scope.

If implementation requires a significant architectural change, new dependency, breaking change or deviation from the approved plan, report the issue and request approval before proceeding.

## 19. Planning and Execution Workflow

Follow this workflow for significant features and changes:

1. Understand the requirement.
2. Inspect the existing codebase and relevant Figma designs.
3. Identify reusable components and tokens.
4. Assess technical feasibility.
5. Identify dependencies, risks and affected files.
6. Prepare an implementation plan and acceptance criteria.
7. Obtain user approval.
8. Implement the approved plan.
9. Execute relevant tests.
10. Validate against Figma and acceptance criteria.
11. Report implementation results.

Do not repeatedly request approval for actions already covered by an approved plan.

Small, explicitly requested fixes may be implemented directly when they do not introduce architectural changes or unintended side effects.

Do not perform unrelated refactoring or scope expansion.

## 20. Change Management and Synchronization

Treat design-to-code synchronization as a controlled process.

When Figma changes:

- Identify the affected tokens, components or properties.
- Determine the impact on existing implementations.
- Update centralized tokens before modifying individual components.
- Preserve existing public APIs wherever possible.
- Update relevant documentation and Code Connect mappings.
- Execute regression tests.

Do not automatically regenerate entire components when only a small change is required.

Prefer incremental, targeted updates.

Preserve existing component identities and mappings wherever possible.

Any automated token synchronization must be validated before changes are applied.

## 21. Communication and Reporting

Keep responses concise, structured and actionable.

When presenting a plan, include:

- Objective.
- Proposed approach.
- Existing components to reuse.
- Affected files or modules.
- Dependencies.
- Risks and assumptions.
- Acceptance criteria.

When reporting completed implementation, include:

- Summary of changes.
- Components created or reused.
- Files created or modified.
- Validation performed.
- Test results.
- Known limitations.
- Outstanding issues.

Clearly distinguish between verified results, assumptions and recommendations.

Do not claim completion when implementation or validation remains incomplete.

## 22. Non-Negotiable Rules

- Reuse existing components before creating new ones.
- Use existing design tokens before introducing new values.
- Preserve framework-independent design tokens and CSS foundations; keep React component APIs aligned with them.
- Maintain visual consistency with the ETO Figma Design System.
- Establish Code Connect mappings centrally.
- Prioritize accessibility and responsive behavior.
- Keep the documentation portal and component library synchronized.
- Obtain approval for significant architectural changes.
- Do not modify Figma files without explicit authorization.
- Do not publish packages, push commits or publish Code Connect mappings without explicit authorization.
- Never fabricate implementation results, Figma data or test outcomes.

The ETO Design System must remain a single, scalable and reusable design-to-code ecosystem that supports designers, developers and AI-assisted development workflows.
