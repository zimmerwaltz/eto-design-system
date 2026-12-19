import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMParser } from '@xmldom/xmldom';
import { PNG } from 'pngjs';
import { chromium } from 'playwright';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const iconRoot = path.join(repoRoot, 'src/assets/icons');
const sourceRoot = path.join(iconRoot, 'svg');
const normalizedRoot = path.join(iconRoot, 'normalized');
const registryPath = path.join(iconRoot, 'icon-registry.json');
const reportRoot = path.join(repoRoot, 'reports/svg-raster-comparison');
const previewRoot = path.join(reportRoot, 'previews');
const differenceRoot = path.join(reportRoot, 'differences');
const styles = ['bold', 'mono'];
const svgNamespace = 'http://www.w3.org/2000/svg';
const lightBackground = '#f7f7f7';
const darkBackground = '#171717';
const enlargementFactor = 4;
const viewport = { width: 256, height: 256 };
const deviceScaleFactor = 1;
const minorDifferencePercentThreshold = 0.1;
const minorDifferenceMaxChannelThreshold = 16;

function sha256(contents) {
  return createHash('sha256').update(contents).digest('hex');
}

function toPosix(value) {
  return value.split(path.sep).join('/');
}

function normalizedName(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeFileName(relativePath) {
  const stem = path.posix.basename(relativePath, path.posix.extname(relativePath))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'icon';
  return `${stem}-${sha256(relativePath).slice(0, 10)}`;
}

function encodeRelativePath(value) {
  return value.split('/').map(encodeURIComponent).join('/');
}

async function findSvgFiles(directory, relativeDirectory = '') {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }

  const files = [];
  for (const entry of entries) {
    const relativePath = path.join(relativeDirectory, entry.name);
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await findSvgFiles(absolutePath, relativePath));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.svg')) {
      files.push({ absolutePath, relativePath: toPosix(relativePath) });
    }
  }
  return files.sort((left, right) => left.relativePath.localeCompare(right.relativePath));
}

function parseSvg(contents, label) {
  const issues = [];
  const document = new DOMParser({
    onError(level, message) {
      issues.push({ level, message });
    },
  }).parseFromString(contents, 'image/svg+xml');
  if (issues.length > 0) {
    throw new Error(`${label}: XML parse issues: ${JSON.stringify(issues)}`);
  }

  const root = document.documentElement;
  if (!root || root.localName !== 'svg' || root.namespaceURI !== svgNamespace) {
    throw new Error(`${label}: expected an SVG root element in the SVG namespace`);
  }

  const dimensions = {};
  for (const key of ['width', 'height', 'viewBox']) {
    dimensions[key] = root.getAttribute(key) || null;
  }
  const width = parseDimension(dimensions.width, `${label} width`);
  const height = parseDimension(dimensions.height, `${label} height`);

  return { dimensions, width, height };
}

function parseDimension(value, label) {
  const match = /^\s*(\d+(?:\.\d+)?)(?:px)?\s*$/.exec(value ?? '');
  if (!match) {
    throw new Error(`${label}: unsupported or missing SVG pixel dimension "${value}"`);
  }
  const dimension = Number(match[1]);
  if (!Number.isFinite(dimension) || dimension <= 0 || !Number.isInteger(dimension)) {
    throw new Error(`${label}: expected a positive integer pixel dimension, received "${value}"`);
  }
  return dimension;
}

function toDataUrl(svgContents) {
  return `data:image/svg+xml;base64,${Buffer.from(svgContents, 'utf8').toString('base64')}`;
}

