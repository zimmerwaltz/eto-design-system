# ETO Design System — Project Requirements Audit

**Snapshot date:** 2026-12-19  
**Scope:** Read-only review of the current local working tree. This report records existing requirements, implementation evidence, plans, and unresolved matters; it does not decide requirements on the product owner's behalf.

## How to read this audit

- **Documented requirement** means a desired or mandatory outcome stated in project instructions or agent guidance; it does not imply implementation.
- **Implemented** means the current source tree contains evidence of the capability. This is not a claim that the capability has been independently tested or released.
- **Planned** means it appears in the current backlog or is described as future/target work.
- **Open question** identifies information not established by the reviewed sources.
- **Assumption** is called out explicitly and is not promoted to a requirement.

The current working tree is not clean: `git status --short` showed modifications to several reviewed files and untracked reports, scripts, and source assets. Findings below describe the workspace as inspected, including those local changes, not necessarily the latest committed or published release.

## Product vision and objectives

**Documented requirements**

- Build a centralized, reusable, production-quality ETO design system based on the existing ETO Figma Design System. The product combines a coded component library, design foundations, Figma Code Connect mappings, and a documentation portal.
- Enable consumption across multiple development projects and provide designers and developers with a shared source for foundations, reusable components, examples, and implementation guidance.
- In the longer term, allow AI coding agents to implement project-specific Figma work by finding and reusing existing components instead of recreating them.
- Maintain consistency among Figma (visual/design source), the coded library (API/runtime source), Code Connect (mapping), and the portal (usage/documentation).

**Implemented evidence**

- The repository contains a React/TypeScript portal and an independently configured library build; the package manifest provides library exports and a CSS entry.
- The current portal exposes foundation references and component examples, and the library entry exports components, tokens, and helpers.

**Open questions**

- No product success measures, release criteria, adoption targets, ownership model, or prioritization method were found.
- No explicit initial-release scope distinguishes must-have capabilities from the longer-term vision.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [.github/agents/design-planner.agent.md](.github/agents/design-planner.agent.md), [.github/agents/frontend-engineer.agent.md](.github/agents/frontend-engineer.agent.md), [README.md](README.md), [src/library.ts](src/library.ts), [package.json](package.json).

## Target users and use cases

**Documented target users**

- **Designers:** Browse foundations and component specifications, compare component variants/states, and follow Figma references.
- **Developers:** Find component APIs, implementation examples, CSS tokens, accessibility/responsive guidance, and integration instructions.
- **AI coding agents:** Use existing coded components and verified Figma mappings in downstream project implementation. This is stated as a long-term objective, not as a currently validated user workflow.

**Documented use cases**

- Consume the shared React component library in other applications.
- Inspect and reuse coded implementations corresponding to ETO Figma components.
- Browse and copy examples for foundations and components.
- Plan a Figma-to-code implementation using the Design Planner and execute an approved plan through the Frontend Engineer.

No separate persona research, user journeys, roles/permissions, or end-user/customer personas are documented. Do not infer these from the design system's enterprise orientation.

**Open questions**

- Which user group is the primary audience for the first release?
- Are consuming application developers the only external consumers, or are design teams expected to use portal features such as governance/status tracking directly?
- What workflows should AI agents support, and how will their success be measured?

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), both files under [.github/agents/](.github/agents/), [README.md](README.md).

## Intended application types and supported platforms

**Documented/intended**

- A browser-based design-system documentation portal built with React, TypeScript, and Vite.
- A reusable React component library for consuming web applications.
- Framework-independent CSS custom properties and CSS foundations, intended to remain usable separately from React.
- Responsive layouts are required to support desktop, laptop, tablet, and mobile form factors.
- React and React DOM are peer dependencies for consuming applications; the package manifest currently declares React `^18.3.1 || ^19.0.0`.

**Observed implementation**

- The portal is a single-page React application with hash-based sections.
- No native mobile application, server-side application, or additional UI framework is described or present in the reviewed architecture.

**Open questions**

- Browser and operating-system support, minimum browser versions, and a formal device/viewport matrix are unspecified.
- It is not established whether non-React consumers are supported for anything beyond framework-independent token CSS.
- The guidance names mobile/tablet/desktop design targets, but no complete breakpoint policy is documented; responsive dimension data currently identifies a `Desktop` mode.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [README.md](README.md), [package.json](package.json), [src/App.tsx](src/App.tsx), [src/data/responsive.ts](src/data/responsive.ts), [src/styles/tokens/responsive.css](src/styles/tokens/responsive.css).

