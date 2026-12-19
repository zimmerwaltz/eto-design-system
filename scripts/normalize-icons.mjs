import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rename, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMParser } from '@xmldom/xmldom';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const iconRoot = path.join(repoRoot, 'src/assets/icons');
const sourceRoot = path.join(iconRoot, 'svg');
const outputRoot = path.join(iconRoot, 'normalized');
const registryPath = path.join(iconRoot, 'icon-registry.json');
const reportPath = path.join(repoRoot, 'reports/svg-normalization-report.json');
const styles = ['bold', 'mono'];
const svgNamespace = 'http://www.w3.org/2000/svg';
const textElements = new Set(['text', 'tspan', 'textPath', 'style', 'script', 'title', 'desc']);
const normalizationOperations = [
  'remove XML comments',
  'remove SVG metadata elements',
  'format XML with two-space indentation and LF line endings',
];

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function toPosix(value) {
  return value.split(path.sep).join('/');
}

function normalizedName(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

async function findSvgFiles(directory, relativeDirectory = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relativePath = path.join(relativeDirectory, entry.name);
    const absolutePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await findSvgFiles(absolutePath, relativePath));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.svg')) {
      files.push({
        absolutePath,
        relativePath: toPosix(relativePath),
      });
    }
  }

  return files;
}

function parseSvg(xml, label) {
  const errors = [];
  const document = new DOMParser({
    onError(level, message) {
      errors.push({ level, message });
    },
  }).parseFromString(xml, 'image/svg+xml');

  if (errors.length > 0) {
    throw new Error(`${label}: XML parse issues: ${JSON.stringify(errors)}`);
  }

  const root = document.documentElement;
  if (!root || root.localName !== 'svg' || root.namespaceURI !== svgNamespace) {
    throw new Error(`${label}: expected an SVG root element in the SVG namespace`);
  }
  if (document.doctype) {
    throw new Error(`${label}: refusing to normalize a document with a DOCTYPE`);
  }
  for (let index = 0; index < document.childNodes.length; index += 1) {
    if (document.childNodes.item(index).nodeType === 7) {
      throw new Error(`${label}: refusing to normalize a document with a processing instruction`);
    }
  }

  return document;
}

function nodeSignature(node, preserveText = false) {
  if (node.nodeType === 1) {
    const localName = node.localName || node.nodeName;
    if (node.namespaceURI === svgNamespace && localName === 'metadata') {
      return null;
    }

    const attributes = Array.from(node.attributes)
      .map((attribute) => [
        attribute.namespaceURI || '',
        attribute.localName || attribute.name,
        attribute.value,
      ])
      .sort((left, right) => JSON.stringify(left).localeCompare(JSON.stringify(right)));
    const preserveChildText = preserveText || textElements.has(localName);
    const children = [];

    for (let index = 0; index < node.childNodes.length; index += 1) {
      const child = node.childNodes.item(index);
      if (child.nodeType === 8) {
        continue;
      }

      if (child.nodeType === 3 || child.nodeType === 4) {
        if (preserveChildText || child.data.trim() !== '') {
          children.push(['text', child.data]);
        }
        continue;
      }

      const signature = nodeSignature(child, preserveChildText);
      if (signature !== null) {
        children.push(signature);
      }
    }

    return ['element', node.namespaceURI || '', localName, attributes, children];
  }

  if (node.nodeType === 9) {
    return nodeSignature(node.documentElement, preserveText);
  }

  return null;
}

function countNodes(node, predicate) {
  let count = predicate(node) ? 1 : 0;
  for (let index = 0; index < node.childNodes.length; index += 1) {
    count += countNodes(node.childNodes.item(index), predicate);
  }
  return count;
}

function escapeAttribute(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('\r', '&#13;')
    .replaceAll('\n', '&#10;')
    .replaceAll('\t', '&#9;');
}