async function renderPairs(page, sourceContents, normalizedContents, width, height) {
  return page.evaluate(async (input) => {
    function loadSvg(dataUrl) {
      return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Chromium failed to load SVG data URL'));
        image.src = dataUrl;
      });
    }

    const [original, normalized] = await Promise.all([
      loadSvg(input.sourceDataUrl),
      loadSvg(input.normalizedDataUrl),
    ]);

    function renderImage(image, size, background) {
      const canvas = document.createElement('canvas');
      canvas.width = size.width;
      canvas.height = size.height;
      const context = canvas.getContext('2d', { colorSpace: 'srgb' });
      if (!context) {
        throw new Error('Chromium did not provide a 2D canvas context');
      }
      context.imageSmoothingEnabled = true;
      context.fillStyle = background;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, size.width, size.height);
      return canvas.toDataURL('image/png');
    }

    const nativeSize = { width: input.width, height: input.height };
    const enlargedSize = {
      width: input.width * input.enlargementFactor,
      height: input.height * input.enlargementFactor,
    };
    function renderCase(size, background) {
      return {
        original: renderImage(original, size, background),
        normalized: renderImage(normalized, size, background),
      };
    }

    return {
      'native-light': renderCase(nativeSize, input.lightBackground),
      'native-dark': renderCase(nativeSize, input.darkBackground),
      'enlarged-light': renderCase(enlargedSize, input.lightBackground),
      'enlarged-dark': renderCase(enlargedSize, input.darkBackground),
    };
  }, {
    sourceDataUrl: toDataUrl(sourceContents),
    normalizedDataUrl: toDataUrl(normalizedContents),
    width,
    height,
    enlargementFactor,
    lightBackground,
    darkBackground,
  });
}

function decodePng(dataUrl) {
  const base64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
  return PNG.sync.read(Buffer.from(base64, 'base64'));
}

function compareImages(original, normalized, iconWidth, iconHeight) {
  if (
    original.width !== iconWidth
    || normalized.width !== iconWidth
    || original.height !== iconHeight
    || normalized.height !== iconHeight
  ) {
    throw new Error('Unexpected raster dimensions in the original/normalized image pair');
  }

  let differingPixels = 0;
  let differingChannels = 0;
  let maximumChannelDifference = 0;
  let absoluteChannelDifferenceSum = 0;
  for (let y = 0; y < iconHeight; y += 1) {
    for (let x = 0; x < iconWidth; x += 1) {
      const originalOffset = (y * iconWidth + x) * 4;
      const normalizedOffset = (y * iconWidth + x) * 4;
      let pixelDiffers = false;
      for (let channel = 0; channel < 4; channel += 1) {
        const difference = Math.abs(original.data[originalOffset + channel] - normalized.data[normalizedOffset + channel]);
        if (difference > 0) {
          pixelDiffers = true;
          differingChannels += 1;
          maximumChannelDifference = Math.max(maximumChannelDifference, difference);
          absoluteChannelDifferenceSum += difference;
        }
      }
      if (pixelDiffers) {
        differingPixels += 1;
      }
    }
  }

  const totalPixels = iconWidth * iconHeight;
  return {
    width: iconWidth,
    height: iconHeight,
    totalPixels,
    differingPixels,
    percentagePixelsDiffering: Number((differingPixels / totalPixels * 100).toFixed(8)),
    differingChannels,
    maximumChannelDifference,
    meanAbsolutePixelDifference: Number((absoluteChannelDifferenceSum / (totalPixels * 4)).toFixed(8)),
    absoluteChannelDifferenceSum,
  };
}

function createDifferencePng(original, normalized, iconWidth, iconHeight) {
  const difference = new PNG({ width: iconWidth, height: iconHeight });
  for (let y = 0; y < iconHeight; y += 1) {
    for (let x = 0; x < iconWidth; x += 1) {
      const offset = (y * iconWidth + x) * 4;
      let pixelDiffers = false;
      for (let channel = 0; channel < 4; channel += 1) {
        if (original.data[offset + channel] !== normalized.data[offset + channel]) {
          pixelDiffers = true;
          break;
        }
      }
      const outputOffset = (y * iconWidth + x) * 4;
      if (pixelDiffers) {
        difference.data[outputOffset] = 255;
        difference.data[outputOffset + 1] = 0;
        difference.data[outputOffset + 2] = 180;
        difference.data[outputOffset + 3] = 255;
      }
    }
  }
  return difference;
}

function createSideBySidePair(original, normalized) {
  if (original.width !== normalized.width || original.height !== normalized.height) {
    throw new Error('Cannot create a preview from raster images of different dimensions');
  }
  const pair = new PNG({ width: original.width * 2, height: original.height });
  for (let y = 0; y < original.height; y += 1) {
    const sourceStart = y * original.width * 4;
    const sourceEnd = sourceStart + original.width * 4;
    const destinationStart = y * pair.width * 4;
    original.data.copy(pair.data, destinationStart, sourceStart, sourceEnd);
    normalized.data.copy(pair.data, destinationStart + original.width * 4, sourceStart, sourceEnd);
  }
  return pair;
}