## Design foundation requirements

**Documented requirements**

Maintain centralized foundations for color, semantic color, typography/type scales, font family/weights, iconography, spacing/sizing, borders/radii, elevation/shadows, opacity, grid/layout, responsive breakpoints, motion/transitions, and interaction states. Preserve the Figma token hierarchy and naming where practical; avoid arbitrary values and duplicate tokens; support existing variable modes/themes where applicable.

**Implemented evidence**

- Portal pages currently cover Figma Variables, Typography, Color, Iconography, Spacing, Stroke, Effects, and Components.
- Data and CSS exist for color, typography, spacing, stroke width/radius, effects, icon sizes, and a small set of responsive dimensions.
- Typography data covers Display, Headings, Body, Action, and Caption categories. The CSS typography definitions include display breakpoints and a Helvetica Neue family stack.
- Effects currently model drop and inner shadows. Icon assets/registry include bold and mono styles.
- The portal includes example usage guidance and color contrast calculations for representative token pairs.

**Not established by implementation inspection**

- No separate portal pages or centralized data modules were found for the full documented set of grid/layout, opacity, motion, or transitions foundations.
- Presence of CSS behavior or a foundation category should not be read as evidence of full design-system coverage.

**Open questions**

- Which foundations are in scope for the first release, and what constitutes complete Figma coverage?
- Which Figma modes/themes must be supported, and how should they map to consuming applications?

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [src/App.tsx](src/App.tsx), [src/data/](src/data/), [src/styles/tokens/](src/styles/tokens/), [src/pages/](src/pages/).

## Design token architecture

**Documented requirements and naming**

- Keep token definitions and CSS foundations framework-independent.
- Maintain the hierarchy **primitive → semantic → component-specific**.
- Expose tokens as CSS custom properties; reuse an appropriate existing token rather than hardcoding values.
- Existing names include Figma-style paths such as `p_color/...`, `s_color/...`, `c_text-color/...`, `p_scale/...`, `s_spacing/...`, `s_stroke-width/...`, `s_stroke-radius/...`, and `s_icon-size/...`; CSS custom properties use the `--eto-` prefix.

**Implemented evidence**

- Color values and aliases are represented in TypeScript data and are registered on a caller-selected `HTMLElement` by `registerColorTokens`. The README documents registration for a consuming app.
- CSS token files define spacing, typography, color aliases, responsive dimensions, stroke widths/radii, effects, and icon sizes. `src/styles/main.css` imports these files and component styles.
- Spacing, stroke, icon-size and other semantic tokens reference primitive scale values in the data model/CSS.

**Open questions / architecture risks**

- Token values are represented in both TypeScript data and CSS, while color component variables are populated at runtime. The authoritative generation/synchronization process between Figma, TypeScript data, and CSS is not documented.
- The portal's required token registration is documented for components that use component color tokens; confirm whether consumers must call the helper, whether tokens should instead be present statically in the package stylesheet, or whether both mechanisms are intentional.
- Mode/theme support is a documented requirement but not fully evidenced by the current root token setup; the portal CSS sets `color-scheme: light`, and the responsive dimension record uses only `Desktop`.
- The existence of `src/assets/fonts/fonts.css` and font files is observed, but neither `src/main.tsx` nor `src/styles/main.css` imports that font stylesheet. The typography token references `"ETO Helvetica Neue"` with fallbacks. Confirm whether bundled font loading is intended and distributable.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [README.md](README.md), [src/data/colors.ts](src/data/colors.ts), [src/register-color-tokens.ts](src/register-color-tokens.ts), [src/styles/main.css](src/styles/main.css), [src/styles/tokens/](src/styles/tokens/), [src/assets/fonts/fonts.css](src/assets/fonts/fonts.css), [src/main.tsx](src/main.tsx).

## Component library requirements

**Documented requirements**

- Components should be reusable, modular, typed, configurable, responsive, accessible, independently maintainable, and expose clear documented public APIs.
- Prefer semantic HTML, native browser capabilities, composition, reuse of existing components, and CSS custom properties.
- Support applicable variants, interaction states, and content customization.
- Translate Figma properties to typed React props, booleans, content/children, composable instances, CSS custom properties, and native/TypeScript interaction behavior.
- Do not create a separate implementation for every visual variant when one configurable component can support them.

