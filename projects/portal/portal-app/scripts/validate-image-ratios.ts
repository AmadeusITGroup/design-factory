import { readFile } from 'fs/promises';
import { basename, dirname, extname, join, relative, sep } from 'path';
import { glob } from 'glob';

interface ImageDimensions {
  width: number;
  height: number;
}

interface ValidationIssue {
  file: string;
  line?: number;
  message: string;
}

interface ValidationResult {
  checked: number;
  issues: ValidationIssue[];
}

const PORTAL_ROOT = join(import.meta.dirname, '..');
const PAGES_ROOT = join(PORTAL_ROOT, 'pages');
const IMAGES_ROOT = join(PORTAL_ROOT, 'assets/img');
const COMPONENT_OVERVIEW_IMAGES_ROOT = join(IMAGES_ROOT, 'components/overview');
const MARKDOWN_GLOB = join(PAGES_ROOT, '**/*.md');
const IMAGE_GLOB = join(IMAGES_ROOT, '**/*');
const COMPONENT_OVERVIEW_IMAGE_GLOB = join(COMPONENT_OVERVIEW_IMAGES_ROOT, '**/*');
const COMPONENT_OVERVIEW_IMAGE_DIMENSIONS: ImageDimensions = { width: 850, height: 476 };
const COMPONENT_OVERVIEW_IMAGE_RATIO_EXCEPTIONS = new Set(['header.webp', 'header-lg.webp']);
const SUPPORTED_IMAGE_EXTENSIONS = new Set(['.gif', '.jpeg', '.jpg', '.png', '.svg', '.webp']);
const dimensionCache = new Map<string, ImageDimensions>();