function createSideBySidePreview(lightPair, darkPair) {
  if (lightPair.width !== darkPair.width || lightPair.height !== darkPair.height) {
    throw new Error('Light and dark preview raster dimensions do not match');
  }
  const preview = new PNG({
    width: lightPair.width,
    height: lightPair.height + darkPair.height,
  });
  lightPair.data.copy(preview.data, 0);
  darkPair.data.copy(preview.data, lightPair.data.length);
  return preview;
}

function combineMetrics(metrics) {
  const values = Object.values(metrics);
  const totalPixels = values.reduce((sum, item) => sum + item.totalPixels, 0);
  const differingPixels = values.reduce((sum, item) => sum + item.differingPixels, 0);
  const absoluteChannelDifferenceSum = values.reduce(
    (sum, item) => sum + item.absoluteChannelDifferenceSum,
    0,
  );
  return {
    renderCases: values.length,
    totalPixels,
    differingPixels,
    percentagePixelsDiffering: Number((differingPixels / totalPixels * 100).toFixed(8)),
    maximumChannelDifference: Math.max(...values.map((item) => item.maximumChannelDifference)),
    meanAbsolutePixelDifference: Number((absoluteChannelDifferenceSum / (totalPixels * 4)).toFixed(8)),
    absoluteChannelDifferenceSum,
  };
}

function classify(metrics) {
  const aggregate = combineMetrics(metrics);
  if (aggregate.differingPixels === 0) {
    return 'exact match';
  }

  const maximumCasePercent = Math.max(
    ...Object.values(metrics).map((item) => item.percentagePixelsDiffering),
  );
  if (
    maximumCasePercent <= minorDifferencePercentThreshold
    && aggregate.maximumChannelDifference <= minorDifferenceMaxChannelThreshold
  ) {
    return 'minor rendering differences';
  }
  return 'potential visual regression';
}

function registryNamesByStyle(registry, failures) {
  const names = Object.fromEntries(styles.map((style) => [style, new Map()]));
  for (const entry of registry) {
    for (const style of entry.styles ?? []) {
      if (!names[style]) {
        failures.push({
          type: 'registry-style-unsupported',
          name: entry.name,
          style,
          message: `Unsupported registry style "${style}"`,
        });
        continue;
      }
      const key = normalizedName(entry.name);
      if (names[style].has(key)) {
        failures.push({
          type: 'registry-name-collision',
          style,
          name: entry.name,
          message: `Registry names collide after normalization: "${entry.name}"`,
        });
      }
      names[style].set(key, entry.name);
    }
  }
  return names;
}

async function snapshotHashes(files, prefix) {
  const hashes = new Map();
  for (const file of files) {
    const key = `${prefix}/${file.style}/${file.relativePath}`;
    hashes.set(key, sha256(await readFile(file.absolutePath)));
  }
  return hashes;
}

async function verifyHashes(files, prefix, originalHashes) {
  const changed = [];
  for (const file of files) {
    const key = `${prefix}/${file.style}/${file.relativePath}`;
    const actualHash = sha256(await readFile(file.absolutePath));
    if (actualHash !== originalHashes.get(key)) {
      changed.push({ path: key, before: originalHashes.get(key), after: actualHash });
    }
  }
  return changed;
}

async function writePng(filePath, png) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, PNG.sync.write(png));
}