**Implemented evidence**

- Public React exports include `Button`, `TextField`, `Icon`, `ColorSwatch`, and foundation specimen/filter components.
- `Button` exposes type, size, state, and native button attributes. Its implemented type variants are primary, secondary, outline, success, error, and warning; size variants are small, regular, and large; state values include default, hover, pressed, focused, disabled, and loading.
- `TextField` exposes typed alignment/state props, label, placeholder, required/error messaging, tooltip, and native input attributes.
- `Icon` exposes a typed icon name, size, variant, class name, and mutually constrained accessible name/hidden props.
- `ComponentsPage` currently documents Button variants/states and TextField states. Icon browsing/examples are in the Iconography foundation page.

**Open questions**

- No approved complete component inventory, component-by-component release scope, or criteria for which Figma components become reusable package components was found.
- The project instructions require an inventory and readiness governance, but no central component-status inventory was found in the reviewed source tree.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [src/library.ts](src/library.ts), [src/components/](src/components/), [src/pages/ComponentsPage.tsx](src/pages/ComponentsPage.tsx).

## Component implementation conventions

**Documented conventions**

- Typed React function components; hooks for stateful behavior; semantic native HTML; presentation in existing CSS/token systems.
- Keep design foundations framework-independent and React as a consuming application's peer dependency.
- Preserve existing APIs/backward compatibility where practical. Reuse Code Connect-mapped components first; then coded components, configuration/composition, scoped extension, or a justified new component.
- Avoid unnecessary dependencies, inline styles, duplicate logic, broad refactors, and unjustified abstractions.
- Component behavior should be predictable, state-specific, keyboard-operable, and responsive; clean up effects/listeners appropriately.

**Observed convention**

- React components are exported from `src/library.ts`; library CSS is imported there and the public package stylesheet is separately exported.
- Component styling is organized under `src/styles/components/`; foundations under `src/styles/tokens/`; portal views under `src/pages/`; token/specimen data under `src/data/`.
- Component APIs use TypeScript unions and native React attribute types rather than untyped configuration.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [.github/agents/frontend-engineer.agent.md](.github/agents/frontend-engineer.agent.md), [src/library.ts](src/library.ts), [src/components/](src/components/), [src/styles/](src/styles/).

## Figma integration and Code Connect

**Documented requirements**

- Treat the ETO Figma Design System as the visual source of truth. Inspect design context, hierarchy, component properties, tokens, screenshots, and existing mappings before implementing Figma-driven work.
- Map main components/component sets centrally; do not make redundant mappings for project-specific instances.
- A mapping must use a verified main component, an existing exported coded component, accurate properties/API examples, and appropriate framework-agnostic template format.
- Do not invent Figma node IDs or publish mappings without explicit authorization.

**Implemented evidence**

- `figma.config.json` discovers `src/**/*.figma.ts`, labels templates `React` / `jsx`.
- The Code Connect README and `src/components/Button.figma.ts` document one verified Button component set mapping at Figma node `810-11785`, referencing `src/components/Button.tsx`.
- Figma icon metadata and the icon registry include component-set IDs for icon assets; this is metadata, not evidence that each icon has a Code Connect template.

**Open questions / discrepancy**

- No other `.figma.ts` templates were found. In particular, TextField mapping remains a backlog item.
- The Code Connect README says the Button mapping is “limited to the implemented Large button size,” but the template maps `Small`, `Regular`, and `Large`, and the current Button API supports all three. Confirm whether the prose is stale, the mapping should be narrower, or the implementation/mapping scope differs from the intended Figma component.
- Confirm which icon/component mappings are required beyond Button, and how the team will validate or publish centrally authorized mappings.

**Sources:** [figma.config.json](figma.config.json), [src/code-connect/README.md](src/code-connect/README.md), [src/components/Button.figma.ts](src/components/Button.figma.ts), [src/components/Button.tsx](src/components/Button.tsx), [src/assets/icons/figma-icon-metadata.json](src/assets/icons/figma-icon-metadata.json), [to-do.md](to-do.md).

## Documentation portal requirements

**Documented target information architecture**