function escapeText(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function formatElement(element, depth = 0, inline = false) {
  const localName = element.localName || element.nodeName;
  if (element.namespaceURI === svgNamespace && localName === 'metadata') {
    return '';
  }

  const indent = inline ? '' : '  '.repeat(depth);
  const attributes = Array.from(element.attributes)
    .map((attribute) => ` ${attribute.name}="${escapeAttribute(attribute.value)}"`)
    .join('');
  const children = [];

  for (let index = 0; index < element.childNodes.length; index += 1) {
    const child = element.childNodes.item(index);
    if (child.nodeType === 8) {
      continue;
    }
    if (child.nodeType === 1 && child.namespaceURI === svgNamespace && child.localName === 'metadata') {
      continue;
    }
    children.push(child);
  }

  const hasElementChildren = children.some((child) => child.nodeType === 1);
  const hasMeaningfulText = children.some(
    (child) => (child.nodeType === 3 || child.nodeType === 4) && child.data.trim() !== '',
  );
  const hasTextNodes = children.some((child) => child.nodeType === 3 || child.nodeType === 4);
  const preserveText = textElements.has(localName)
    || hasMeaningfulText
    || (!hasElementChildren && hasTextNodes);
  const significantChildren = hasElementChildren && !preserveText
    ? children.filter((child) => (
      child.nodeType !== 3 && child.nodeType !== 4
        ? true
        : child.data.trim() !== ''
    ))
    : children;
  const openingTag = `<${element.tagName}${attributes}`;

  if (significantChildren.length === 0) {
    return `${indent}${openingTag}/>`;
  }

  if (inline || preserveText) {
    const content = significantChildren.map((child) => {
      if (child.nodeType === 1) {
        return formatElement(child, depth, true);
      }
      if (child.nodeType === 3 || child.nodeType === 4) {
        return escapeText(child.data);
      }
      throw new Error(`Unsupported XML node type ${child.nodeType} inside <${localName}>`);
    }).join('');
    return `${indent}${openingTag}>${content}</${element.tagName}>`;
  }

  const content = significantChildren.map((child) => {
    if (child.nodeType !== 1) {
      throw new Error(`Unexpected text node inside element-only <${localName}>`);
    }
    return formatElement(child, depth + 1);
  }).join('\n');
  return `${indent}${openingTag}>\n${content}\n${indent}</${element.tagName}>`;
}

function formatSvg(document) {
  return `${formatElement(document.documentElement)}\n`;
}

function inspectSvg(xml, label) {
  const document = parseSvg(xml, label);
  const root = document.documentElement;
  const ids = [];
  const references = [];
  const externalReferences = [];
  const elements = {};
  const paintAttributes = {};
  const rootAttributes = {
    width: root.getAttribute('width') || null,
    height: root.getAttribute('height') || null,
    viewBox: root.getAttribute('viewBox') || null,
    fill: root.getAttribute('fill') || null,
  };
  const resourceAttributes = new Set(['clip-path', 'mask', 'filter']);

  function visit(element) {
    const localName = element.localName || element.nodeName;
    elements[localName] = (elements[localName] || 0) + 1;

    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.localName || attribute.name;
      const value = attribute.value;

      if (name === 'id') {
        ids.push(value);
      }
      if (['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin'].includes(name)) {
        const key = `${name}=${value}`;
        paintAttributes[key] = (paintAttributes[key] || 0) + 1;
      }
      if (name === 'href' || name === 'src') {
        if (value.startsWith('#')) {
          references.push(value.slice(1));
        } else if (!value.startsWith('data:')) {
          externalReferences.push({ attribute: name, value });
        }
      }
      if (resourceAttributes.has(name)) {
        for (const match of value.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)) {
          const target = match[2];
          if (target.startsWith('#')) {
            references.push(target.slice(1));
          } else {
            externalReferences.push({ attribute: name, value: target });
          }
        }
      }

    }

    for (let index = 0; index < element.childNodes.length; index += 1) {
      const child = element.childNodes.item(index);
      if (child.nodeType === 1) {
        visit(child);
      }
    }
  }

  visit(root);

  const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  const danglingReferences = [...new Set(references.filter((reference) => !ids.includes(reference)))];
  if (duplicateIds.length > 0) {
    throw new Error(`${label}: duplicate SVG IDs: ${duplicateIds.join(', ')}`);
  }
  if (danglingReferences.length > 0) {
    throw new Error(`${label}: unresolved local references: ${danglingReferences.join(', ')}`);
  }

  return {
    document,
    signature: JSON.stringify(nodeSignature(document)),
    rootAttributes,
    elements,
    paintAttributes,
    ids,
    localReferenceCount: references.length,
    externalReferences,
    metadataElements: countNodes(root, (node) => (
      node.nodeType === 1 && node.namespaceURI === svgNamespace && node.localName === 'metadata'
    )),
    comments: countNodes(document, (node) => node.nodeType === 8),
  };
}

