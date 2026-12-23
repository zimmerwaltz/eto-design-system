
# copilot-instructions.md

# Copilot Instructions

## Document History

| Date | Updated By | Description |
|---|---|---|
| 20 December 2026 | Zubin Charles | Initial creation.|

# ETO Design System — Copilot Instructions

## 1. Project Overview

The `eto-design-system` project is a centralized React + TypeScript component library and documentation portal based on the existing ETO Figma Design System.

The project maintains framework-independent design tokens and CSS foundations, with React used for the coded component library and documentation portal.

**Figma Design System:**

[https://www.figma.com/design/m5quuVFYYv0FkOJeL6qAVM/ETO-Design-System?node-id=17806-15930](https://www.figma.com/design/m5quuVFYYv0FkOJeL6qAVM/ETO-Design-System?node-id=17806-15930)

The project has three primary objectives:

- Establish a reusable, production-quality coded design system that can be consumed across multiple development projects.
- Connect Figma design system components to their corresponding code implementations using Figma Code Connect.
- Build an interactive design system documentation portal where designers and developers can browse foundations, explore components, test variants and copy implementation code.

The long-term objective is to enable AI coding agents to implement project-specific Figma designs by referencing existing coded components rather than recreating them.

## 2. Project Documentation

The following documents define the project's requirements, design standards and AI operating procedures.

| Document | Responsibility |
|---|---|
| `PRD.md` | Product vision, objectives, requirements, release scope, milestones and acceptance criteria. |
| `DESIGN.md` | Global design principles, visual standards, design foundations, token usage and design-to-code conventions. |
| `.github/copilot-instructions.md` | Global AI operating rules, project workflows, approval boundaries and agent coordination. |
| `.github/agents/design-planner.agent.md` | Design Planner responsibilities, permissions and planning workflow. |
| `.github/agents/frontend-engineer.agent.md` | Frontend Engineer responsibilities, implementation workflow and validation requirements. |

### Documentation Rules

- Read the relevant project documentation before making decisions or implementing changes.
- Treat `PRD.md` as the authority for product requirements and release scope.
- Treat `DESIGN.md` as the authority for global design standards.
- Use this file for shared AI operating procedures rather than duplicating detailed product or design requirements.
- Use the individual agent files for role-specific instructions.
- Keep documentation aligned when approved project decisions change.
- Do not silently override or contradict documented requirements.

## 3. Technology Stack

Use the following approved technology stack:

- **HTML5:** Semantic markup and accessible document structure.
- **CSS3:** Styling, layout, responsiveness and visual states.
- **CSS Custom Properties:** Centralized, framework-independent design tokens.
- **React 19:** Reusable UI components and documentation portal rendering.
- **TypeScript 5.7:** Strongly typed component APIs and application logic.
- **Vite 6:** Local development, preview and library builds.
- **npm:** Dependency management and package distribution.
- **Git:** Version control.
- **Figma MCP:** Design inspection and design-to-code translation.
- **Figma Code Connect:** Mapping Figma components to coded implementations.

React must remain a peer dependency of the component library, supporting:

`^18.3.1 || ^19.0.0`

Do not introduce Angular, Vue, Tailwind CSS or additional frontend frameworks without explicit approval.

Keep design tokens and CSS foundations independent of the component framework.

Minimize external dependencies. Justify any new dependency before introducing it.

Follow the existing project configuration and package structure rather than introducing alternative build systems or tooling unnecessarily.

## 4. Product Scope and Release Priorities

Follow the product direction and release priorities defined in `PRD.md`.

The project evolves through three broader stages:

### Stage A — Figma Design Foundations

Establish the foundational design language, including:

- Color.
- Typography.
- Spacing.
- Elevation and effects.
- Stroke and border radius.
- Iconography.
- Responsive foundations.

### Stage B — Developer-Ready Design System

Build the reusable coded library and documentation portal, including:

- Foundational design tokens.
- Essential reusable components.
- Component variants and interaction states.
- Basic composed UI patterns.
- Figma Code Connect mappings.
- Developer documentation.
- Versioned package distribution readiness.

### Stage C — AI-Ready Design System

Evolve the system to support AI-assisted design-to-code workflows, including:

- Reliable component discovery and reuse.
- Structured component metadata.
- Figma-to-code context.
- AI-readable documentation.
- Consistent implementation guidance.

### Release Scope Rules

- Prioritize approved v1.0 requirements over future enhancements.
- Do not assume that every planned component, pattern or portal feature is required for v1.0.
- Distinguish between a v1.0 requirement, a future enhancement and an item outside the approved scope.
- Do not introduce additional scope merely because a feature appears useful.
- Refer to `PRD.md` for the current release milestones and acceptance criteria.

### Component and Pattern Readiness

Distinguish between:

- **Component readiness:** The individual component is implemented, documented and validated.
- **Pattern readiness:** A composition of components is implemented and validated for its intended use case.
- **Release readiness:** The required components, patterns, documentation, packaging and validation criteria for the release are complete.

Do not treat the completion of an individual component as evidence that the entire design system is release-ready.

### Form Scope

The initial form-related scope focuses on reusable form UI components and their basic interaction behaviour.

The consuming application remains responsible for:

- Form-level state management.
- Business logic.
- Complex validation.
- Conditional field dependencies.
- Submission workflows.
- API integration.

Do not introduce a comprehensive form state-management or business logic framework into the design system without an approved requirement.

## 5. Sources of Truth

Use the appropriate source of truth depending on the information being evaluated.

| Source | Responsibility |
|---|---|
| `PRD.md` | Product requirements, release scope and approved product decisions. |
| `DESIGN.md` | Global visual standards, design foundations and token conventions. |
| Figma Design System | Approved visual designs, component specifications, variants and design intent. |
| Coded Component Library | Actual technical implementation, component APIs and runtime behaviour. |
| Figma Code Connect | Mapping between Figma components and coded implementations. |
| Documentation Portal | Published usage guidance, component examples and developer documentation. |
| `.github/copilot-instructions.md` | Global AI operating procedures. |
| Agent files | Role-specific responsibilities and execution workflows. |

### Context-Dependent Authority

- Figma is the source of truth for approved visual design intent.
- The codebase is the source of truth for technical implementation and existing runtime behaviour.
- `DESIGN.md` defines global visual standards.
- `PRD.md` defines product requirements and release priorities.
- Code Connect establishes the relationship between Figma components and coded implementations.
- Component documentation describes the current public API and intended usage.
- This file defines shared AI operating rules.

### Handling Conflicts

If inconsistencies exist between these sources:

1. Identify the specific inconsistency.
2. Determine which source governs the affected decision.
3. Check whether the difference is intentional or represents outdated information.
4. Assess the impact on the design, implementation or release scope.
5. Recommend a resolution.
6. Obtain approval when the resolution involves a significant change.

Do not silently overwrite approved designs, existing implementations, product requirements or design standards.

## 6. Core Operating Principles

All AI agents working on this project must follow these principles:

### Reuse Before Recreation

- Inspect the existing codebase before creating new components, utilities or patterns.
- Reuse existing components and design tokens wherever possible.
- Prefer composition and configuration over duplicated implementations.
- Avoid creating parallel implementations of existing functionality.

### Inspect Before Modifying

- Understand the relevant files and their dependencies before making changes.
- Inspect existing conventions and architecture.
- Understand the impact of proposed changes.
- Avoid modifying unrelated files.

### Follow Approved Standards

- Follow `PRD.md` for product requirements.
- Follow `DESIGN.md` for design foundations and visual standards.
- Follow the existing codebase for implementation conventions.
- Follow the relevant agent file for role-specific responsibilities.

### Minimize Unnecessary Changes

- Make targeted changes that address the requested requirement.
- Avoid unrelated refactoring.
- Avoid unnecessary abstractions and dependencies.
- Preserve existing functionality unless the requirement explicitly calls for a change.

### Maintain Traceability

- Document assumptions and implementation decisions where relevant.
- Identify deviations from approved specifications.
- Report significant risks and dependencies.
- Distinguish verified results from assumptions and recommendations.

## 7. Figma MCP Integration

Use Figma MCP whenever a task involves inspecting, implementing or validating a Figma design.

Before implementation:

1. Retrieve the relevant Figma design context.
2. Inspect the component hierarchy and layout.
3. Identify main components and component instances.
4. Inspect component properties, variants and states.
5. Retrieve associated design variables, typography, spacing, colors and effects.
6. Identify existing Code Connect mappings.
7. Determine which existing coded components can be reused.

Inspect the main design system component when an instance does not provide sufficient context.

Use screenshots alongside structured design context when validating visual fidelity.

### Figma Inspection Rules

- Use the relevant Figma node or frame rather than inspecting unrelated pages.
- Prefer structured design context over visual estimation alone.
- Inspect component variants and properties before creating implementation APIs.
- Verify token values rather than guessing them.
- Check whether a component already has a corresponding coded implementation.
- Identify missing or ambiguous specifications.
- Document low-risk visual inferences when necessary.

Do not invent design token values, component properties or visual specifications that cannot be verified.

Do not modify the Figma design system unless explicitly instructed.

## 8. Design System Foundations

Maintain centralized definitions for all foundational design elements.

These include:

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

### Token Architecture

Maintain a clear separation between:

1. **Primitive tokens:** Foundational raw values.
2. **Semantic tokens:** Purpose-based values representing design intent.
3. **Component tokens:** Values associated with specific component properties or states.

Use CSS custom properties to expose design tokens to consuming applications.

### Token Usage Rules

- Reuse existing tokens wherever an appropriate token is available.
- Maintain consistency between Figma variables and code-level CSS custom properties.
- Avoid duplicate token definitions.
- Do not introduce arbitrary foundational values without justification.
- Do not modify existing foundational tokens without approval.
- Identify missing tokens before introducing new ones.

### Strict Token Adherence

Use existing tokens for the following properties wherever available:

- Spacing and padding.
- Border radius.
- Stroke width.
- Elevation and shadows.
- Other foundational properties represented in the token system.

For colors, use existing color tokens by default.

One-off hardcoded values may be used when a genuine requirement cannot be satisfied by the existing tokens. Any such exception must be disclosed with:

- Exact value.
- Affected element or property.
- Reason for the exception.

Refer to `DESIGN.md` for detailed design foundation rules.

## 9. Component Architecture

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

### Component API Changes

- Maintain clear and predictable public APIs.
- Preserve backward compatibility wherever practical.
- Identify breaking changes before implementation.
- Obtain approval for significant API or architecture changes.
- Update component documentation and Code Connect mappings when APIs change.

## 10. Component Reuse Rules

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

## 11. Figma Code Connect

Establish Code Connect mappings centrally against the main components and component sets in the ETO Figma Design System.

Prioritize mappings progressively:

1. Individual reusable components.
2. Approved reusable composed patterns.
3. Additional mappings where they improve design-to-code discovery and handoff.

Examples of composed patterns may include forms, data tables and navigation layouts, where appropriate to the approved scope.

Do not create redundant mappings for individual project files or component instances.

Each mapping should:

- Reference the correct main Figma component or component set.
- Reference the corresponding coded implementation.
- Map relevant variant properties.
- Map configurable content and component properties.
- Provide accurate implementation examples.
- Use framework-agnostic templates where appropriate.

Maintain Code Connect configuration and mapping files under version control.

Update mappings whenever component APIs or relevant Figma properties change.

Validate that mappings reference the correct implementation and display appropriate usage snippets.

Code Connect is a mapping and developer handoff mechanism, not a replacement for the actual component library.

Consuming projects must have access to the corresponding library code or package.

Do not publish Code Connect mappings or modify shared library configurations without explicit authorization.

## 12. Design System Documentation Portal

Build a frontend documentation portal that acts as the central catalogue for the ETO Design System.

The portal must serve both designers and developers.

Follow the portal scope and priorities defined in `PRD.md`.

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

Organize the portal according to the approved product scope.

The broader information architecture may include:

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

Not every section or feature in the broader information architecture is automatically a v1.0 requirement. Follow `PRD.md` for release priorities.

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

## 13. Design System Inventory and Governance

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

Maintain clear distinctions between component readiness, pattern readiness and overall release readiness.

## 14. UI/UX Design Principles

Maintain a professional, modern and visually consistent enterprise design language.

Follow the principles and standards defined in `DESIGN.md`.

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

### ETO Branding

- Use ETO Design or ETO Design System branding in project implementations.
- Do not carry external company names, logos, domains, support contacts, legal copy or brand colors from referenced designs into new ETO interfaces.
- Replace external branding with ETO Design naming or neutral copy, and use existing ETO design tokens for color.
- Apply this rule to future implementations unless the user explicitly requests another brand.

## 15. Accessibility Requirements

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

## 16. Responsive Design

Follow the responsive design standards defined in `DESIGN.md`.

Use the agreed breakpoint definitions:

| Device | Breakpoint |
|---|---|
| Mobile | 0–767px |
| Tablet | 768–1280px |
| Desktop | 1281px and above |

Implement responsive layouts using appropriate CSS Grid, Flexbox and container or media queries.

Ensure components adapt appropriately across supported viewports.

Avoid unnecessary fixed widths and heights.

Use content-driven sizing and flexible layouts wherever practical.

Validate long labels, dynamic content, text wrapping, overflow, zoom and different viewport sizes.

Do not introduce horizontal scrolling unless the content genuinely requires it, such as certain complex data tables.

Desktop and tablet experiences receive priority in the initial implementation scope, but mobile usability must not be ignored.

When mobile specifications are unavailable, use established responsive patterns and document low-risk inferences.

## 17. Interaction and State Management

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

For form-related components, implement the approved UI and basic interaction scope. Do not introduce consuming-application business logic, complex validation or submission workflows unless explicitly required.

## 18. Code Quality and Maintainability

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

Follow the existing project conventions:

- Plain CSS with CSS custom properties.
- `--eto-` prefix for ETO-specific CSS custom properties.
- Existing `eto-` component class naming conventions.
- Framework-independent design token definitions.
- React and TypeScript for coded components.

Do not introduce Tailwind CSS.

Do not introduce breaking changes without identifying their impact and obtaining approval.

Do not expose credentials, access tokens, secrets or sensitive internal information in source code.

## 19. Testing and Validation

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
- Accessibility requirements.

Do not claim that tests have passed unless they have actually been executed successfully.

Report any tests that could not be performed.

### Visual Regression Testing

Visual regression testing is a potential future enhancement.

Do not treat a dedicated automated visual regression system as a mandatory v1.0 requirement unless the PRD or an approved implementation plan explicitly includes it.

Visual comparison against Figma and manual visual validation remain relevant where applicable.

## 20. Build and Distribution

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

Structure the library so that it can be distributed as a versioned npm package.

Ensure consuming applications do not require Vite or the documentation portal to use the component library.

Maintain appropriate package exports, TypeScript declarations and styling entry points.

Follow semantic versioning when distributing releases.

Do not publish packages or modify release configuration without explicit authorization.

## 21. Agent Roles and Responsibilities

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

### Agent Coordination

- The Design Planner evaluates and recommends.
- The Frontend Engineer implements approved plans.
- Both agents follow this global instruction file.
- Each agent must follow its own role-specific agent instructions.
- Do not duplicate role-specific workflows in this file when they are already defined in the agent files.

## 22. Agent Skills and Specialized Workflows

Specialized Agent Skills may be available for focused tasks such as design copy refinement, content review, accessibility evaluation or other repeatable workflows.

Use the project's established skill discovery conventions to identify available skills.

The expected project convention for locally maintained skills is:

`.github/skills/<skill-name>/SKILL.md`

### Skill Usage Rules

- Discover relevant skills when a task would benefit from specialized instructions.
- Read the skill instructions before using the workflow.
- Use only skills relevant to the current task.
- Follow the skill's documented inputs, outputs and constraints.
- Do not assume that a skill changes an agent's permissions or responsibilities.
- Do not use a skill to bypass project requirements, approval boundaries or security rules.
- Do not hardcode individual skill paths into multiple project documents unnecessarily.

Agent files may include brief instructions to discover and use relevant skills where appropriate.

## 23. Planning and Execution Workflow

Follow this workflow for significant features and changes:

1. Understand the requirement.
2. Review relevant project documentation.
3. Inspect the existing codebase and relevant Figma designs.
4. Identify reusable components and tokens.
5. Assess technical feasibility.
6. Identify dependencies, risks and affected files.
7. Prepare an implementation plan and acceptance criteria.
8. Obtain user approval.
9. Implement the approved plan.
10. Execute relevant tests.
11. Validate against Figma and acceptance criteria.
12. Report implementation results.

Do not repeatedly request approval for actions already covered by an approved plan.

Small, explicitly requested fixes may be implemented directly when they do not introduce architectural changes or unintended side effects.

Do not perform unrelated refactoring or scope expansion.

### Approval Boundaries

Obtain approval before:

- Introducing a new dependency.
- Changing the foundational token architecture.
- Changing public component APIs in a breaking manner.
- Making significant architectural changes.
- Expanding approved release scope.
- Modifying Figma source files.
- Publishing npm packages.
- Pushing commits or creating releases.
- Publishing shared Code Connect mappings.
- Performing other externally visible or irreversible operations.

Routine implementation, local development, testing and build validation may proceed within the approved implementation scope and available tool permissions.

## 24. Change Management and Synchronization

Treat design-to-code synchronization as a controlled process.

When Figma changes:

- Identify the affected tokens, components or properties.
- Determine the impact on existing implementations.
- Check whether the change is approved.
- Update centralized tokens before modifying individual components where appropriate.
- Preserve existing public APIs wherever possible.
- Update relevant documentation and Code Connect mappings.
- Execute regression tests.

When code changes:

- Identify whether the change affects the visual design or public component API.
- Determine whether Figma needs to be updated.
- Update component documentation where necessary.
- Update Code Connect mappings when relevant.
- Report any remaining differences between design and implementation.

Do not automatically regenerate entire components when only a small change is required.

Prefer incremental, targeted updates.

Preserve existing component identities and mappings wherever possible.

Any automated token synchronization must be validated before changes are applied.

## 25. Communication and Reporting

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

When a hardcoded color exception is introduced, disclose its exact value, affected element and reason.

Clearly distinguish between verified results, assumptions and recommendations.

Do not claim completion when implementation or validation remains incomplete.

## 26. Security and Repository Safety

Protect the integrity of the repository and its configuration.

- Do not expose credentials, secrets, tokens or private configuration values.
- Do not delete or overwrite unrelated files.
- Do not discard existing user changes.
- Inspect the current Git working tree before operations that could affect existing changes.
- Do not run destructive commands without explicit authorization.
- Do not modify dependency versions or lockfiles unnecessarily.
- Do not commit, push, publish or release without explicit authorization.
- Preserve existing project configuration unless a change is required and approved.

Treat existing uncommitted work as user-owned unless explicitly instructed otherwise.

## 27. Non-Negotiable Rules

- Reuse existing components before creating new ones.
- Use existing design tokens before introducing new values.
- Preserve framework-independent design tokens and CSS foundations.
- Keep React component APIs aligned with the established design foundations.
- Follow `PRD.md` for product requirements and release scope.
- Follow `DESIGN.md` for global design standards.
- Maintain visual consistency with the ETO Figma Design System.
- Establish Code Connect mappings centrally.
- Prioritize accessibility and responsive behavior.
- Keep the documentation portal and component library synchronized.
- Obtain approval for significant architectural changes.
- Do not modify Figma files without explicit authorization.
- Do not publish packages, push commits or publish Code Connect mappings without explicit authorization.
- Never fabricate implementation results, Figma data or test outcomes.
- Never silently introduce undocumented design or architectural exceptions.

The ETO Design System must remain a single, scalable and reusable design-to-code ecosystem that supports designers, developers and AI-assisted development workflows.