- Getting Started: overview, principles, designer/developer guidance, installation/integration.
- Foundations: colors, typography, iconography, spacing/sizing, grid/layout, elevation, borders/radii, motion, tokens.
- Components grouped according to the design-system inventory and logical categories.
- Patterns, Page Templates, Resources, and Changelog.
- Component pages should include, where applicable, description/status, interactive preview, anatomy, variants/states/properties, usage/do-and-don't guidance, accessibility/responsive guidance, tokens, API, code examples/copy, Figma link, and Code Connect status. Previews must use the actual package components.
- Reference systems for information architecture/presentation are Uber Base, IBM Carbon, Atlassian, Fluent 2, Adobe Spectrum, GitHub Primer, and Material Design. These are references, not authority to replace ETO styling or copy proprietary visual assets.

**Implemented evidence**

- Current navigation groups the Figma Variables, Typography, Color, Iconography, Spacing, Stroke, and Effects pages under Foundations; Components navigation currently links to Button, while the component page also includes TextField examples.
- Foundation pages provide interactive filtering/search, token/specimen views, code examples, copy actions, and some usage guidance. Iconography supports search, category/style/size controls, selection details, and React example copying.
- The portal uses actual exported components for Button, TextField, Icon, and shared filter/specimen UI where relevant.

**Not found / open questions**

- No separate Getting Started, Patterns, Page Templates, Resources, or portal Changelog sections were found.
- No component inventory/status dashboard or full anatomy/accessibility/responsive/mapping documentation for every component was found.
- It is not documented whether the portal is expected to be publicly deployed, internally hosted, versioned alongside the library, or consumed as a package.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [src/App.tsx](src/App.tsx), [src/pages/](src/pages/), [src/pages/ComponentsPage.tsx](src/pages/ComponentsPage.tsx), [CHANGELOG.md](CHANGELOG.md).

## Technical architecture and technology stack

**Documented/approved stack**

- HTML5, CSS3, CSS custom properties, React + TypeScript, Vite, npm, Git, Figma MCP, and Figma Code Connect.
- No Angular, Vue, Tailwind CSS, or additional frontend framework without explicit approval; minimize external dependencies.

**Observed architecture**

- Root-level Vite portal configuration and separate Vite library configuration.
- `src/App.tsx`/`src/main.tsx` implement the portal; `src/library.ts` is the package entry; `src/ui.ts` includes a clipboard helper.
- `src/data/` and `src/styles/tokens/` hold foundation definitions; `src/components/` holds reusable components/specimens; `src/pages/` holds portal pages; `src/code-connect/` documents mappings.
- TypeScript configuration is strict; a library-specific config emits declaration files under `dist/types`.
- Package scripts include dev, typecheck, icon normalization/map generation/raster comparison, icon tests, portal build, library build, combined build, and preview.

**Open questions**

- No formal support matrix, architecture decision records, or documented versioning/release process was found.
- The relationship and synchronization contract between the portal, package build, token data, CSS assets, generated icon map, and Figma exports remains to be specified for PRD-level acceptance.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [package.json](package.json), [vite.config.ts](vite.config.ts), [vite.library.config.ts](vite.library.config.ts), [tsconfig.json](tsconfig.json), [tsconfig.lib.json](tsconfig.lib.json), [src/](src/).

## Distribution and npm packaging

**Documented requirements**

- Structure the component library for eventual versioned npm distribution.
- External consumers should not need Vite or the documentation portal.
- Provide package exports, TypeScript declarations, styling entry points, and React peer dependencies; use semantic versioning.
- Do not publish packages without explicit authorization.

**Implemented package configuration**

- Package name is `eto-design-system`, version `0.1.0`, ESM (`"type": "module"`).
- `files` names `dist/eto-design-system.js`, `dist/eto-design-system.css`, and `dist/types`.
- Exports include the library JS/types and `./styles.css`; React/React DOM are peer dependencies.
- A library build config and declaration-only TypeScript config exist.

**Open questions**

- Configuration demonstrates packaging intent, not that the package has been published or is release-ready.
- Registry, access level, release ownership/cadence, automated release process, package compatibility policy, and whether fonts/icons are included in published output are unspecified.
- Confirm whether generated output and package file lists are complete for all currently exported components and their asset/style dependencies.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [package.json](package.json), [vite.library.config.ts](vite.library.config.ts), [tsconfig.lib.json](tsconfig.lib.json), [README.md](README.md).