async function writeAtomically(destination, contents) {
  await mkdir(path.dirname(destination), { recursive: true });
  const temporaryPath = `${destination}.${process.pid}.tmp`;
  try {
    await writeFile(temporaryPath, contents);
    await rename(temporaryPath, destination);
  } catch (error) {
    try {
      await unlink(temporaryPath);
    } catch (cleanupError) {
      if (cleanupError.code !== 'ENOENT') {
        throw cleanupError;
      }
    }
    throw error;
  }
}

function assertRegistryCoverage(registry, filesByStyle) {
  const registryNamesByStyle = Object.fromEntries(
    styles.map((style) => [style, new Set()]),
  );
  const uniqueNames = new Set();
  const uniqueComponentSetIds = new Set();

  for (const entry of registry) {
    if (uniqueNames.has(entry.name) || uniqueComponentSetIds.has(entry.figmaComponentSetId)) {
      throw new Error(`Duplicate icon registry name or Figma component-set ID: ${entry.name}`);
    }
    uniqueNames.add(entry.name);
    uniqueComponentSetIds.add(entry.figmaComponentSetId);
    for (const style of entry.styles) {
      if (!registryNamesByStyle[style]) {
        throw new Error(`Unsupported style "${style}" in registry entry "${entry.name}"`);
      }
      registryNamesByStyle[style].add(normalizedName(entry.name));
    }
  }

  const registryStyleCounts = {};
  for (const style of styles) {
    const assetNames = new Map();
    for (const file of filesByStyle[style]) {
      const basename = path.posix.basename(file.relativePath, path.posix.extname(file.relativePath));
      const key = normalizedName(basename);
      if (assetNames.has(key)) {
        throw new Error(`Ambiguous ${style} asset names: ${assetNames.get(key)} and ${file.relativePath}`);
      }
      assetNames.set(key, file.relativePath);
    }

    const expected = registryNamesByStyle[style];
    const missing = [...expected].filter((name) => !assetNames.has(name));
    const unregistered = [...assetNames.keys()].filter((name) => !expected.has(name));
    registryStyleCounts[style] = {
      registryEntries: expected.size,
      sourceAssets: filesByStyle[style].length,
      missingAssets: missing,
      unregisteredAssets: unregistered,
    };
    if (missing.length > 0 || unregistered.length > 0 || expected.size !== filesByStyle[style].length) {
      throw new Error(`${style} registry-to-asset reconciliation failed`);
    }
  }

  return {
    componentSets: registry.length,
    uniqueNames: uniqueNames.size,
    uniqueFigmaComponentSetIds: uniqueComponentSetIds.size,
    styleCounts: registryStyleCounts,
  };
}

