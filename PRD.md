
# PRD.md

## Document History

| Date | Updated By | Description |
|---|---|---|
| 20 December 2026 | Zubin Charles | Initial creation.|

# ETO Design System — Product Requirements Document

**Version:** 0.1.0  
**Status:** Draft — Approved Baseline  
**Last Updated:** December 2026

# 1. PRODUCT OVERVIEW

## Product Vision

Build a centralized, reusable and production-quality design system that connects the ETO Figma Design System with a coded React component library, Figma Code Connect mappings and an interactive documentation portal.

The ETO Design System provides designers and developers with a consistent foundation for designing, implementing, documenting and maintaining user interfaces across multiple projects.

The long-term vision is to enable AI coding agents to understand Figma designs, identify existing design system components and implement interfaces by reusing established components, tokens and patterns rather than recreating them.

## Product Description

The ETO Design System consists of four connected parts:

- **Design Foundations:** Centralized design tokens and visual standards maintained in Figma and implemented as framework-independent CSS custom properties.
- **Coded Component Library:** A reusable React + TypeScript component library that translates Figma components into production-ready implementations.
- **Figma Code Connect:** Mappings between Figma components and their corresponding coded implementations.
- **Documentation Portal:** An interactive portal for designers and developers to explore foundations, components, variants, usage guidelines and implementation examples.

## Product Direction

The product evolves through three stages:

| Stage | Focus | Intended Outcome |
|---|---|---|
| Stage A | Design Foundations | Establish and maintain a consistent Figma design system with standardized foundations and components. |
| Stage B | Developer-Ready Design System | Build the coded component library, establish Code Connect mappings and provide an interactive documentation portal. |
| Stage C | AI-Ready Design System | Enable AI coding agents to interpret designs, discover reusable components and implement interfaces using the established design system. |

These stages describe the overall product direction. They do not imply that every capability must be delivered in the initial release.

# 2. PROBLEM STATEMENT

Design foundations and components are maintained in Figma, while their coded implementations are developed separately.

Without a centralized and standardized implementation, several problems arise:

- Designers and developers may interpret the same component differently.
- Similar components may be recreated across different projects.
- Visual inconsistencies emerge between Figma designs and implemented interfaces.
- Developers spend additional time translating design specifications into code.
- Design tokens and component styles become difficult to maintain consistently.
- AI coding agents may recreate existing components instead of reusing established implementations.
- Component usage, implementation details and design specifications become fragmented across tools and documentation.

The ETO Design System addresses these problems by connecting design foundations, coded components, Code Connect mappings and documentation into a shared ecosystem.

# 3. PRODUCT OBJECTIVES

The product must:

- Establish a centralized and reusable design system based on the existing ETO Figma Design System.
- Translate approved design foundations into maintainable, framework-independent code.
- Provide reusable React components with consistent APIs and predictable behavior.
- Reduce duplicated component development across projects.
- Maintain visual consistency between Figma and coded implementations.
- Establish Figma Code Connect mappings for relevant design system components.
- Provide an interactive documentation portal for designers and developers.
- Support versioned npm distribution of the coded component library.
- Enable AI coding agents to discover and reuse existing components, tokens and documented implementation patterns.
- Establish clear ownership, governance and synchronization across design, code and documentation.

# 4. USERS AND USE CASES

## Primary Users

### Designers

Designers use the system to:

- Browse approved design foundations and tokens.
- Understand component anatomy, variants and interaction states.
- Reference component specifications and usage guidelines.
- Access the corresponding Figma components.
- Maintain consistency when designing new interfaces.

### Developers

Developers use the system to:

- Install and consume the shared component library.
- Discover reusable components and their APIs.
- Understand component properties, variants and states.
- Access implementation examples and usage guidelines.
- Reuse design tokens and CSS foundations.
- Reference Figma components through Code Connect.

### AI Coding Agents

AI coding agents use the system to:

- Inspect Figma designs and identify relevant components.
- Discover existing coded components and their APIs.
- Reuse established design tokens and component implementations.
- Understand component usage and implementation constraints.
- Implement project-specific interfaces consistently.

AI-assisted implementation is a long-term product objective and does not define the minimum requirements for the initial release.

# 5. PRODUCT SCOPE

## Initial Release — v1.0