function parseAttributes(tag: string) {
  const attributes = new Map<string, string>();
  const attributeRegex = /([:@\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let match: RegExpExecArray | null;

  while ((match = attributeRegex.exec(tag))) {
    attributes.set(match[1].toLowerCase(), match[2] ?? match[3] ?? '');
  }

  return attributes;
}

function parsePositiveInteger(value: string | undefined) {
  if (!value || !/^\d+$/.test(value)) {
    return undefined;
  }
  const parsedValue = Number(value);
  return parsedValue > 0 ? parsedValue : undefined;
}

function hasMatchingAspectRatio(declaredWidth: number, declaredHeight: number, dimensions: ImageDimensions) {
  const expectedHeight = (dimensions.width * declaredHeight) / declaredWidth;
  const expectedWidth = (dimensions.height * declaredWidth) / declaredHeight;
  return Math.abs(dimensions.height - expectedHeight) <= 1 || Math.abs(dimensions.width - expectedWidth) <= 1;
}

function lineAt(content: string, index: number) {
  return (content.slice(0, index).match(/\n/g)?.length ?? 0) + 1;
}

function resolveImageUrl(rawUrl: string | undefined, sourceFile: string, line: number, issues: ValidationIssue[]) {
  if (!rawUrl) {
    issues.push({ file: sourceFile, line, message: 'Missing image URL.' });
    return undefined;
  }

  const cleanUrl = rawUrl.split(/[?#]/, 1)[0];
  if (/^[a-z][a-z\d+.-]*:/i.test(cleanUrl) || cleanUrl.startsWith('//')) {
    issues.push({ file: sourceFile, line, message: `External image URL '${rawUrl}' cannot be validated.` });
    return undefined;
  }

  let normalizedUrl = cleanUrl;
  while (normalizedUrl.startsWith('./')) {
    normalizedUrl = normalizedUrl.slice(2);
  }
  while (normalizedUrl.startsWith('/')) {
    normalizedUrl = normalizedUrl.slice(1);
  }

  const imagePathIndex = normalizedUrl.indexOf('assets/img/');
  if (imagePathIndex === -1) {
    issues.push({ file: sourceFile, line, message: `Image URL '${rawUrl}' is not under assets/img.` });
    return undefined;
  }

  const resolvedPath = join(PORTAL_ROOT, normalizedUrl.slice(imagePathIndex));
  if (!resolvedPath.startsWith(IMAGES_ROOT + sep)) {
    issues.push({ file: sourceFile, line, message: `Image URL '${rawUrl}' resolves outside assets/img.` });
    return undefined;
  }

  return resolvedPath;
}

function readPngDimensions(buffer: Buffer): ImageDimensions {
  const pngSignature = '89504e470d0a1a0a';
  if (
    buffer.length < 24 ||
    buffer.subarray(0, 8).toString('hex') !== pngSignature ||
    buffer.toString('ascii', 12, 16) !== 'IHDR'
  ) {
    throw new Error('Invalid PNG image.');
  }

  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function readGifDimensions(buffer: Buffer): ImageDimensions {
  if (buffer.length < 10 || !['GIF87a', 'GIF89a'].includes(buffer.toString('ascii', 0, 6))) {
    throw new Error('Invalid GIF image.');
  }

  return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
}

function readJpegDimensions(buffer: Buffer): ImageDimensions {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    throw new Error('Invalid JPEG image.');
  }

  let offset = 2;
  while (offset < buffer.length) {
    while (buffer[offset] === 0xff) {
      offset += 1;
    }

    const marker = buffer[offset];
    offset += 1;

    if (marker === 0xd9 || marker === 0xda) {
      break;
    }
    if (offset + 2 > buffer.length) {
      break;
    }

    const segmentLength = buffer.readUInt16BE(offset);
    const dataStart = offset + 2;
    if (segmentLength < 2 || dataStart + segmentLength - 2 > buffer.length) {
      break;
    }

    if (
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    ) {
      return { width: buffer.readUInt16BE(dataStart + 3), height: buffer.readUInt16BE(dataStart + 1) };
    }

    offset += segmentLength;
  }

  throw new Error('JPEG dimensions not found.');
}

function readUint24LE(buffer: Buffer, offset: number) {
  return buffer[offset] + (buffer[offset + 1] << 8) + (buffer[offset + 2] << 16);
}

function readWebpDimensions(buffer: Buffer): ImageDimensions {
  if (buffer.length < 30 || buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error('Invalid WebP image.');
  }

  let offset = 12;
  while (offset + 8 <= buffer.length) {
    const chunkType = buffer.toString('ascii', offset, offset + 4);
    const chunkSize = buffer.readUInt32LE(offset + 4);
    const dataStart = offset + 8;

    if (dataStart + chunkSize > buffer.length) {
      break;
    }

    if (chunkType === 'VP8X') {
      if (chunkSize < 10) {
        throw new Error('Invalid VP8X WebP image.');
      }
      return { width: readUint24LE(buffer, dataStart + 4) + 1, height: readUint24LE(buffer, dataStart + 7) + 1 };
    }

    if (chunkType === 'VP8L') {
      if (chunkSize < 5 || buffer[dataStart] !== 0x2f) {
        throw new Error('Invalid VP8L WebP image.');
      }
      const bits = buffer.readUInt32LE(dataStart + 1);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }

    if (chunkType === 'VP8 ') {
      if (
        chunkSize < 10 ||
        buffer[dataStart + 3] !== 0x9d ||
        buffer[dataStart + 4] !== 0x01 ||
        buffer[dataStart + 5] !== 0x2a
      ) {
        throw new Error('Invalid VP8 WebP image.');
      }
      return {
        width: buffer.readUInt16LE(dataStart + 6) & 0x3fff,
        height: buffer.readUInt16LE(dataStart + 8) & 0x3fff
      };
    }

    offset = dataStart + chunkSize + (chunkSize % 2);
  }

  throw new Error('WebP dimensions not found.');
}

function parseSvgLength(value: string | undefined) {
  const match = value?.trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/i);
  return match ? Number(match[1]) : undefined;
}

function readSvgDimensions(svg: string): ImageDimensions {
  const svgTag = svg.match(/<svg\b[^>]*>/i)?.[0];
  if (!svgTag) {
    throw new Error('Invalid SVG image.');
  }

  const attributes = parseAttributes(svgTag);
  const width = parseSvgLength(attributes.get('width'));
  const height = parseSvgLength(attributes.get('height'));
  if (width && height) {
    return { width, height };
  }

  const viewBox = attributes
    .get('viewbox')
    ?.trim()
    .split(/[\s,]+/)
    .map(Number);
  if (viewBox?.length === 4 && viewBox.every((value) => Number.isFinite(value)) && viewBox[2] > 0 && viewBox[3] > 0) {
    return { width: viewBox[2], height: viewBox[3] };
  }

  throw new Error('SVG dimensions not found.');
}

async function readImageDimensions(file: string): Promise<ImageDimensions> {
  const cachedDimensions = dimensionCache.get(file);
  if (cachedDimensions) {
    return cachedDimensions;
  }

  const extension = extname(file).toLowerCase();
  const buffer = await readFile(file);
  let dimensions: ImageDimensions;

  if (extension === '.webp') {
    dimensions = readWebpDimensions(buffer);
  } else if (extension === '.gif') {
    dimensions = readGifDimensions(buffer);
  } else if (extension === '.png') {
    dimensions = readPngDimensions(buffer);
  } else if (extension === '.jpg' || extension === '.jpeg') {
    dimensions = readJpegDimensions(buffer);
  } else if (extension === '.svg') {
    dimensions = readSvgDimensions(buffer.toString('utf8'));
  } else {
    throw new Error(`Unsupported image extension '${extension}'.`);
  }

  dimensionCache.set(file, dimensions);
  return dimensions;
}

async function validateMarkdownImages(): Promise<ValidationResult> {
  const issues: ValidationIssue[] = [];
  let checked = 0;

  for (const file of (await glob(MARKDOWN_GLOB, { absolute: true })).sort()) {
    const content = await readFile(file, 'utf8');
    const imageTagRegex = /<df-md-img\b[^>]*>/g;
    let match: RegExpExecArray | null;

    while ((match = imageTagRegex.exec(content))) {
      checked += 1;
      const line = lineAt(content, match.index);
      const attributes = parseAttributes(match[0]);
      const declaredWidth = parsePositiveInteger(attributes.get('widthpx') ?? attributes.get('width'));
      const declaredHeight = parsePositiveInteger(attributes.get('heightpx') ?? attributes.get('height'));

      if (!declaredWidth || !declaredHeight) {
        issues.push({ file, line, message: 'Missing or invalid widthpx/heightpx values.' });
        continue;
      }

      for (const attributeName of ['url', 'darkurl']) {
        const imageFile = resolveImageUrl(attributes.get(attributeName), file, line, issues);
        if (!imageFile) {
          continue;
        }

        try {
          const dimensions = await readImageDimensions(imageFile);
          if (!hasMatchingAspectRatio(declaredWidth, declaredHeight, dimensions)) {
            issues.push({
              file,
              line,
              message: `${attributeName} '${attributes.get(attributeName)}' is ${dimensions.width}x${dimensions.height}, but the tag declares ${declaredWidth}x${declaredHeight}.`
            });
          }
        } catch (error) {
          issues.push({
            file,
            line,
            message: `${attributeName} '${attributes.get(attributeName)}' cannot be read: ${(error as Error).message}`
          });
        }
      }
    }
  }

  return { checked, issues };
}

function getLightImageCandidate(darkImage: string, imageFiles: Set<string>) {
  const directory = dirname(darkImage);
  const extension = extname(darkImage);
  const fBasename = basename(darkImage, extension);
  const darkSuffix = fBasename.endsWith('_dark') ? '_dark' : fBasename.endsWith('-dark') ? '-dark' : undefined;

  if (!darkSuffix) {
    return undefined;
  }

  const baseName = fBasename.slice(0, -darkSuffix.length);
  const candidates = [
    join(directory, `${baseName}${extension}`),
    join(directory, `${baseName}_light${extension}`),
    join(directory, `${baseName}-light${extension}`)
  ];

  return candidates.find((candidate) => imageFiles.has(candidate));
}

async function validateDarkImagePairs(): Promise<ValidationResult> {
  const issues: ValidationIssue[] = [];
  const imageFiles = (await glob(IMAGE_GLOB, { absolute: true, nodir: true }))
    .filter((file) => SUPPORTED_IMAGE_EXTENSIONS.has(extname(file).toLowerCase()))
    .sort();
  const imageFileSet = new Set(imageFiles);
  let checked = 0;

  for (const darkImageFile of imageFiles) {
    const lightImageFile = getLightImageCandidate(darkImageFile, imageFileSet);
    if (!lightImageFile) {
      continue;
    }

    checked += 1;
    try {
      const [lightDimensions, darkDimensions] = await Promise.all([
        readImageDimensions(lightImageFile),
        readImageDimensions(darkImageFile)
      ]);
      if (lightDimensions.width !== darkDimensions.width || lightDimensions.height !== darkDimensions.height) {
        issues.push({
          file: darkImageFile,
          message: `Dark image is ${darkDimensions.width}x${darkDimensions.height}, but ${relative('.', lightImageFile)} is ${lightDimensions.width}x${lightDimensions.height}.`
        });
      }
    } catch (error) {
      issues.push({ file: darkImageFile, message: `Dark image pair cannot be read: ${(error as Error).message}` });
    }
  }

  return { checked, issues };
}

async function validateComponentOverviewImages(): Promise<ValidationResult> {
  const issues: ValidationIssue[] = [];
  const imageFiles = (await glob(COMPONENT_OVERVIEW_IMAGE_GLOB, { absolute: true, nodir: true }))
    .filter((file) => SUPPORTED_IMAGE_EXTENSIONS.has(extname(file).toLowerCase()))
    .filter((file) => !COMPONENT_OVERVIEW_IMAGE_RATIO_EXCEPTIONS.has(basename(file)))
    .sort();

  for (const imageFile of imageFiles) {
    try {
      const dimensions = await readImageDimensions(imageFile);
      if (
        !hasMatchingAspectRatio(
          COMPONENT_OVERVIEW_IMAGE_DIMENSIONS.width,
          COMPONENT_OVERVIEW_IMAGE_DIMENSIONS.height,
          dimensions
        )
      ) {
        issues.push({
          file: imageFile,
          message: `Image is ${dimensions.width}x${dimensions.height}, but expected the ${COMPONENT_OVERVIEW_IMAGE_DIMENSIONS.width}/${COMPONENT_OVERVIEW_IMAGE_DIMENSIONS.height} aspect ratio.`
        });
      }
    } catch (error) {
      issues.push({ file: imageFile, message: `Image cannot be read: ${(error as Error).message}` });
    }
  }

  return { checked: imageFiles.length, issues };
}

function printIssues(issues: ValidationIssue[]) {
  for (const issue of issues) {
    const location = issue.line ? `${relative('.', issue.file)}:${issue.line}` : relative('.', issue.file);
    console.error(`- ${location}: ${issue.message}`);
  }
}

async function main() {
  const [markdownResult, darkPairResult, componentOverviewResult] = await Promise.all([
    validateMarkdownImages(),
    validateDarkImagePairs(),
    validateComponentOverviewImages()
  ]);
  const issues = [...markdownResult.issues, ...darkPairResult.issues, ...componentOverviewResult.issues];

  if (issues.length > 0) {
    console.error(`Image ratio validation failed with ${issues.length} issue(s):`);
    printIssues(issues);
    process.exitCode = 1;
    return;
  }

  console.log(
    `Validated ${markdownResult.checked} <df-md-img> usage(s), ${darkPairResult.checked} dark image pair(s), and ${componentOverviewResult.checked} component overview image(s) under ${relative('.', PORTAL_ROOT)}.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
