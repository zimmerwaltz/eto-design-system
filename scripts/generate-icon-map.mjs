import { mkdir, readFile, readdir, rename, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMParser } from '@xmldom/xmldom';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const iconRoot = path.join(repoRoot, 'src/assets/icons');
const registryPath = path.join(iconRoot, 'icon-registry.json');
const normalizedRoot = path.join(iconRoot, 'normalized');
const outputPath = path.join(repoRoot, 'src/data/icon-map.generated.ts');
const styles = ['bold', 'mono'];
const svgNamespace = 'http://www.w3.org/2000/svg';

function normalizedName(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function toPosix(value) {
  return value.split(path.sep).join('/');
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
      files.push({ absolutePath, relativePath: toPosix(relativePath) });
    }
  }

  return files.sort((left, right) => left.relativePath.localeCompare(right.relativePath));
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
    throw new Error(`${label}: DOCTYPE is not supported`);
  }
  for (let index = 0; index < document.childNodes.length; index += 1) {
    if (document.childNodes.item(index).nodeType === 7) {
      throw new Error(`${label}: processing instructions are not supported`);
    }
  }
  if (!root.hasAttribute('viewBox') || root.getAttribute('viewBox').trim() === '') {
    throw new Error(`${label}: an SVG viewBox is required`);
  }

  return document;
}

function parseInlineStyle(value, label) {
  const declarations = {};
  for (const declaration of value.split(';')) {
    const separator = declaration.indexOf(':');
    if (separator < 0) {
      if (declaration.trim() !== '') {
        throw new Error(`${label}: invalid inline style declaration "${declaration}"`);
      }
      continue;
    }

    const property = declaration.slice(0, separator).trim();
    const propertyValue = declaration.slice(separator + 1).trim();
    if (property === '' || propertyValue === '') {
      throw new Error(`${label}: invalid inline style declaration "${declaration}"`);
    }
    const reactProperty = property.replace(/-([a-z])/g, (_, character) => character.toUpperCase());
    if (Object.hasOwn(declarations, reactProperty)) {
      throw new Error(`${label}: duplicate inline style property "${property}"`);
    }
    declarations[reactProperty] = propertyValue;
  }
  return declarations;
}

function toNode(node, label) {
  if (node.nodeType === 1) {
    const attributes = {};
    for (const attribute of Array.from(node.attributes)) {
      attributes[attribute.name] = attribute.name === 'style'
        ? parseInlineStyle(attribute.value, label)
        : attribute.value;
    }

    const children = [];
    for (let index = 0; index < node.childNodes.length; index += 1) {
      const child = node.childNodes.item(index);
      if (child.nodeType === 1 || child.nodeType === 3 || child.nodeType === 4) {
        children.push(toNode(child, label));
      } else if (child.nodeType !== 8) {
        throw new Error(`${label}: unsupported XML node type ${child.nodeType}`);
      }
    }

    return {
      tagName: node.tagName,
      attributes,
      children,
    };
  }

  if (node.nodeType === 3 || node.nodeType === 4) {
    return node.data;
  }

  throw new Error(`${label}: cannot convert XML node type ${node.nodeType}`);
}