The initial release prioritizes a stable and usable foundation rather than attempting to implement the entire long-term product vision.

### In Scope

- Standardized design foundations.
- Centralized design tokens.
- Core React + TypeScript components.
- Reusable component APIs and documented variants.
- Basic composed UI patterns where required.
- Figma Code Connect mappings for implemented components.
- Interactive documentation portal.
- Component usage guidelines and implementation examples.
- Responsive behavior for supported components and documentation pages.
- Accessibility requirements.
- Library build and npm package readiness.
- Installation and consumption documentation.

### Out of Scope for the Initial Release

- A comprehensive library of complex application-level workflows.
- Fully implemented page templates for every application use case.
- Advanced form orchestration and business logic.
- Application-specific API integrations.
- Complex conditional workflows and data dependencies.
- AI-driven autonomous design-to-code implementation as a release requirement.
- Mandatory visual regression infrastructure.
- Dark theme implementation as a v1.0 requirement.

These capabilities may be considered in subsequent releases based on product requirements and implementation priorities.

## Component and Pattern Priorities

Prioritize the design system in the following order:

1. Design foundations and tokens.
2. Essential standalone components.
3. Basic composed UI patterns.
4. Documentation and Code Connect coverage.
5. More advanced patterns and page templates as the system matures.

A component must not be treated as release-ready solely because its visual implementation exists. Its API, behavior, documentation and required validation must also be considered.

# 6. TECHNOLOGY BASELINE

The approved technology stack is:

| Technology | Purpose |
|---|---|
| React 19 | Component implementation |
| TypeScript 5.7 | Type safety and component APIs |
| Vite 6 | Development environment and builds |
| CSS3 | Component styling and responsive layouts |
| CSS Custom Properties | Design tokens and theming foundations |
| npm | Dependency management and package distribution |
| Git | Version control |
| Figma MCP | Design inspection and design-to-code workflows |
| Figma Code Connect | Figma-to-code component mappings |

## Technical Requirements

- Maintain a React + TypeScript component architecture.
- Support React peer dependencies `^18.3.1 || ^19.0.0`.
- Keep design tokens and CSS foundations framework-independent.
- Use plain CSS and CSS custom properties for component styling.
- Use the `--eto-` prefix for design system CSS custom properties.
- Do not introduce Tailwind CSS.
- Avoid unnecessary dependencies and additional frontend frameworks.
- Preserve the existing project architecture and conventions.
- Maintain a separate library build suitable for external consumption.
- Provide TypeScript declarations and appropriate package exports.

# 7. DESIGN FOUNDATIONS

The design system must maintain centralized and reusable definitions for the following foundations:

- Color.
- Typography.
- Spacing and sizing.
- Elevation and visual effects.
- Iconography.
- Stroke width.
- Stroke radius.
- Responsive layout foundations.

## Design Token Architecture

Use a three-level token architecture:

1. **Primitive Tokens:** Raw foundational values.
2. **Semantic Tokens:** Contextual design decisions and intended usage.
3. **Component Tokens:** Component-specific values where required.

Token definitions must remain consistent between Figma and the coded implementation.

## Typography

- Use Helvetica Neue as the primary typeface.
- Maintain consistency with the approved Figma typography foundation.
- Preserve the existing typography scale and text styles.
- Avoid introducing additional global typography rules without an identified requirement.

## Iconography

- Use the existing ETO icon assets and icon registry.
- Preserve the supported icon styles and size definitions.
- Maintain consistency between Figma icon components and coded icon implementations.
- Preserve intentional multicolor treatments and SVG-specific definitions.

## Design Foundation Requirements

- Reuse existing design tokens wherever available.
- Do not introduce arbitrary values when an appropriate token exists.
- Follow the global design standards defined in `DESIGN.md`.
- Changes to foundational tokens require review and approval.

# 8. COMPONENT REQUIREMENTS

## Component Architecture

Components must be:

- Reusable across multiple projects.
- Consistent with the Figma design system.
- Typed using TypeScript.
- Configurable through clearly defined public APIs.
- Composable where appropriate.
- Responsive.
- Accessible.
- Documented.
- Maintainable and backward-compatible wherever practical.

Prefer extending or composing existing components over creating duplicate implementations.

## Component Implementation

Each component must support the relevant:

- Variants.
- Sizes.
- Configurable properties.
- Interaction states.
- Content variations.
- Responsive behavior.
- Accessibility requirements.

Only implement properties and states relevant to the component's intended use.

## Component Lifecycle

Use consistent implementation statuses:

- **Proposed:** Identified for implementation but not yet approved.
- **Approved:** Scope and intended behavior are approved.
- **Implemented:** Code implementation exists.
- **Verified:** Required validation and documentation checks are complete.

Do not treat implementation as equivalent to verification or release readiness.

## Current Component Baseline

The initial coded component library includes:

- Button.
- TextField.

The Button component has an established Figma Code Connect mapping.

Iconography is being implemented as part of the design system foundations and component architecture.

This inventory describes the current baseline and does not limit future component additions.

# 9. FORM REQUIREMENTS

Forms are an important composed pattern within the design system.

The initial form implementation must establish a reusable UI foundation using existing components such as TextField, Button and other relevant form controls.

## Initial Form Scope

The design system may provide:

- Form layout and structure.
- Reusable form fields.
- Labels and helper text.
- Required and optional indicators.
- Basic validation presentation.
- Error and success states.
- Field-level interaction states.
- Responsive form layouts.
- Basic interaction behavior.

## Consuming Application Responsibilities

The consuming application remains responsible for:

- Form state management.
- Business logic.
- Complex validation rules.
- Conditional field dependencies.
- Dynamic workflows.
- Form submission.
- API integrations.
- Application-specific data handling.

The design system must provide reusable UI components and basic behavior without becoming an application-level form orchestration framework.

# 10. RESPONSIVE REQUIREMENTS

The design system must support responsive web applications, with desktop and tablet experiences prioritized initially.

Components and documentation pages must adapt to supported viewport sizes without compromising usability or accessibility.

## Responsive Breakpoints

Use the following approved breakpoint definitions:

| Viewport | Width |
|---|---|
| Mobile | 0–767px |
| Tablet | 768–1280px |
| Desktop | 1281px onwards |

## Responsive Behavior

- Use responsive layouts rather than relying on fixed dimensions.
- Preserve component usability across supported viewport sizes.
- Follow Figma responsive references wherever available.
- Do not assume mobile layouts are proportionally scaled desktop layouts.
- Document inferred responsive behavior when design references are incomplete.
- Introduce mobile-specific component behavior progressively where required.

# 11. FIGMA INTEGRATION AND CODE CONNECT

Figma remains the source of approved visual design intent.

The coded component library provides the functional implementation.

Figma Code Connect establishes the relationship between Figma components and their corresponding coded implementations.

## Code Connect Requirements

- Establish mappings against the main Figma components and component sets.
- Reference the correct coded component implementation.
- Map relevant Figma properties to the component API.
- Provide accurate and reusable implementation examples.
- Maintain mappings under version control.
- Update mappings when relevant component APIs or Figma properties change.
- Avoid redundant mappings for individual project files or component instances.

## Mapping Priorities

Establish mappings progressively:

1. Core standalone components.
2. Additional reusable components.
3. Approved composed patterns where meaningful.
4. More advanced patterns as the library matures.

Composed patterns may include forms, data tables and navigation layouts.

Do not create mappings for patterns that do not yet have an established reusable implementation.

Publishing or modifying shared mappings requires appropriate authorization.

# 12. DOCUMENTATION PORTAL

The documentation portal acts as the central reference for the ETO Design System.

It must serve both designers and developers.

## Documentation Objectives

- Provide a clear overview of the design system.
- Organize foundations and components logically.
- Allow users to explore component variants and states.
- Provide interactive component previews.
- Explain component APIs and configuration.
- Provide usage guidelines and implementation examples.
- Reference the corresponding Figma components.
- Show relevant implementation and Code Connect status.
- Keep documentation synchronized with the coded library.

## Information Architecture

The portal should progressively support the following sections:

| Section | Purpose |
|---|---|
| Getting Started | Overview, principles, designer and developer guidance, installation |
| Foundations | Colors, typography, iconography, spacing, sizing, layout, elevation, strokes and tokens |
| Components | Reusable component catalogue and specifications |
| Patterns | Reusable interaction patterns and common UI arrangements |
| Page Templates | Reusable application page layouts |
| Resources | Figma references, development resources and integration guidance |
| Changelog | Component updates, improvements, deprecations and breaking changes |