## Accessibility and quality requirements

**Documented requirements**

- Target WCAG 2.2 Level AA.
- Provide semantic structure/names, keyboard use and logical focus order, visible focus, screen-reader support, sufficient text/non-text contrast, accessible validation/errors, appropriate ARIA, reduced motion, target sizing, zoom/text resizing, and responsive reflow.
- Do not rely on color alone; tooltips must not be hover-only; prefer native semantics. Use automated and manual validation; automated checks alone are not proof of conformance.
- Validate typecheck, lint/tests where applicable, component interaction, browser, accessibility, responsive behavior, visual comparison to Figma, and production builds. Report checks not performed and do not claim unsupported results.

**Observed implementation evidence**

- The portal has semantic landmarks, a skip link, visible focus styling, live-region/toast feedback, and a reduced-motion branch for its scroll-to-top interaction.
- Color tooling computes representative contrast ratios; these are illustrative pair checks, not a complete WCAG audit.
- `npm` exposes typecheck, icon tests, and build scripts. This audit did not execute those checks.

**Open questions**

- No browser/assistive-technology test matrix, accessibility acceptance criteria per component, manual test record, or independent conformance evidence was found.
- Portal contrast samples and code-level accessibility affordances do not establish WCAG 2.2 AA compliance.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [.github/agents/frontend-engineer.agent.md](.github/agents/frontend-engineer.agent.md), [src/App.tsx](src/App.tsx), [src/styles/main.css](src/styles/main.css), [src/pages/ColorPage.tsx](src/pages/ColorPage.tsx), [package.json](package.json).

## AI agent workflows and responsibilities

**Documented workflow**

- The Design Planner is read-only: inspect Figma, mappings, code, tokens, reuse, feasibility, risks, affected files, and acceptance criteria; provide a concise plan/handoff and do not implement.
- The Frontend Engineer executes approved plans, prioritizes reuse, implements within scope, validates visually/functionally/responsively/accessibly, and reports verified outcomes.
- Significant changes, new dependencies, breaking APIs, scope deviations, Figma edits, publishing, commits/pushes, or destructive actions require approval as specified in the shared guidance and agent prompt.
- The shared process runs from requirement/design inspection through planning/approval, implementation, testing, validation, and report.

**Configuration observation / open question**

- The Frontend Engineer prompt grants implementation responsibilities, but its agent front matter lists only `figma-desktop/*`, `search`, `read`, and `web` tools. Confirm that the actual agent tool configuration grants the required write/terminal/test capabilities, or revise role expectations. This audit does not assume unlisted runtime capabilities.
- The Frontend Engineer prompt permits proceeding from a Figma URL when the request explicitly asks for implementation and scope is sufficiently clear; shared instructions otherwise describe approval for significant work. Clarify the approval boundary for ambiguous or multi-file tasks.

**Sources:** [.github/copilot-instructions.md](.github/copilot-instructions.md), [.github/agents/design-planner.agent.md](.github/agents/design-planner.agent.md), [.github/agents/frontend-engineer.agent.md](.github/agents/frontend-engineer.agent.md).

## Current implementation status

The following describes observable contents of the current working tree; it is not a release certification.

| Area | Observed status |
|---|---|
| Portal shell/navigation | Implemented as a single-page app with hash navigation. |
| Foundations | Pages/data/styles exist for variables, typography, color, iconography, spacing, stroke, and effects. |
| Components | Library exports Button, TextField, Icon, and foundation/specimen utilities. The portal showcases Button and TextField; Icon is used by Iconography. |
| Color tokens | Three collection layers are modeled in TypeScript; color token registration helper and CSS aliases are present. |
| Icon pipeline | Source/normalized SVG directories, registry, generated map, scripts, and validation reports are present in the workspace. The normalization spec describes preserving artwork and registry. The raster summary reports all 667 original/normalized SVG comparisons as exact with no differing pixels; this is a report result, not a newly run validation in this audit. |
| Figma Code Connect | One Button template is documented/configured; no other template was found. |
| Package | Package exports, separate library build, peer dependencies, and declaration config are present. No evidence of publication was found. |
| Testing/quality evidence | A Node icon test script and project validation scripts are configured. This audit did not run tests, typecheck, or builds and makes no pass/fail claim. |
| Governance/inventory | Requirements for a centralized component inventory and lifecycle states are documented; no such inventory was identified in the reviewed files. |

