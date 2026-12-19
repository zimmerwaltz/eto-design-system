# SVG Normalization Specification

## Scope

Normalize copies of the ETO icon SVGs from `src/assets/icons/svg/{bold,mono}` into
`src/assets/icons/normalized/{bold,mono}`. Keep the source files and
`src/assets/icons/icon-registry.json` unchanged. Preserve source filenames and
style-specific directory structure.

## Allowed transformations

- Format XML consistently with two-space indentation and LF line endings.
- Remove XML comments and SVG metadata elements if encountered. Neither occurs
  in the audited source set.

## Preservation requirements

- Preserve the SVG namespace and root structure.
- Preserve `width`, `height`, and `viewBox` exactly, including intentional
  nonstandard canvases.
- Preserve all elements, path data, geometry, paint attributes, fills, strokes,
  stroke widths, fill/clip rules, IDs, and local references.
- Keep bold and mono assets independent; do not merge or infer equivalent
  structures between variants.
- Do not convert paths or shapes, rewrite path coordinates, remove dimensions,
  change colors to `currentColor`, clean up IDs, or remove definitions.

## Implementation and validation

The pipeline uses `@xmldom/xmldom` to parse and validate the source, then applies
only the allowed formatting and non-rendering cleanup. SVGO was evaluated but
not retained: the audited assets have no safe redundant structures to optimize,
and its current dependency tree introduced moderate npm audit findings. An XML
DOM comparison checks each normalized SVG against its source while ignoring
formatting whitespace and non-rendering comments/metadata. Any
rendering-relevant DOM, root attribute, or path-data difference fails the run
rather than being silently accepted.

The pipeline also reconciles both style directories against
`icon-registry.json`, rejects duplicate IDs and unresolved local references,
checks output coverage, and writes per-asset hashes and transformation records
to `reports/svg-normalization-report.json`.

The current source audit found four nonstandard canvases. They are warnings,
not normalization exceptions: their dimensions and viewBoxes must remain
unchanged.

## Run

```sh
npm run icons:normalize
```