The initial release must prioritize foundations, implemented components and essential developer documentation. Patterns and page templates may expand progressively.

## Component Documentation

Component documentation should include, where applicable:

- Component description.
- Implementation status.
- Interactive preview.
- Component anatomy.
- Available variants and sizes.
- Interaction states.
- Configurable properties.
- Usage guidelines.
- Do and Don't examples.
- Accessibility guidance.
- Responsive behavior.
- Design token references.
- Component API.
- Implementation examples.
- Figma component link.
- Code Connect mapping status.

Interactive previews must use actual coded library components rather than visually similar mock implementations.

Code examples must reflect the current public component API.

# 13. ACCESSIBILITY AND QUALITY

The design system targets WCAG 2.2 Level AA.

Accessibility must be considered during design, component implementation and validation.

## Accessibility Requirements

Components must support relevant requirements, including:

- Semantic HTML.
- Accessible names and labels.
- Keyboard navigation.
- Visible focus indicators.
- Logical focus order.
- Screen reader compatibility.
- Sufficient color contrast.
- Accessible error and validation messages.
- Appropriate ARIA attributes.
- Reduced-motion preferences.
- Usable target sizes.
- Text resizing and zoom.
- Responsive reflow.

Do not rely on color alone to communicate information.

Prefer native HTML semantics and browser behavior wherever appropriate.

Automated accessibility checks must be supplemented with manual review where required.

## Quality Requirements

Validate relevant implementations through:

- TypeScript checks.
- Linting and automated tests where configured.
- Component interaction testing.
- Responsive behavior checks.
- Accessibility checks.
- Visual comparison against Figma.
- Production build validation.

Visual regression testing may be introduced as a future quality enhancement. It is not a mandatory v1.0 requirement.

Report validation results accurately. Do not mark a component or release as verified when required checks remain incomplete.

# 14. SOURCE OF TRUTH AND GOVERNANCE

The ETO Design System uses multiple authoritative sources, each with a distinct responsibility.

| Source | Responsibility |
|---|---|
| `PRD.md` | Product vision, requirements, scope, roadmap and approved product decisions |
| `DESIGN.md` | Global design foundations, visual standards, token usage and design-to-code conventions |
| Figma | Approved visual design, component anatomy, properties and intended behavior |
| Codebase | Actual implementation, component APIs, runtime behavior and technical constraints |
| `.github/copilot-instructions.md` | Global AI operating rules, workflows and project-wide agent guidance |
| Agent files | Responsibilities, permissions and task-specific workflows |
| Documentation Portal | Component usage, examples, specifications and developer guidance |

## Conflict Resolution

When sources disagree:

1. Identify the conflicting information.
2. Determine which source owns the decision.
3. Assess the impact on design, implementation and product scope.
4. Present the discrepancy and a recommended resolution.
5. Obtain approval where the decision materially affects the product or architecture.
6. Update the relevant source documents after the decision is approved.

Do not silently override approved design decisions or existing implementation constraints.

Figma is authoritative for approved visual intent, while the codebase is authoritative for existing technical implementation. Neither automatically overrides the other in every context.

## Change Governance

Significant changes require review and approval.

These include:

- Design token changes.
- Public component API changes.
- Component architecture changes.
- Breaking changes.
- Accessibility standard changes.
- Technology stack changes.
- Release scope changes.
- Major documentation structure changes.

Routine implementation decisions that follow approved standards may be made without additional approval.

# 15. DOCUMENTATION MAINTENANCE

Maintain documentation as part of the design system lifecycle.

Each document has a distinct responsibility:

- **PRD.md:** Product requirements, scope, roadmap and approved product decisions.
- **DESIGN.md:** Global visual standards and design foundations.
- **.github/copilot-instructions.md:** Shared AI operating procedures and project-wide rules.
- **Agent files:** Agent-specific responsibilities and workflows.
- **Documentation Portal:** Component APIs, usage guidelines, examples and implementation details.

AI agents may recommend documentation updates when implementation or approved decisions change.

Significant requirement or design-system changes must be reviewed before documentation is updated.

Avoid duplicating detailed implementation instructions across multiple documents. Reference the authoritative document instead.