function inspectSvg(xml, label, assetPath) {
  const document = parseSvg(xml, label);
  const root = document.documentElement;
  const ids = new Set();
  const references = [];

  function addReference(value) {
    if (value.startsWith('#')) {
      references.push(value.slice(1));
    } else if (!value.startsWith('data:')) {
      throw new Error(`${label}: external SVG reference is not supported: ${value}`);
    }
  }

  function visit(element) {
    const localName = element.localName || element.nodeName;
    if (localName === 'script' || localName === 'foreignObject') {
      throw new Error(`${label}: unsupported active SVG element <${localName}>`);
    }

    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.localName || attribute.name;
      const value = attribute.value;

      if (/^on/i.test(name)) {
        throw new Error(`${label}: event handler attribute "${name}" is not supported`);
      }
      if (name === 'id') {
        if (ids.has(value)) {
          throw new Error(`${label}: duplicate SVG ID "${value}"`);
        }
        ids.add(value);
      }
      if (name === 'href' || name === 'src') {
        addReference(value);
      }
      for (const match of value.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)) {
        addReference(match[2].trim());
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

  const danglingReferences = [...new Set(references.filter((reference) => !ids.has(reference)))];
  if (danglingReferences.length > 0) {
    throw new Error(`${label}: unresolved local references: ${danglingReferences.join(', ')}`);
  }

  const rootAttributes = {};
  for (const attribute of Array.from(root.attributes)) {
    if (!['width', 'height', 'viewBox'].includes(attribute.name)) {
      rootAttributes[attribute.name] = attribute.name === 'style'
        ? parseInlineStyle(attribute.value, label)
        : attribute.value;
    }
  }

  const children = [];
  for (let index = 0; index < root.childNodes.length; index += 1) {
    const child = root.childNodes.item(index);
    if (child.nodeType === 1 || child.nodeType === 3 || child.nodeType === 4) {
      children.push(toNode(child, label));
    } else if (child.nodeType !== 8) {
      throw new Error(`${label}: unsupported XML node type ${child.nodeType}`);
    }
  }

  return {
    assetPath,
    viewBox: root.getAttribute('viewBox'),
    ...(root.hasAttribute('width') ? { width: root.getAttribute('width') } : {}),
    ...(root.hasAttribute('height') ? { height: root.getAttribute('height') } : {}),
    rootAttributes,
    children,
  };
}

function buildAssetIndex(files, style) {
  const index = new Map();
  for (const file of files) {
    const basename = path.posix.basename(file.relativePath, path.posix.extname(file.relativePath));
    const key = normalizedName(basename);
    if (index.has(key)) {
      throw new Error(
        `Ambiguous ${style} asset names: ${index.get(key).relativePath} and ${file.relativePath}`,
      );
    }
    index.set(key, file);
  }
  return index;
}

function validateRegistry(registry) {
  if (!Array.isArray(registry)) {
    throw new Error('The icon registry must be an array');
  }

  const names = new Set();
  for (const entry of registry) {
    if (!entry || typeof entry.name !== 'string' || entry.name.trim() === '') {
      throw new Error('Every registry entry must have a non-empty name');
    }
    if (names.has(entry.name)) {
      throw new Error(`Duplicate icon registry name: ${entry.name}`);
    }
    names.add(entry.name);

    if (!Array.isArray(entry.styles) || entry.styles.length === 0) {
      throw new Error(`Registry entry "${entry.name}" must declare at least one style`);
    }
    if (new Set(entry.styles).size !== entry.styles.length) {
      throw new Error(`Registry entry "${entry.name}" declares a style more than once`);
    }
    for (const style of entry.styles) {
      if (!styles.includes(style)) {
        throw new Error(`Unsupported style "${style}" in registry entry "${entry.name}"`);
      }
    }
  }

  return names;
}

function createGeneratedSource(registry, mappedAssets) {
  const entries = [...registry].sort((left, right) => (
    left.name < right.name ? -1 : left.name > right.name ? 1 : 0
  ));
  const lines = [
    '// Generated by scripts/generate-icon-map.mjs. Do not edit directly.',
    '',
    'export type IconMapVariant = "bold" | "mono";',
    '',
    'export type IconMapAttribute = string | Readonly<Record<string, string>>;',
    '',
    'export type IconMapNode = string | {',
    '  readonly tagName: string;',
    '  readonly attributes: Readonly<Record<string, IconMapAttribute>>;',
    '  readonly children: readonly IconMapNode[];',
    '};',
    '',
    'export type IconMapAsset = {',
    '  readonly assetPath: string;',
    '  readonly viewBox: string;',
    '  readonly width?: string;',
    '  readonly height?: string;',
    '  readonly rootAttributes: Readonly<Record<string, IconMapAttribute>>;',
    '  readonly children: readonly IconMapNode[];',
    '};',
    '',
  ];

  lines.push('export type IconName =');
  for (const entry of entries) {
    lines.push(`  | ${JSON.stringify(entry.name)}`);
  }
  lines.push(
    '  ;',
    '',
    'export const iconMap: Readonly<Record<IconName, Partial<Record<IconMapVariant, IconMapAsset>>>> = {',
  );

  for (const entry of entries) {
    lines.push(`  [${JSON.stringify(entry.name)}]: {`);
    for (const style of styles) {
      const asset = mappedAssets.get(entry.name)?.[style];
      if (!asset) {
        continue;
      }

      lines.push(`    ${style}: {`);
      lines.push(`      assetPath: ${JSON.stringify(asset.assetPath)},`);
      lines.push(`      viewBox: ${JSON.stringify(asset.viewBox)},`);
      if (asset.width !== undefined) {
        lines.push(`      width: ${JSON.stringify(asset.width)},`);
      }
      if (asset.height !== undefined) {
        lines.push(`      height: ${JSON.stringify(asset.height)},`);
      }
      lines.push(`      rootAttributes: ${JSON.stringify(asset.rootAttributes)},`);
      lines.push(`      children: ${JSON.stringify(asset.children)},`);
      lines.push('    },');
    }
    lines.push('  },');
  }

  lines.push(
    '};',
    '',
  );
  return lines.join('\n');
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

async function main() {
  const registry = JSON.parse(await readFile(registryPath, 'utf8'));
  const registryNames = validateRegistry(registry);
  const filesByStyle = Object.fromEntries(await Promise.all(styles.map(async (style) => [
    style,
    await findSvgFiles(path.join(normalizedRoot, style)),
  ])));
  const assetIndexes = Object.fromEntries(styles.map((style) => [
    style,
    buildAssetIndex(filesByStyle[style], style),
  ]));
  const expectedNamesByStyle = Object.fromEntries(styles.map((style) => [style, new Set()]));
  const mappedAssets = new Map();

  for (const entry of registry) {
    const variants = {};
    for (const style of entry.styles) {
      const key = normalizedName(entry.name);
      expectedNamesByStyle[style].add(key);
      const file = assetIndexes[style].get(key);
      if (!file) {
        throw new Error(`Missing normalized ${style} asset for registry icon "${entry.name}"`);
      }

      const assetPath = `${style}/${file.relativePath}`;
      const xml = await readFile(file.absolutePath, 'utf8');
      variants[style] = inspectSvg(xml, `normalized/${assetPath}`, assetPath);
    }
    mappedAssets.set(entry.name, variants);
  }

  for (const style of styles) {
    const expected = expectedNamesByStyle[style];
    const actual = assetIndexes[style];
    const unregistered = [...actual.keys()].filter((name) => !expected.has(name));
    const missing = [...expected].filter((name) => !actual.has(name));
    if (unregistered.length > 0 || missing.length > 0 || expected.size !== actual.size) {
      throw new Error(
        `${style} registry-to-asset reconciliation failed: `
        + `missing=${JSON.stringify(missing)}, unregistered=${JSON.stringify(unregistered)}`,
      );
    }
  }

  if (mappedAssets.size !== registryNames.size) {
    throw new Error('Generated icon mapping count does not match the registry');
  }

  await writeAtomically(outputPath, createGeneratedSource(registry, mappedAssets));

  const styleCounts = Object.fromEntries(styles.map((style) => [
    style,
    filesByStyle[style].length,
  ]));
  console.log(
    `Generated ${path.relative(repoRoot, outputPath)}: `
    + `${registry.length} icons, ${Object.values(styleCounts).reduce((sum, count) => sum + count, 0)} variants `
    + `(${styles.map((style) => `${style} ${styleCounts[style]}`).join(', ')}).`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