function makeGallery(icons, report) {
  const cards = icons.map((icon) => {
    const classification = icon.classification;
    const open = classification !== 'exact match' ? ' open' : '';
    const preview = icon.previewImage
      ? `<div class="preview-labels"><span>Original (left)</span><span>Normalized (right)</span></div><p>Enlarged 4×. Top row: light background; bottom row: dark background.</p><img class="preview" src="${escapeHtml(icon.previewImage)}" alt="Original on the left and normalized on the right, light background above dark background">`
      : `<p class="failure">${escapeHtml(icon.failure?.message ?? 'No preview available')}</p>`;
    const differences = (icon.differenceImages ?? []).map((image) => (
      `<figure><figcaption>${escapeHtml(image.renderCase)} (${image.width}×${image.height})</figcaption><img class="difference" src="${escapeHtml(image.path)}" alt="Magenta pixels indicate raster differences"></figure>`
    )).join('');
    const metrics = icon.aggregateMetrics
      ? `<p>${icon.aggregateMetrics.differingPixels.toLocaleString()} / ${icon.aggregateMetrics.totalPixels.toLocaleString()} differing pixels across four renders (${icon.aggregateMetrics.percentagePixelsDiffering}%). Max channel delta: ${icon.aggregateMetrics.maximumChannelDifference}; mean absolute pixel difference: ${icon.aggregateMetrics.meanAbsolutePixelDifference}.</p>`
      : '';
    const sourceHref = `../../src/assets/icons/svg/${encodeRelativePath(icon.asset)}`;
    const normalizedHref = `../../src/assets/icons/normalized/${encodeRelativePath(icon.asset)}`;
    return `<details class="icon ${classification === 'exact match' ? 'exact' : 'flagged'}"${open}><summary><strong>${escapeHtml(icon.iconName)}</strong> <span class="variant">${escapeHtml(icon.style)}</span> <span class="classification">${escapeHtml(classification)}</span></summary><div class="content">${preview}${metrics}<p><a href="${sourceHref}">Original SVG</a> · <a href="${normalizedHref}">Normalized SVG</a></p>${differences ? `<div class="differences">${differences}</div>` : ''}</div></details>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ETO SVG Raster Comparison</title>
<style>
body{font:14px/1.5 system-ui,sans-serif;margin:24px;color:#1b1b1d;background:#fff}
h1{margin-bottom:4px}.summary{color:#444;margin:0 0 20px}
.legend{position:sticky;top:0;background:#fff;padding:10px 0;border-bottom:1px solid #ddd;z-index:1}
.icon{border-bottom:1px solid #ddd;padding:10px 0}.icon summary{cursor:pointer;display:flex;gap:12px;align-items:center}
.variant,.classification{padding:2px 8px;border-radius:12px;background:#eee}.flagged .classification{background:#ffe0dc}
.content{padding:12px 0 4px 20px}.preview{display:block;max-width:min(100%,384px);height:auto;border:1px solid #aaa}
.preview-labels{display:flex;gap:80px;font-weight:600}.differences{display:flex;flex-wrap:wrap;gap:12px}
figure{margin:0}figcaption{font-size:12px}.difference{image-rendering:pixelated;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0/12px 12px}
.failure{color:#b00020}.links{margin:16px 0}
</style>
</head>
<body>
<h1>ETO SVG Raster Comparison</h1>
<p class="summary">${report.summary.comparedAssets} assets compared · ${report.summary.exactMatches} exact · ${report.summary.minorRenderingDifferences} minor · ${report.summary.potentialVisualRegressions} potential regressions · ${report.summary.comparisonFailures} failures</p>
<div class="legend">Preview layout: original left, normalized right; light background top, dark background bottom. Expand an icon for metrics and source links.</div>
${cards}
</body>
</html>
`;
}

function makeMarkdown(report) {
  const s = report.summary;
  const topDifferences = report.mostSignificantDifferences.length === 0
    ? 'No non-exact pixel comparisons.'
    : report.mostSignificantDifferences.map((item) => (
      `- ${item.asset}: **${item.classification}**, ${item.percentagePixelsDiffering}% differing pixels; max channel delta ${item.maximumChannelDifference}.`
    )).join('\n');
  const failures = report.failures.length === 0
    ? 'None.'
    : report.failures.map((item) => `- ${item.asset ?? item.path ?? item.type}: ${item.message}`).join('\n');

  return `# SVG Raster Comparison Summary

Generated: ${report.generatedAt}

## Results

- Original SVGs discovered: **${s.sourceAssets}** (${s.sourceCountsByStyle.bold} bold, ${s.sourceCountsByStyle.mono} mono)
- Normalized SVGs discovered: **${s.normalizedAssets}** (${s.normalizedCountsByStyle.bold} bold, ${s.normalizedCountsByStyle.mono} mono)
- Successfully compared: **${s.comparedAssets}**
- Exact matches: **${s.exactMatches}**
- Minor rendering differences: **${s.minorRenderingDifferences}**
- Potential visual regressions: **${s.potentialVisualRegressions}**
- Comparison failures: **${s.comparisonFailures}**
- Registry sets: **${s.registryComponentSets}**
- Total pixels compared across all four render conditions: **${s.totalPixelsCompared.toLocaleString()}**
- Differing pixels across all conditions: **${s.differingPixels.toLocaleString()}** (${s.percentagePixelsDiffering}%)
- Maximum channel difference: **${s.maximumChannelDifference}**
- Mean absolute pixel difference: **${s.meanAbsolutePixelDifference}**

## Rendering environment

- Browser: Playwright Chromium ${report.rendering.chromiumVersion} (Playwright ${report.rendering.playwrightVersion})
- Viewport: ${report.rendering.viewport.width}×${report.rendering.viewport.height}; device scale factor ${report.rendering.deviceScaleFactor}
- Method: SVG data URLs rendered through HTMLImageElement into an sRGB Canvas 2D context; paired icons rasterized in the same canvas.
- Backgrounds: light ${report.rendering.backgrounds.light} and dark ${report.rendering.backgrounds.dark}
- Native render size: SVG root width × height; enlarged render: ${report.rendering.enlargementFactor}×
- Conditions per icon: native/light, native/dark, enlarged/light, enlarged/dark
- Minor-difference threshold: no more than ${report.classificationRules.minorDifferencePercentThreshold}% differing pixels per render case and maximum channel delta ${report.classificationRules.minorDifferenceMaxChannelThreshold}.

## Most significant differences

${topDifferences}

## Warnings and special canvases

${s.warnings.length === 0 ? 'None.' : s.warnings.map((item) => `- ${item.asset}: ${item.message}`).join('\n')}

## Failures and unmatched assets

${failures}

## Integrity checks

- Source SVGs unchanged: **${report.integrity.originalsUnmodified ? 'yes' : 'no'}**
- Normalized SVGs unchanged: **${report.integrity.normalizedAssetsUnmodified ? 'yes' : 'no'}**
- Registry unchanged: **${report.integrity.registryUnmodified ? 'yes' : 'no'}**
- Missing normalized outputs: **${s.missingNormalizedAssets.length}**
- Unmatched normalized assets: **${s.unmatchedNormalizedAssets.length}**

## Files

- Machine-readable report: [report.json](./report.json)
- Review gallery: [gallery.html](./gallery.html)
- Per-icon side-by-side previews: [previews/](./previews/)
- Difference images: [differences/](./differences/)
`;
}

async function main() {
  const failures = [];
  const registryContents = await readFile(registryPath, 'utf8');
  const registryHashBefore = sha256(registryContents);
  const registry = JSON.parse(registryContents);
  const registryNames = registryNamesByStyle(registry, failures);
  const sourceFilesByStyle = Object.fromEntries(await Promise.all(styles.map(async (style) => [
    style,
    await findSvgFiles(path.join(sourceRoot, style)),
  ])));
  const normalizedFilesByStyle = Object.fromEntries(await Promise.all(styles.map(async (style) => [
    style,
    await findSvgFiles(path.join(normalizedRoot, style)),
  ])));
  const sourceFiles = styles.flatMap((style) => sourceFilesByStyle[style].map((file) => ({ ...file, style })));
  const normalizedFiles = styles.flatMap((style) => normalizedFilesByStyle[style].map((file) => ({ ...file, style })));
  const sourceByKey = new Map(sourceFiles.map((file) => [`${file.style}/${file.relativePath}`, file]));
  const normalizedByKey = new Map(normalizedFiles.map((file) => [`${file.style}/${file.relativePath}`, file]));
  const sourceHashesBefore = await snapshotHashes(sourceFiles, 'source');
  const normalizedHashesBefore = await snapshotHashes(normalizedFiles, 'normalized');
  const normalizedAssetKeys = new Set(normalizedByKey.keys());
  const sourceAssetKeys = new Set(sourceByKey.keys());
  const missingNormalizedAssets = [...sourceAssetKeys].filter((key) => !normalizedAssetKeys.has(key));
  const unmatchedNormalizedAssets = [...normalizedAssetKeys].filter((key) => !sourceAssetKeys.has(key));
  for (const asset of missingNormalizedAssets) {
    failures.push({ type: 'missing-normalized-asset', path: asset, message: 'No normalized SVG with the same style and relative path' });
  }
  for (const asset of unmatchedNormalizedAssets) {
    failures.push({ type: 'unmatched-normalized-asset', path: asset, message: 'Normalized SVG has no matching original' });
  }

  await mkdir(previewRoot, { recursive: true });
  await mkdir(differenceRoot, { recursive: true });
  const icons = [];
  let browser;
  let page;
  let chromiumVersion = 'unavailable';
  try {
    browser = await chromium.launch({ headless: true });
    chromiumVersion = browser.version();
    const context = await browser.newContext({ viewport, deviceScaleFactor, colorScheme: 'light' });
    page = await context.newPage();
    await page.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>');
  } catch (error) {
    failures.push({ type: 'browser-launch-failure', message: error.message });
  }

  for (const sourceFile of sourceFiles) {
    const asset = `${sourceFile.style}/${sourceFile.relativePath}`;
    const normalizedFile = normalizedByKey.get(asset);
    const filename = safeFileName(asset);
    const basename = path.posix.basename(sourceFile.relativePath, path.posix.extname(sourceFile.relativePath));
    const registryName = registryNames[sourceFile.style].get(normalizedName(basename));
    const icon = {
      asset,
      iconName: registryName ?? basename,
      style: sourceFile.style,
      registryEntryMatched: Boolean(registryName),
      sourceSha256: sourceHashesBefore.get(`source/${asset}`),
      normalizedSha256: normalizedFile ? normalizedHashesBefore.get(`normalized/${asset}`) : null,
      classification: 'comparison failure',
      aggregateMetrics: null,
      renderMetrics: {},
      previewImage: null,
      differenceImages: [],
      failure: null,
    };

    if (!registryName) {
      const failure = {
        type: 'registry-asset-unmatched',
        asset,
        message: 'No registry entry matched this asset basename and style',
      };
      icon.failure = failure;
      failures.push(failure);
    } else if (!normalizedFile) {
      icon.failure = failures.find((failure) => failure.path === asset);
    } else if (!page) {
      icon.failure = {
        type: 'browser-unavailable',
        asset,
        message: 'Chromium did not launch; asset could not be rasterized',
      };
      failures.push(icon.failure);
    } else {
      try {
        const sourceContents = await readFile(sourceFile.absolutePath, 'utf8');
        const normalizedContents = await readFile(normalizedFile.absolutePath, 'utf8');
        const sourceSvg = parseSvg(sourceContents, `source/${asset}`);
        const normalizedSvg = parseSvg(normalizedContents, `normalized/${asset}`);
        icon.rootAttributes = {
          original: sourceSvg.dimensions,
          normalized: normalizedSvg.dimensions,
          equal: JSON.stringify(sourceSvg.dimensions) === JSON.stringify(normalizedSvg.dimensions),
        };
        const rendered = await renderPairs(
          page,
          sourceContents,
          normalizedContents,
          sourceSvg.width,
          sourceSvg.height,
        );
        const decoded = Object.fromEntries(Object.entries(rendered).map(([key, images]) => [
          key,
          {
            original: decodePng(images.original),
            normalized: decodePng(images.normalized),
          },
        ]));
        const caseDimensions = {
          'native-light': [sourceSvg.width, sourceSvg.height],
          'native-dark': [sourceSvg.width, sourceSvg.height],
          'enlarged-light': [sourceSvg.width * enlargementFactor, sourceSvg.height * enlargementFactor],
          'enlarged-dark': [sourceSvg.width * enlargementFactor, sourceSvg.height * enlargementFactor],
        };
        for (const [renderCase, images] of Object.entries(decoded)) {
          const [renderWidth, renderHeight] = caseDimensions[renderCase];
          icon.renderMetrics[renderCase] = compareImages(
            images.original,
            images.normalized,
            renderWidth,
            renderHeight,
          );
          if (icon.renderMetrics[renderCase].differingPixels > 0) {
            const difference = createDifferencePng(
              images.original,
              images.normalized,
              renderWidth,
              renderHeight,
            );
            const relativeDifference = `differences/${sourceFile.style}/${filename}-${renderCase}.png`;
            await writePng(path.join(reportRoot, relativeDifference), difference);
            icon.differenceImages.push({
              renderCase,
              width: renderWidth,
              height: renderHeight,
              path: relativeDifference,
            });
          }
        }
        icon.aggregateMetrics = combineMetrics(icon.renderMetrics);
        icon.classification = classify(icon.renderMetrics);

        const lightPreview = createSideBySidePair(
          decoded['enlarged-light'].original,
          decoded['enlarged-light'].normalized,
        );
        const darkPreview = createSideBySidePair(
          decoded['enlarged-dark'].original,
          decoded['enlarged-dark'].normalized,
        );
        const preview = createSideBySidePreview(lightPreview, darkPreview);
        const relativePreview = `previews/${sourceFile.style}/${filename}.png`;
        await writePng(path.join(reportRoot, relativePreview), preview);
        icon.previewImage = relativePreview;
      } catch (error) {
        icon.failure = {
          type: 'render-or-compare-failure',
          asset,
          message: error instanceof Error ? error.message : String(error),
        };
        failures.push(icon.failure);
      }
    }
    icons.push(icon);
  }

  if (browser) {
    await browser.close();
  }

  const sourceChanges = await verifyHashes(sourceFiles, 'source', sourceHashesBefore);
  const normalizedChanges = await verifyHashes(normalizedFiles, 'normalized', normalizedHashesBefore);
  const registryHashAfter = sha256(await readFile(registryPath));
  const registryUnmodified = registryHashBefore === registryHashAfter;
  if (sourceChanges.length > 0) {
    failures.push({ type: 'source-assets-modified', message: 'Source SVG hashes changed during comparison', changedFiles: sourceChanges });
  }
  if (normalizedChanges.length > 0) {
    failures.push({ type: 'normalized-assets-modified', message: 'Normalized SVG hashes changed during comparison', changedFiles: normalizedChanges });
  }
  if (!registryUnmodified) {
    failures.push({ type: 'registry-modified', message: 'icon-registry.json hash changed during comparison' });
  }

  const exactMatches = icons.filter((icon) => icon.classification === 'exact match').length;
  const minorRenderingDifferences = icons.filter((icon) => icon.classification === 'minor rendering differences').length;
  const potentialVisualRegressions = icons.filter((icon) => icon.classification === 'potential visual regression').length;
  const comparisonFailures = icons.filter((icon) => icon.classification === 'comparison failure').length;
  const successfulMetrics = icons.filter((icon) => icon.aggregateMetrics).map((icon) => icon.aggregateMetrics);
  const totalPixelsCompared = successfulMetrics.reduce((sum, item) => sum + item.totalPixels, 0);
  const differingPixels = successfulMetrics.reduce((sum, item) => sum + item.differingPixels, 0);
  const absoluteChannelDifferenceSum = successfulMetrics.reduce(
    (sum, item) => sum + item.absoluteChannelDifferenceSum,
    0,
  );
  const maximumChannelDifference = Math.max(0, ...successfulMetrics.map((item) => item.maximumChannelDifference));
  const registryComponentSets = new Set(registry.map((entry) => entry.figmaComponentSetId)).size;
  const warnings = [
    ...icons.flatMap((icon) => {
      if (!icon.rootAttributes) {
        return [];
      }
      if (!icon.rootAttributes.equal) {
        return [{
          asset: icon.asset,
          code: 'root-attributes-differ',
          message: 'Original and normalized root dimensions/viewBox differ; both versions were rasterized at the original SVG dimensions.',
          original: icon.rootAttributes.original,
          normalized: icon.rootAttributes.normalized,
        }];
      }
      const { width, height, viewBox } = icon.rootAttributes.original;
      if (width !== '24' || height !== '24' || viewBox !== '0 0 24 24') {
        return [{
          asset: icon.asset,
          code: 'nonstandard-canvas-preserved',
          message: 'Intentional nonstandard canvas was rendered at its original root dimensions.',
          width,
          height,
          viewBox,
        }];
      }
      return [];
    }),
  ];
  const mostSignificantDifferences = icons
    .filter((icon) => icon.aggregateMetrics && icon.aggregateMetrics.differingPixels > 0)
    .sort((left, right) => (
      right.aggregateMetrics.percentagePixelsDiffering - left.aggregateMetrics.percentagePixelsDiffering
      || right.aggregateMetrics.maximumChannelDifference - left.aggregateMetrics.maximumChannelDifference
    ))
    .slice(0, 25)
    .map((icon) => ({
      asset: icon.asset,
      iconName: icon.iconName,
      style: icon.style,
      classification: icon.classification,
      percentagePixelsDiffering: icon.aggregateMetrics.percentagePixelsDiffering,
      differingPixels: icon.aggregateMetrics.differingPixels,
      maximumChannelDifference: icon.aggregateMetrics.maximumChannelDifference,
      meanAbsolutePixelDifference: icon.aggregateMetrics.meanAbsolutePixelDifference,
      differenceImages: icon.differenceImages,
    }));

  const report = {
    reportType: 'ETO SVG raster visual comparison',
    generatedAt: new Date().toISOString(),
    sourceRoot: 'src/assets/icons/svg',
    normalizedRoot: 'src/assets/icons/normalized',
    registry: 'src/assets/icons/icon-registry.json',
    outputRoot: 'reports/svg-raster-comparison',
    rendering: {
      engine: 'Chromium',
      chromiumVersion,
      playwrightVersion: '1.66.0',
      viewport,
      deviceScaleFactor,
      colorSpace: 'sRGB',
      renderMethod: 'Each SVG data URL loaded as an HTMLImageElement and rendered at origin (0,0) to a separate same-origin Canvas 2D canvas; paired PNG pixels compared afterward',
      backgrounds: { light: lightBackground, dark: darkBackground },
      nativeSize: 'SVG root width × height in CSS pixels',
      enlargementFactor,
      conditions: ['native-light', 'native-dark', 'enlarged-light', 'enlarged-dark'],
    },
    classificationRules: {
      exactMatch: 'All compared pixels are identical in all four render cases',
      minorDifference: 'At most 0.1% differing pixels in every render case and maximum channel delta at most 16',
      potentialVisualRegression: 'Any non-exact result that exceeds the minor-difference thresholds',
      comparisonFailure: 'Missing/unmatched asset, invalid SVG, browser/render error, or integrity-check failure',
      minorDifferencePercentThreshold: minorDifferencePercentThreshold,
      minorDifferenceMaxChannelThreshold: minorDifferenceMaxChannelThreshold,
      differingPixelDefinition: 'A pixel differs if any of its RGBA channels differs',
      meanAbsolutePixelDifferenceDefinition: 'Sum of absolute RGBA channel differences divided by pixel count × 4',
    },
    integrity: {
      originalsUnmodified: sourceChanges.length === 0,
      normalizedAssetsUnmodified: normalizedChanges.length === 0,
      registryUnmodified,
      originalSourceHashes: Object.fromEntries(sourceHashesBefore),
      normalizedSourceHashes: Object.fromEntries(normalizedHashesBefore),
      registrySha256Before: registryHashBefore,
      registrySha256After: registryHashAfter,
      sourceChanges,
      normalizedChanges,
    },
    summary: {
      sourceAssets: sourceFiles.length,
      sourceCountsByStyle: Object.fromEntries(styles.map((style) => [style, sourceFilesByStyle[style].length])),
      normalizedAssets: normalizedFiles.length,
      normalizedCountsByStyle: Object.fromEntries(styles.map((style) => [style, normalizedFilesByStyle[style].length])),
      comparedAssets: successfulMetrics.length,
      exactMatches,
      minorRenderingDifferences,
      potentialVisualRegressions,
      comparisonFailures,
      registryComponentSets,
      totalPixelsCompared,
      differingPixels,
      percentagePixelsDiffering: Number((differingPixels / Math.max(totalPixelsCompared, 1) * 100).toFixed(8)),
      maximumChannelDifference,
      meanAbsolutePixelDifference: Number((absoluteChannelDifferenceSum / Math.max(totalPixelsCompared * 4, 1)).toFixed(8)),
      missingNormalizedAssets,
      unmatchedNormalizedAssets,
      warnings,
    },
    failures,
    mostSignificantDifferences,
    icons,
  };

  await writeFile(path.join(reportRoot, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
  await writeFile(path.join(reportRoot, 'gallery.html'), makeGallery(icons, report));
  await writeFile(path.join(reportRoot, 'summary.md'), makeMarkdown(report));

  console.log(`Discovered ${sourceFiles.length} originals and ${normalizedFiles.length} normalized SVGs.`);
  console.log(`Compared ${successfulMetrics.length}: exact=${exactMatches}, minor=${minorRenderingDifferences}, potential=${potentialVisualRegressions}, failures=${comparisonFailures}.`);
  console.log(`Pixels: ${differingPixels.toLocaleString()} differing / ${totalPixelsCompared.toLocaleString()} total; max channel delta=${maximumChannelDifference}.`);
  console.log(`Integrity: originals=${sourceChanges.length === 0}, normalized=${normalizedChanges.length === 0}, registry=${registryUnmodified}.`);
  console.log(`Reports and previews: ${path.relative(repoRoot, reportRoot)}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.stack : error);
  process.exitCode = 1;
});