async function main() {
  const registryContents = await readFile(registryPath, 'utf8');
  const registrySha256 = sha256(registryContents);
  const registry = JSON.parse(registryContents);
  const filesByStyle = Object.fromEntries(
    await Promise.all(styles.map(async (style) => [
      style,
      await findSvgFiles(path.join(sourceRoot, style)),
    ])),
  );
  const allSourceFiles = styles.flatMap((style) => (
    filesByStyle[style].map((file) => ({ ...file, style }))
  ));
  const registryCoverage = assertRegistryCoverage(registry, filesByStyle);
  const expectedOutputPaths = new Set(allSourceFiles.map((file) => `${file.style}/${file.relativePath}`));

  let existingOutputFiles = [];
  try {
    existingOutputFiles = await findSvgFiles(outputRoot);
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error;
    }
  }
  const unexpectedOutputs = existingOutputFiles
    .map((file) => file.relativePath)
    .filter((relativePath) => !expectedOutputPaths.has(relativePath));
  if (unexpectedOutputs.length > 0) {
    throw new Error(`Unexpected files already exist in normalized output: ${unexpectedOutputs.join(', ')}`);
  }

  const records = [];
  const warnings = [];
  const viewBoxCounts = {};
  const dimensionCounts = {};
  const outputPaths = [];

  for (const file of allSourceFiles) {
    const relativeAssetPath = `${file.style}/${file.relativePath}`;
    const sourceContents = await readFile(file.absolutePath, 'utf8');
    const sourceBytes = Buffer.byteLength(sourceContents);
    const source = inspectSvg(sourceContents, `source/${relativeAssetPath}`);
    const formattedContents = formatSvg(source.document);
    const normalized = inspectSvg(formattedContents, `normalized/${relativeAssetPath}`);

    if (source.signature !== normalized.signature) {
      throw new Error(`${relativeAssetPath}: rendering-relevant SVG structure changed during normalization`);
    }
    if (JSON.stringify(source.rootAttributes) !== JSON.stringify(normalized.rootAttributes)) {
      throw new Error(`${relativeAssetPath}: root dimensions or viewBox changed during normalization`);
    }

    const outputPath = path.join(outputRoot, file.style, file.relativePath);
    await writeAtomically(outputPath, formattedContents);
    outputPaths.push(`${file.style}/${file.relativePath}`);

    const rootDimensions = source.rootAttributes;
    const canvasKey = `${rootDimensions.width ?? '<missing>'}x${rootDimensions.height ?? '<missing>'}`;
    const viewBoxKey = rootDimensions.viewBox ?? '<missing>';
    dimensionCounts[canvasKey] = (dimensionCounts[canvasKey] || 0) + 1;
    viewBoxCounts[viewBoxKey] = (viewBoxCounts[viewBoxKey] || 0) + 1;

    const assetWarnings = [];
    if (
      rootDimensions.viewBox !== '0 0 24 24'
      || rootDimensions.width !== '24'
      || rootDimensions.height !== '24'
    ) {
      assetWarnings.push({
        code: 'nonstandard-canvas-preserved',
        width: rootDimensions.width,
        height: rootDimensions.height,
        viewBox: rootDimensions.viewBox,
      });
      warnings.push({ asset: relativeAssetPath, ...assetWarnings.at(-1) });
    }
    if (source.externalReferences.length > 0) {
      assetWarnings.push({
        code: 'external-reference-preserved',
        references: source.externalReferences,
      });
      warnings.push({ asset: relativeAssetPath, ...assetWarnings.at(-1) });
    }

    const transformationsApplied = [];
    if (source.comments > normalized.comments) {
      transformationsApplied.push({
        name: 'removeComments',
        removed: source.comments - normalized.comments,
      });
    }
    if (source.metadataElements > normalized.metadataElements) {
      transformationsApplied.push({
        name: 'removeMetadata',
        removed: source.metadataElements - normalized.metadataElements,
      });
    }
    if (sourceContents !== formattedContents) {
      transformationsApplied.push({ name: 'deterministic-xml-formatting' });
    }

    records.push({
      asset: relativeAssetPath,
      sourceSha256: sha256(sourceContents),
      normalizedSha256: sha256(formattedContents),
      sourceBytes,
      normalizedBytes: Buffer.byteLength(formattedContents),
      transformationsConfigured: normalizationOperations,
      transformationsApplied,
      xmlWellFormed: true,
      renderingRelevantStructureEquivalent: true,
      rootAttributesPreserved: true,
      pathGeometryAndAllOtherAttributesPreserved: true,
      idsAndLocalReferencesPreserved: true,
      skipped: false,
      warnings: assetWarnings,
    });
  }

  const actualOutputs = await findSvgFiles(outputRoot);
  const actualOutputPaths = actualOutputs.map((file) => file.relativePath).sort();
  const missingOutputs = [...expectedOutputPaths].filter((relativePath) => !actualOutputPaths.includes(relativePath));
  const extraOutputs = actualOutputPaths.filter((relativePath) => !expectedOutputPaths.has(relativePath));
  if (missingOutputs.length > 0 || extraOutputs.length > 0 || outputPaths.length !== allSourceFiles.length) {
    throw new Error(`Output reconciliation failed: missing=${missingOutputs.length}, extra=${extraOutputs.length}`);
  }

  const registryAfter = await readFile(registryPath, 'utf8');
  if (sha256(registryAfter) !== registrySha256) {
    throw new Error('icon-registry.json changed while the normalization pipeline was running');
  }

  const report = {
    reportType: 'ETO SVG normalization and before/after validation',
    generatedAt: new Date().toISOString(),
    sourceRoot: 'src/assets/icons/svg',
    outputRoot: 'src/assets/icons/normalized',
    registry: 'src/assets/icons/icon-registry.json',
    tools: {
      node: process.version,
      xmlParser: '@xmldom/xmldom 0.9.12',
    },
    normalization: {
      operations: normalizationOperations,
      formatting: { pretty: true, indent: 2, lineEndings: 'LF' },
      noPathDataConversion: true,
      noShapeConversion: true,
      noViewBoxOrDimensionChanges: true,
      noFillOrStrokeConversion: true,
      noIdCleanup: true,
    },
    summary: {
      sourceAssets: allSourceFiles.length,
      normalizedAssets: actualOutputs.length,
      countsByStyle: Object.fromEntries(styles.map((style) => [
        style,
        { source: filesByStyle[style].length, normalized: filesByStyle[style].length },
      ])),
      registryCoverage,
      xmlWellFormed: records.filter((record) => record.xmlWellFormed).length,
      renderingRelevantStructureEquivalent: records.filter((record) => record.renderingRelevantStructureEquivalent).length,
      rootAttributesPreserved: records.filter((record) => record.rootAttributesPreserved).length,
      pathGeometryAndAllOtherAttributesPreserved: records.filter((record) => record.pathGeometryAndAllOtherAttributesPreserved).length,
      missingOutputs,
      extraOutputs,
      viewBoxDistribution: viewBoxCounts,
      rootDimensionDistribution: dimensionCounts,
      warnings,
      skippedAssets: [],
      visualValidationMethod: 'XML DOM equivalence after ignoring formatting whitespace and non-rendering comments/metadata; no raster pixel diff performed',
      registrySha256,
    },
    assets: records,
  };
  await writeAtomically(reportPath, `${JSON.stringify(report, null, 2)}\n`);

  console.log(`Normalized ${records.length} SVG assets into ${path.relative(repoRoot, outputRoot)}.`);
  console.log(`Validated ${report.summary.xmlWellFormed} XML files and ${report.summary.renderingRelevantStructureEquivalent} rendering-relevant DOMs.`);
  console.log(`Registry mapping: ${registryCoverage.componentSets} component sets; ${records.length} assets reconciled.`);
  console.log(`Warnings: ${warnings.length}; skipped: 0. Report: ${path.relative(repoRoot, reportPath)}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