**Sources:** [src/](src/), [package.json](package.json), [figma.config.json](figma.config.json), [reports/svg-normalization-spec.md](reports/svg-normalization-spec.md), [reports/svg-raster-comparison/summary.md](reports/svg-raster-comparison/summary.md).

## Planned features and roadmap

**Explicit current backlog (`to-do.md`)**

1. Continue icon implementation and rerun JSON mapping for newly split arrows.
2. Continue mapping remaining icons.
3. Add a TextField Code Connect mapping.
4. Build a form using the design as a reference.

**Broader documented future/target work**

- Complete reusable coverage of Figma foundations/components and central Code Connect mappings.
- Expand the portal to include Getting Started, Patterns, Page Templates, Resources, Changelog, component documentation depth, and inventory/governance.
- Support future versioned npm distribution.
- Enable downstream AI agents to reuse the library and mappings.

The broader list is a set of project instructions/objectives, not a sequenced or time-bound roadmap. No dates, milestones, estimates, dependencies, or prioritization beyond the short `to-do.md` list were found.

**Sources:** [to-do.md](to-do.md), [.github/copilot-instructions.md](.github/copilot-instructions.md), both files under [.github/agents/](.github/agents/), [CHANGELOG.md](CHANGELOG.md).

## Known limitations and outstanding decisions

### Contradictions or stale/duplicated statements

1. **Iconography release note vs current workspace:** `CHANGELOG.md` says the Iconography page and artwork were left out of the publish, while the current working tree contains an Iconography page, icon registry/metadata, generated mapping, and SVG assets. The changelog is dated 2026-12-03 and may describe an earlier publish/snapshot; establish whether that was historical intent or whether release inclusion changed.
2. **Button mapping scope:** `src/code-connect/README.md` says the Button template is limited to Large, but its mapping enumerates all three Button sizes and the current component implements all three. Confirm intended source of truth.
3. **Font packaging/loading:** `CHANGELOG.md` says bundled fonts were excluded from source control and the current status shows `src/assets/` as untracked. Yet `fonts.css` refers to local font files and the typography token names “ETO Helvetica Neue”; the font stylesheet is not imported by the portal/library CSS entry paths inspected. Decide whether font assets are intentionally excluded, loaded through another consumer mechanism, or should be packaged/loaded.
4. **Agent execution affordances:** Frontend Engineer responsibilities include file changes and command execution, but its declared tools list is read-oriented. Confirm runtime capabilities and permissions match the documented role.
5. **Duplicated policy text:** Shared instructions and both agent prompts repeat stack, reuse, Figma/Code Connect, accessibility, testing, approval, and reporting requirements. The shared instructions identify themselves as common standards, but precedence/maintenance ownership for duplicated agent-specific details is not explicit.

### Open questions for PRD discovery

- What is the release MVP, and which foundations/components are in or out?
- What product outcomes and measurable success metrics define a successful portal/library?
- Which application frameworks/platforms are formally supported beyond React consumers and framework-independent CSS?
- What browser, OS, viewport, and assistive-technology matrix is supported?
- What is the authoritative token source and synchronization/generation workflow, including modes/themes and font assets?
- Which Code Connect mappings are required, how are they reviewed, and who can publish them?
- What component metadata/status inventory is required, and who maintains readiness/accessibility/responsive validation statuses?
- Which portal sections and component documentation fields are required for launch versus later work?
- How are package releases, version compatibility, publication, and asset/style inclusion governed?
- What approvals are required when a user requests implementation without a separately approved planning handoff?
- What evidence and acceptance gates are required before a component or release can be called Ready?

**Sources:** [CHANGELOG.md](CHANGELOG.md), [src/code-connect/README.md](src/code-connect/README.md), [src/components/Button.figma.ts](src/components/Button.figma.ts), [src/components/Button.tsx](src/components/Button.tsx), [src/assets/fonts/fonts.css](src/assets/fonts/fonts.css), [src/main.tsx](src/main.tsx), [.github/agents/frontend-engineer.agent.md](.github/agents/frontend-engineer.agent.md), [.github/copilot-instructions.md](.github/copilot-instructions.md), [to-do.md](to-do.md).
