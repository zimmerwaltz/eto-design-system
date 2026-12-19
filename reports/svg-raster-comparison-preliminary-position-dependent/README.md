# Provisional raster pass (not authoritative)

This first pass is retained for traceability only. It placed the two SVG images
at different horizontal canvas coordinates, which introduced position-dependent
antialiasing noise into the pixel comparison. The reported pixel differences
and classifications from this pass must not be interpreted as visual
regressions.

The authoritative report in `../svg-raster-comparison/` renders each image
independently at the same canvas origin and compares the resulting PNG pixels.
