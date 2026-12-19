# SVG Raster Comparison Summary

Generated: 2026-12-12T13:48:33.711Z

## Results

- Original SVGs discovered: **667** (327 bold, 340 mono)
- Normalized SVGs discovered: **667** (327 bold, 340 mono)
- Successfully compared: **667**
- Exact matches: **638**
- Minor rendering differences: **18**
- Potential visual regressions: **11**
- Comparison failures: **0**
- Registry sets: **400**
- Total pixels compared across all four render conditions: **13,023,360**
- Differing pixels across all conditions: **518** (0.00397747%)
- Maximum channel difference: **11**
- Mean absolute pixel difference: **0.00003494**

## Rendering environment

- Browser: Playwright Chromium 160.0.8195.19 (Playwright 1.66.0)
- Viewport: 256×256; device scale factor 1
- Method: SVG data URLs rendered through HTMLImageElement into an sRGB Canvas 2D context; paired icons rasterized in the same canvas.
- Backgrounds: light #f7f7f7 and dark #171717
- Native render size: SVG root width × height; enlarged render: 4×
- Conditions per icon: native/light, native/dark, enlarged/light, enlarged/dark
- Minor-difference threshold: no more than 0.1% differing pixels per render case and maximum channel delta 16.

## Most significant differences

- bold/IMG.svg: **potential visual regression**, 0.43913399% differing pixels; max channel delta 9.
- mono/IMG.svg: **potential visual regression**, 0.43402778% differing pixels; max channel delta 11.
- bold/Engagement Settings.svg: **potential visual regression**, 0.23488562% differing pixels; max channel delta 11.
- bold/Profile.svg: **potential visual regression**, 0.18382353% differing pixels; max channel delta 7.
- mono/Process File.svg: **potential visual regression**, 0.15829248% differing pixels; max channel delta 5.
- bold/Settings - Alternative.svg: **potential visual regression**, 0.11744281% differing pixels; max channel delta 5.
- mono/Peptide.svg: **potential visual regression**, 0.1123366% differing pixels; max channel delta 4.
- mono/Cold.svg: **potential visual regression**, 0.10723039% differing pixels; max channel delta 5.
- mono/Trend-Up.svg: **potential visual regression**, 0.08680556% differing pixels; max channel delta 6.
- bold/Refresh.svg: **minor rendering differences**, 0.08169935% differing pixels; max channel delta 2.
- mono/Fee Waiver.svg: **minor rendering differences**, 0.07148693% differing pixels; max channel delta 4.
- bold/ASO.svg: **minor rendering differences**, 0.06638072% differing pixels; max channel delta 2.
- mono/Green.svg: **minor rendering differences**, 0.06127451% differing pixels; max channel delta 4.
- bold/Clipboard Edit.svg: **minor rendering differences**, 0.06127451% differing pixels; max channel delta 3.
- mono/Erase Format.svg: **minor rendering differences**, 0.05106209% differing pixels; max channel delta 5.
- mono/View - On.svg: **potential visual regression**, 0.05106209% differing pixels; max channel delta 2.
- mono/Quote Accepted.svg: **minor rendering differences**, 0.05106209% differing pixels; max channel delta 1.
- bold/COA.svg: **minor rendering differences**, 0.04084967% differing pixels; max channel delta 3.
- mono/COA.svg: **minor rendering differences**, 0.04084967% differing pixels; max channel delta 3.
- bold/Microbe Detection Assays.svg: **minor rendering differences**, 0.04084967% differing pixels; max channel delta 2.
- mono/Trend-Down.svg: **potential visual regression**, 0.03063725% differing pixels; max channel delta 3.
- bold/Arrow Short - Down.svg: **minor rendering differences**, 0.02042484% differing pixels; max channel delta 4.
- bold/Circle.svg: **minor rendering differences**, 0.02042484% differing pixels; max channel delta 2.
- bold/LOC.svg: **minor rendering differences**, 0.02042484% differing pixels; max channel delta 2.
- mono/LOC.svg: **minor rendering differences**, 0.02042484% differing pixels; max channel delta 2.

## Warnings and special canvases

None.

## Failures and unmatched assets

- source-assets-modified: Source SVG hashes changed during comparison
- normalized-assets-modified: Normalized SVG hashes changed during comparison

## Integrity checks

- Source SVGs unchanged: **no**
- Normalized SVGs unchanged: **no**
- Registry unchanged: **yes**
- Missing normalized outputs: **0**
- Unmatched normalized assets: **0**

## Files

- Machine-readable report: [report.json](./report.json)
- Review gallery: [gallery.html](./gallery.html)
- Per-icon side-by-side previews: [previews/](./previews/)
- Difference images: [differences/](./differences/)