# 16. MILESTONES

The product evolves through the following milestones.

## Milestone 1 — Design Foundations

- Establish standardized design foundations in Figma.
- Maintain centralized design tokens.
- Define typography, color, spacing, iconography, elevation and stroke foundations.
- Establish consistent component design conventions.

## Milestone 2 — Core Component Library

- Implement essential React + TypeScript components.
- Establish reusable component APIs.
- Implement component variants and interaction states.
- Validate responsive behavior and accessibility.
- Prepare the library for external consumption.

## Milestone 3 — Documentation Portal

- Establish the documentation information architecture.
- Document foundations and implemented components.
- Provide interactive component previews.
- Provide component APIs and usage examples.
- Maintain relevant Figma references and Code Connect status.

## Milestone 4 — Figma Code Connect

- Establish mappings for core components.
- Validate mapping accuracy.
- Document mapping conventions.
- Progressively extend mappings to additional components and composed patterns.

## Milestone 5 — Release Readiness

- Validate the library and documentation portal.
- Complete required accessibility and quality checks.
- Verify package exports and TypeScript declarations.
- Provide installation and integration guidance.
- Prepare the initial versioned release.

# 17. v1.0 ACCEPTANCE CRITERIA

The initial release is considered ready when the following requirements are satisfied.

## Design Foundations

- Approved foundational tokens are implemented.
- Design foundations follow the established Figma specifications.
- Token definitions are consistent between design and code.
- Global design standards are documented.

## Component Library

- Essential components have reusable and documented APIs.
- Components implement their approved variants and relevant states.
- Components follow established token and styling conventions.
- Required functional, responsive and accessibility checks are completed.

## Forms and Composed Patterns

- A basic reusable form pattern is available.
- Existing form components are reused.
- Basic interaction and validation presentation are supported.
- Application-specific state management and business logic remain outside the design system.

## Figma Integration

- Core component mappings are established where applicable.
- Mappings reference the correct Figma and coded components.
- Mapping examples accurately represent the public APIs.

## Documentation Portal

- Foundations and implemented components are documented.
- Component previews use actual library implementations.
- Component APIs and usage examples are accurate.
- Relevant Figma references are available.
- Documentation reflects the current implementation.

## Distribution

- The library has a validated production build.
- Package exports and TypeScript declarations are available.
- React peer dependencies are configured correctly.
- Installation and integration instructions are documented.
- The package is ready for versioned npm distribution.

## Quality

- Required type checks and configured tests pass.
- Responsive behavior is validated.
- Required accessibility checks are completed.
- Visual fidelity is reviewed against approved Figma references.
- Known limitations and incomplete validations are documented.

# 18. FUTURE ROADMAP

The following capabilities may be considered after the initial release:

- Expanded component coverage.
- Advanced composed patterns.
- Reusable page templates.
- Dark theme support.
- More extensive responsive and mobile-specific behavior.
- Expanded Code Connect coverage.
- Automated visual regression testing.
- Enhanced component governance and release management.
- Improved AI-assisted design-to-code workflows.
- AI agent skills for specialized design system tasks.
- More advanced component and pattern discovery.

Prioritize future capabilities based on user needs, adoption, technical feasibility and product impact.

# 19. OPEN DECISIONS

The following decisions remain subject to future review and approval:

- Detailed release cadence and versioning policy.
- Package registry, access level and release ownership.
- Long-term design system contribution and governance model.
- Dark theme implementation and rollout strategy.
- Expanded mobile-specific component requirements.
- Future pattern and page template prioritization.
- AI-assisted implementation capabilities and release expectations.

These decisions must not be treated as approved requirements until explicitly reviewed.

# 20. SUCCESS INDICATORS

Measure the effectiveness of the ETO Design System through indicators such as:

- Adoption of the shared component library across projects.
- Percentage of implemented components with verified Figma mappings.
- Reduction in duplicated component implementations.
- Consistency between Figma specifications and coded components.
- Reduction in implementation effort for recurring UI patterns.
- Documentation coverage and accuracy.
- Component reuse by developers and AI coding agents.
- Accessibility and quality validation outcomes.
- Frequency of component defects and maintenance issues.

Establish measurable baselines and targets as adoption data becomes available.
