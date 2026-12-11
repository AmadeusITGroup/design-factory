import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import {
  COMPONENT_SNAPSHOT_ROOT,
  isPng,
  PORTAL_SNAPSHOT_ROOT,
  readBaseImage,
  runGit,
  SNAPSHOT_ROOTS
} from './snapshot-utils.js';

const DEFAULT_BASE = 'HEAD';
const DEFAULT_OUTPUT = 'snapshot-report';
const DEFAULT_THRESHOLD = 0;
const REPORT_FILENAME = 'snapshot-report.html';
const REPORT_MARKER = '.snapshot-report';
const STATUS_LABELS = {
  added: 'Added',
  copied: 'Copied',
  deleted: 'Deleted',
  modified: 'Modified',
  renamed: 'Renamed'
};

export function parseArgs(args) {
  const options = {
    base: DEFAULT_BASE,
    output: DEFAULT_OUTPUT,
    threshold: DEFAULT_THRESHOLD,
    help: false
  };

  for (let index = 0; index < args.length; index++) {
    const argument = args[index];
    const [flag, inlineValue] = argument.split('=', 2);

    if (flag === '--help' || flag === '-h') {
      options.help = true;
      continue;
    }

    if (!['--base', '--output', '--threshold'].includes(flag)) {
      throw new Error(`Unknown argument: ${argument}`);
    }

    const value = inlineValue ?? args[++index];
    if (value === undefined || value === '') {
      throw new Error(`Missing value for ${flag}`);
    }

    if (flag === '--base') options.base = value;
    if (flag === '--output') options.output = value;
    if (flag === '--threshold') {
      const threshold = Number(value);
      if (!Number.isFinite(threshold) || threshold < 0 || threshold > 1) {
        throw new Error('--threshold must be a number between 0 and 1');
      }
      options.threshold = threshold;
    }
  }

  return options;
}

export function parseNameStatus(output) {
  const fields = output.split('\0');
  if (fields.at(-1) === '') fields.pop();

  const changes = [];
  for (let index = 0; index < fields.length;) {
    const gitStatus = fields[index++];
    const statusCode = gitStatus[0];

    if (statusCode === 'R' || statusCode === 'C') {
      const oldPath = fields[index++];
      const newPath = fields[index++];
      changes.push({
        status: statusCode === 'R' ? 'renamed' : 'copied',
        oldPath,
        newPath
      });
      continue;
    }

    const filePath = fields[index++];
    const status = {
      A: 'added',
      D: 'deleted',
      M: 'modified'
    }[statusCode];

    if (!status) throw new Error(`Unsupported Git status: ${gitStatus}`);
    changes.push({
      status,
      oldPath: status === 'added' ? null : filePath,
      newPath: status === 'deleted' ? null : filePath
    });
  }

  return changes;
}

function findRepoRoot() {
  return runGit(process.cwd(), ['rev-parse', '--show-toplevel']).trim();
}

function resolveBase(repoRoot, base) {
  return runGit(repoRoot, ['rev-parse', '--verify', `${base}^{commit}`]).trim();
}

function findChangedSnapshots(repoRoot, baseSha) {
  const trackedOutput = runGit(repoRoot, [
    'diff',
    '--name-status',
    '-z',
    '--find-renames',
    '--diff-filter=ACDMR',
    baseSha,
    '--',
    ...SNAPSHOT_ROOTS
  ]);
  const changes = parseNameStatus(trackedOutput).filter((change) => isPng(change.newPath ?? change.oldPath));
  const knownPaths = new Set(changes.map((change) => change.newPath ?? change.oldPath));

  const untrackedOutput = runGit(repoRoot, [
    'ls-files',
    '--others',
    '--exclude-standard',
    '-z',
    '--',
    ...SNAPSHOT_ROOTS
  ]);
  for (const filePath of untrackedOutput.split('\0').filter(Boolean)) {
    if (isPng(filePath) && !knownPaths.has(filePath)) {
      changes.push({ status: 'added', oldPath: null, newPath: filePath });
    }
  }

  return changes.sort((left, right) => (left.newPath ?? left.oldPath).localeCompare(right.newPath ?? right.oldPath));
}

function createTransparentPng(width, height) {
  const png = new PNG({ width, height });
  png.data.fill(0);
  return png;
}

function normalizePng(png, width, height) {
  const normalized = createTransparentPng(width, height);
  if (!png) return normalized;

  const sourceRowSize = png.width * 4;
  const destinationRowSize = width * 4;
  for (let row = 0; row < png.height; row++) {
    png.data.copy(normalized.data, row * destinationRowSize, row * sourceRowSize, (row + 1) * sourceRowSize);
  }

  return normalized;
}

function createHighlightedDiff(source, mask) {
  const highlighted = new PNG({ width: source.width, height: source.height });

  for (let offset = 0; offset < source.data.length; offset += 4) {
    if (mask.data[offset + 3] !== 0) {
      highlighted.data[offset] = 255;
      highlighted.data[offset + 1] = 0;
      highlighted.data[offset + 2] = 0;
      highlighted.data[offset + 3] = 255;
      continue;
    }

    const alpha = source.data[offset + 3] / 255;
    const red = source.data[offset] * alpha + 255 * (1 - alpha);
    const green = source.data[offset + 1] * alpha + 255 * (1 - alpha);
    const blue = source.data[offset + 2] * alpha + 255 * (1 - alpha);
    const grayscale = 0.299 * red + 0.587 * green + 0.114 * blue;
    const faded = Math.round(grayscale * 0.2 + 255 * 0.8);

    highlighted.data[offset] = faded;
    highlighted.data[offset + 1] = faded;
    highlighted.data[offset + 2] = faded;
    highlighted.data[offset + 3] = 255;
  }

  return highlighted;
}

function findDiffBounds(mask) {
  let left = mask.width;
  let top = mask.height;
  let right = -1;
  let bottom = -1;

  for (let y = 0; y < mask.height; y++) {
    for (let x = 0; x < mask.width; x++) {
      if (mask.data[(y * mask.width + x) * 4 + 3] === 0) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
  }

  return right === -1 ? null : { left, top, right, bottom };
}

export function comparePngBuffers(beforeBuffer, afterBuffer, threshold = DEFAULT_THRESHOLD) {
  if (!beforeBuffer && !afterBuffer) throw new Error('At least one PNG is required');

  const before = beforeBuffer ? PNG.sync.read(beforeBuffer) : null;
  const after = afterBuffer ? PNG.sync.read(afterBuffer) : null;
  const width = Math.max(before?.width ?? 0, after?.width ?? 0);
  const height = Math.max(before?.height ?? 0, after?.height ?? 0);
  const normalizedBefore = normalizePng(before, width, height);
  const normalizedAfter = normalizePng(after, width, height);
  const mask = createTransparentPng(width, height);

  const changedPixels = pixelmatch(normalizedBefore.data, normalizedAfter.data, mask.data, width, height, {
    threshold,
    includeAA: false,
    diffMask: true,
    diffColor: [255, 0, 0]
  });
  const totalPixels = width * height;
  const highlighted = createHighlightedDiff(after ? normalizedAfter : normalizedBefore, mask);

  return {
    before: before ? { width: before.width, height: before.height } : null,
    after: after ? { width: after.width, height: after.height } : null,
    canvas: { width, height },
    dimensionChanged: before?.width !== after?.width || before?.height !== after?.height,
    changedPixels,
    totalPixels,
    changedRatio: totalPixels === 0 ? 0 : changedPixels / totalPixels,
    bounds: findDiffBounds(mask),
    beforePng: PNG.sync.write(normalizedBefore),
    afterPng: PNG.sync.write(normalizedAfter),
    diffPng: PNG.sync.write(highlighted)
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatDimensions(dimensions) {
  return dimensions ? `${dimensions.width}x${dimensions.height}` : '';
}

function formatRatio(ratio) {
  return `${(ratio * 100).toFixed(ratio < 0.001 ? 3 : 2)}%`;
}

function hasBeforeAndAfter(report) {
  return report.before !== null && report.after !== null;
}

function groupSnapshots(snapshots) {
  const indexedSnapshots = snapshots.map((snapshot, index) => ({ snapshot, index }));

  return [
    ...SNAPSHOT_ROOTS.map((root) => ({
      root,
      snapshots: indexedSnapshots.filter(({ snapshot }) => snapshot.path.startsWith(`${root}/`))
    })),
    {
      root: null,
      snapshots: indexedSnapshots.filter(
        ({ snapshot }) => !SNAPSHOT_ROOTS.some((root) => snapshot.path.startsWith(`${root}/`))
      )
    }
  ].filter(({ snapshots: groupedSnapshots }) => groupedSnapshots.length > 0);
}

export function getSnapshotComponent(filePath) {
  const root = SNAPSHOT_ROOTS.find((snapshotRoot) => filePath.startsWith(`${snapshotRoot}/`));
  const relativePath = root ? filePath.slice(root.length + 1) : filePath;
  const segments = relativePath.split('/');

  if (root === COMPONENT_SNAPSHOT_ROOT) {
    return segments[1] ?? segments[0];
  }

  if (root === PORTAL_SNAPSHOT_ROOT && segments.length > 2) {
    return segments.at(-2);
  }

  const filename = path.posix.basename(relativePath, path.posix.extname(relativePath));
  const viewportAndTheme = filename.match(/^(.+?)-(?:xs|sm|md|lg|xl|xxl)-(?:light|dark)(?:-|$)/);
  return viewportAndTheme?.[1] ?? filename.split('-')[0];
}

export function getSnapshotImplementation(filePath) {
  if (!filePath.startsWith(`${COMPONENT_SNAPSHOT_ROOT}/`)) return null;

  const implementation = filePath.slice(COMPONENT_SNAPSHOT_ROOT.length + 1).split('/')[0];
  return implementation === 'legacy' || implementation === 'angular' ? implementation : null;
}

function formatComponentLabel(component) {
  return component
    .split('-')
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(' ');
}

function getComponentGroups(snapshots) {
  const counts = new Map();
  snapshots.forEach((snapshot) => {
    const component = getSnapshotComponent(snapshot.path);
    counts.set(component, (counts.get(component) ?? 0) + 1);
  });

  return [...counts].sort(([left], [right]) => left.localeCompare(right));
}

function renderComponentTabs(snapshots, surface) {
  const tabs = [['', snapshots.length], ...getComponentGroups(snapshots)];

  return `<div class="component-tabs component-tabs-${surface}" role="tablist" aria-label="${surface === 'gallery' ? 'Gallery' : 'Table'} components">
        ${tabs
          .map(([component, count]) => {
            const label = component ? formatComponentLabel(component) : 'All';
            const text = `${label} (${count})`;

            return `<button class="component-tab" type="button" role="tab" data-component="${escapeHtml(component)}" data-label="${escapeHtml(label)}" data-text="${escapeHtml(text)}" aria-selected="${component === ''}" aria-controls="${surface}-panel">${escapeHtml(text)}</button>`;
          })
          .join('')}
      </div>`;
}

function renderImplementationFilter(snapshots) {
  const counts = { legacy: 0, angular: 0 };
  snapshots.forEach((snapshot) => {
    const implementation = getSnapshotImplementation(snapshot.path);
    if (implementation) counts[implementation]++;
  });

  if (counts.legacy === 0 && counts.angular === 0) return '';

  return `<div class="implementation-filter" role="group" aria-labelledby="implementation-filter-label">
      <span class="implementation-filter-label" id="implementation-filter-label">Show snapshots</span>
      <label class="implementation-option">
        <input type="checkbox" value="legacy" checked>
        <span>Legacy</span>
        <span class="implementation-count">(${counts.legacy})</span>
      </label>
      <label class="implementation-option">
        <input type="checkbox" value="angular" checked>
        <span>Angular</span>
        <span class="implementation-count">(${counts.angular})</span>
      </label>
    </div>`;
}

function getSnapshotPathLabels(snapshot, root) {
  const relativePath = (filePath) =>
    root && filePath.startsWith(`${root}/`) ? filePath.slice(root.length + 1) : filePath;

  if (snapshot.status === 'renamed') {
    return {
      pathLabel: `${snapshot.oldPath} -> ${snapshot.path}`,
      displayPathLabel: `${relativePath(snapshot.oldPath)} -> ${relativePath(snapshot.path)}`
    };
  }

  return {
    pathLabel: snapshot.path,
    displayPathLabel: relativePath(snapshot.path)
  };
}

function renderDimensions(report) {
  if (hasBeforeAndAfter(report) && report.dimensionChanged) {
    return `<span class="dimension-change" aria-label="Dimensions changed from ${formatDimensions(report.before)} to ${formatDimensions(report.after)}">
      <span class="dimension-old">${formatDimensions(report.before)}</span>
      <span aria-hidden="true">&rarr;</span>
      <span class="dimension-new">${formatDimensions(report.after)}</span>
    </span>`;
  }

  return `<span class="dimensions">${formatDimensions(report.after ?? report.before)}</span>`;
}

function renderCaption(label, dimensions) {
  return dimensions ? `${label} (${formatDimensions(dimensions)})` : label;
}

function renderSnapshotDetails(report) {
  const comparable = hasBeforeAndAfter(report);
  const filename = path.posix.basename(report.path);

  return `<div class="snapshot-content">
      <h3 class="snapshot-filename"><code>${escapeHtml(filename)}</code></h3>
      <dl>
        <div><dt>Dimensions</dt><dd>${renderDimensions(report)}</dd></div>
        ${
          comparable
            ? `<div><dt>Changed pixels</dt><dd>${report.changedPixels.toLocaleString()} / ${report.totalPixels.toLocaleString()}</dd></div>
          <div><dt>Changed area</dt><dd>${report.bounds ? `${report.bounds.left},${report.bounds.top} to ${report.bounds.right},${report.bounds.bottom}` : 'None'}</dd></div>`
            : ''
        }
      </dl>
      ${
        comparable
          ? `<div class="view-switcher" role="group" aria-label="Comparison view">
          <button type="button" data-mode="diff" aria-pressed="true">Highlighted diff</button>
          <button type="button" data-mode="overlay" aria-pressed="false">Overlay</button>
          <button type="button" data-mode="side" aria-pressed="false">Side by side</button>
        </div>`
          : ''
      }
      <div class="viewer" data-mode="${comparable ? 'diff' : 'side'}">
        ${
          comparable
            ? `
          <figure class="mode diff-mode">
            <img loading="lazy" src="${report.assets.diff}" alt="Highlighted differences for ${escapeHtml(report.path)}">
          </figure>
          <figure class="mode overlay-mode">
            <div class="image-frame overlay-stack">
              <img loading="lazy" src="${report.assets.before}" alt="Previous ${escapeHtml(report.path)}">
              <img loading="lazy" class="overlay-current" src="${report.assets.after}" alt="Current ${escapeHtml(report.path)}">
            </div>
            <label>Current image opacity <input class="opacity" type="range" min="0" max="1" step="0.01" value="0.5"></label>
          </figure>
          `
            : ''
        }
        <div class="mode side-mode">
          <figure>
           <div class="image-frame${comparable ? ' side-diff-preview' : ''}"${comparable ? ' title="Hover to overlay highlighted diff"' : ''}>
             <img loading="lazy" src="${report.assets.before}" alt="Previous ${escapeHtml(report.path)}">
             ${comparable ? `<img class="side-diff-image" loading="lazy" src="${report.assets.diff}" alt="">` : ''}
           </div>
           <figcaption>${renderCaption('Before', report.before)}</figcaption>
          </figure>
          <figure>
           <div class="image-frame${comparable ? ' side-diff-preview' : ''}"${comparable ? ' title="Hover to overlay highlighted diff"' : ''}>
             <img loading="lazy" src="${report.assets.after}" alt="Current ${escapeHtml(report.path)}">
             ${comparable ? `<img class="side-diff-image" loading="lazy" src="${report.assets.diff}" alt="">` : ''}
           </div>
           <figcaption>${renderCaption('Current', report.after)}</figcaption>
          </figure>
        </div>
      </div>
    </div>`;
}

function deduplicateEmbeddedImages(html) {
  const sourceIndexes = new Map();
  const sources = [];
  const deduplicatedHtml = html.replace(/src="(data:image\/png;base64,[^"]+)"/g, (_match, source) => {
    let index = sourceIndexes.get(source);
    if (index === undefined) {
      index = sources.length;
      sourceIndexes.set(source, index);
      sources.push(source);
    }
    return `data-embedded-image="${index}"`;
  });

  if (sources.length === 0) return html;

  const imageData = JSON.stringify(sources);
  return deduplicatedHtml.replace(
    '  <script>\n',
    `  <script type="application/json" id="embedded-images">${imageData}</script>
  <script>
    const embeddedImages = JSON.parse(document.getElementById('embedded-images').textContent);
    document.querySelectorAll('[data-embedded-image]').forEach((image) => {
      image.src = embeddedImages[Number(image.dataset.embeddedImage)];
    });

`
  );
}

function renderGallery(snapshots) {
  return groupSnapshots(snapshots)
    .flatMap(({ root, snapshots: groupedSnapshots }) =>
      groupedSnapshots.map(({ snapshot, index }) => {
        const { pathLabel, displayPathLabel } = getSnapshotPathLabels(snapshot, root);
        const component = getSnapshotComponent(snapshot.path);
        const implementation = getSnapshotImplementation(snapshot.path) ?? '';
        const galleryImage =
          snapshot.status === 'added'
            ? snapshot.assets.after
            : snapshot.status === 'deleted'
              ? snapshot.assets.before
              : snapshot.assets.diff;
        const showCurrentOnHover = snapshot.status === 'modified' || snapshot.status === 'renamed';
        const dimensionWarning =
          showCurrentOnHover && snapshot.dimensionChanged
            ? `Dimensions changed from ${formatDimensions(snapshot.before)} to ${formatDimensions(snapshot.after)}`
            : null;

        return `<button class="gallery-item gallery-item-${snapshot.status}" type="button" data-search="${escapeHtml(pathLabel.toLowerCase())}" data-component="${escapeHtml(component)}" data-implementation="${implementation}" aria-controls="snapshot-details-${index}" title="${escapeHtml(pathLabel)}">
          <span class="gallery-image-frame">
            <img class="gallery-preview-image" loading="lazy" src="${galleryImage}" alt="">
            ${showCurrentOnHover ? `<img class="gallery-current-image" loading="lazy" src="${snapshot.assets.after}" alt="">` : ''}
          </span>
          <span class="gallery-caption">
            <code>${escapeHtml(displayPathLabel)}</code>
            <span class="gallery-status">
              <span class="status status-${snapshot.status}">${STATUS_LABELS[snapshot.status]}</span>
              ${dimensionWarning ? `<span class="dimension-warning" title="${escapeHtml(dimensionWarning)}" aria-label="${escapeHtml(dimensionWarning)}">&#9888;</span>` : ''}
            </span>
          </span>
        </button>`;
      })
    )
    .join('');
}

export function renderHtml(summary) {
  const galleryItems = renderGallery(summary.snapshots);
  const galleryTabs = renderComponentTabs(summary.snapshots, 'gallery');
  const tableTabs = renderComponentTabs(summary.snapshots, 'table');
  const implementationFilter = renderImplementationFilter(summary.snapshots);
  const tableBodies = groupSnapshots(summary.snapshots)
    .map(({ root, snapshots }) => {
      const rows = snapshots
        .map(({ snapshot, index }) => {
          const { pathLabel, displayPathLabel } = getSnapshotPathLabels(snapshot, root);
          const escapedSearch = escapeHtml(pathLabel.toLowerCase());
          const component = escapeHtml(getSnapshotComponent(snapshot.path));
          const implementation = getSnapshotImplementation(snapshot.path) ?? '';

          return `
        <tr class="snapshot-row" data-search="${escapedSearch}" data-component="${component}" data-implementation="${implementation}">
          <td>
            <button class="snapshot-toggle" type="button" aria-expanded="false" aria-controls="snapshot-details-${index}">
              <code>${escapeHtml(displayPathLabel)}</code>
            </button>
          </td>
          <td><span class="status status-${snapshot.status}">${STATUS_LABELS[snapshot.status]}</span></td>
          <td>${renderDimensions(snapshot)}</td>
          <td>${hasBeforeAndAfter(snapshot) ? snapshot.changedPixels.toLocaleString() : '<span class="not-applicable" aria-label="Not applicable">-</span>'}</td>
          <td>${hasBeforeAndAfter(snapshot) ? formatRatio(snapshot.changedRatio) : '<span class="not-applicable" aria-label="Not applicable">-</span>'}</td>
        </tr>
        <tr class="snapshot-details" id="snapshot-details-${index}" hidden>
          <td colspan="5">${renderSnapshotDetails(snapshot)}</td>
        </tr>`;
        })
        .join('');
      const changeCount = `${snapshots.length} ${snapshots.length === 1 ? 'change' : 'changes'}`;

      return `<tbody class="snapshot-group">
        <tr class="snapshot-group-heading">
          <th colspan="5" scope="rowgroup">
            <span class="snapshot-group-label">
              <code>${escapeHtml(root ?? 'Snapshots')}</code>
              <span class="snapshot-group-count">${changeCount}</span>
            </span>
          </th>
        </tr>
        ${rows}
      </tbody>`;
    })
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Snapshot changes</title>
  <style>
    :root {
      color-scheme: light;
      font-family: 'Amadeus Neue Web', Arial, sans-serif;
      --report-page-background: #fafafa;
      --report-surface: #ffffff;
      --report-surface-subtle: #fafafa;
      --report-text: #1a1a1a;
      --report-subtext: #666666;
      --report-border: #cccccc;
      --report-input-border: #808080;
      --report-primary: #0c66e1;
      --report-primary-hover: #0a2f62;
      --report-primary-foreground: #ffffff;
      --report-primary-soft: #c5d5f9;
      --report-primary-subtle: #ebf3ff;
      --report-group-background: #f2f2f2;
      --report-group-border: #9fc7ff;
      --report-shadow: rgba(128, 128, 128, 0.25);
      --report-success-background: #f0ffec;
      --report-success-foreground: #3a862e;
      --report-success-border: #3a862e;
      --report-modified-background: #fff8e1;
      --report-modified-foreground: #8f5b00;
      --report-modified-border: #d99000;
      --report-warning-background: #fff0e6;
      --report-warning-soft-background: #ffd9c4;
      --report-warning-foreground: #c74905;
      --report-warning-soft-foreground: #5b2500;
      --report-warning-border: #fa6400;
      --report-danger-background: #ffeeed;
      --report-danger-foreground: #df3127;
      --report-danger-border: #df3127;
      --report-checker-light: #ffffff;
      --report-checker-dark: #f2f2f2;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        color-scheme: dark;
        --report-page-background: #000000;
        --report-surface: #1a1a1a;
        --report-surface-subtle: #333333;
        --report-text: #fafafa;
        --report-subtext: #b3b3b3;
        --report-border: #808080;
        --report-input-border: #cccccc;
        --report-primary: #3a8bff;
        --report-primary-hover: #9fc7ff;
        --report-primary-foreground: #000835;
        --report-primary-soft: #0a2f62;
        --report-primary-subtle: #0a2f62;
        --report-group-background: #333333;
        --report-group-border: #3a8bff;
        --report-shadow: rgba(102, 102, 102, 0.25);
        --report-success-background: #0f190b;
        --report-success-foreground: #92ff73;
        --report-success-border: #92ff73;
        --report-modified-background: #332600;
        --report-modified-foreground: #ffc857;
        --report-modified-border: #f0a500;
        --report-warning-background: #3b1800;
        --report-warning-soft-background: #863701;
        --report-warning-foreground: #ff7920;
        --report-warning-soft-foreground: #ffd9c4;
        --report-warning-border: #ff7920;
        --report-danger-background: #430f0c;
        --report-danger-foreground: #ff514d;
        --report-danger-border: #ff514d;
        --report-checker-light: #333333;
        --report-checker-dark: #1a1a1a;
      }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--report-page-background);
      color: var(--report-text);
      font-size: 1rem;
      line-height: 1.5;
    }
    main { width: min(1500px, calc(100% - 2rem)); margin: 2rem auto 5rem; }
    .report-header {
      margin-bottom: 1.5rem;
      padding: 1rem 1.5rem;
      background: var(--report-surface);
      border: 1px solid var(--report-border);
      border-inline-start: .25rem solid var(--report-primary);
      border-radius: .5rem;
      box-shadow: 0 0 .5rem var(--report-shadow);
    }
    h1 { margin: 0; font-size: 2rem; font-weight: 500; line-height: 1.25; }
    .meta { color: var(--report-subtext); margin: .25rem 0 0; }
    .filter {
      display: block;
      width: min(36rem, 100%);
      min-height: 2.25rem;
      margin-bottom: 1rem;
      padding: .3125rem .75rem;
      color: var(--report-text);
      background: var(--report-surface);
      border: 1px solid var(--report-input-border);
      border-radius: .375rem;
      outline: 2px solid transparent;
      outline-offset: 2px;
      font: inherit;
    }
    .filter::placeholder { color: var(--report-subtext); }
    .filter:focus-visible {
      border-color: var(--report-primary);
      outline-color: var(--report-primary);
    }
    .implementation-filter {
      display: flex;
      flex-wrap: wrap;
      gap: .5rem 1rem;
      align-items: center;
      margin: -.25rem 0 1rem;
    }
    .implementation-filter-label { font-weight: 500; }
    .implementation-option {
      display: inline-flex;
      gap: .375rem;
      align-items: center;
      cursor: pointer;
    }
    .implementation-option input {
      width: 1rem;
      height: 1rem;
      margin: 0;
      accent-color: var(--report-primary);
      cursor: pointer;
    }
    .implementation-count { color: var(--report-subtext); font-size: .875rem; }
    .gallery {
      margin-bottom: 1rem;
      padding: .75rem;
      background: var(--report-surface);
      border: 1px solid var(--report-border);
      border-radius: .5rem;
      box-shadow: 0 0 .5rem var(--report-shadow);
    }
    .gallery-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: .75rem;
    }
    .gallery-header h2 { margin: 0; font-size: 1rem; font-weight: 500; }
    .gallery-toggle {
      display: flex;
      gap: .625rem;
      min-height: 0;
      align-items: center;
      padding: 0;
      color: var(--report-text);
      background: transparent;
      border: 0;
      font: inherit;
      font-weight: 500;
    }
    .gallery-toggle::before {
      content: "";
      width: .5rem;
      height: .5rem;
      border-inline-end: .125rem solid currentColor;
      border-block-end: .125rem solid currentColor;
      transform: rotate(45deg);
    }
    .gallery-toggle[aria-expanded="false"]::before { transform: rotate(-45deg); }
    .gallery-toggle:hover {
      color: var(--report-primary-hover);
      background: transparent;
      border-color: transparent;
    }
    .gallery-count { color: var(--report-subtext); font-size: .75rem; }
    .component-tabs {
      display: flex;
      overflow-x: auto;
      border-bottom: 1px solid var(--report-border);
    }
    .component-tabs-gallery { margin-bottom: .75rem; }
    .component-tab {
      flex: 0 0 auto;
      min-height: 2.25rem;
      padding: .5rem .75rem;
      color: var(--report-subtext);
      background: transparent;
      border: 0;
      border-bottom: 2px solid transparent;
      border-radius: 0;
      font-size: .8125rem;
      font-weight: 400;
      white-space: nowrap;
    }
    .component-tab::before {
      content: attr(data-text);
      display: block;
      height: 0;
      overflow: hidden;
      font-weight: 700;
      visibility: hidden;
    }
    .component-tab:hover {
      color: var(--report-primary-hover);
      background: var(--report-primary-subtle);
      border-color: transparent;
    }
    .component-tab[aria-selected="true"] {
      color: var(--report-text);
      background: transparent;
      border-bottom: 3px solid var(--report-primary);
      font-weight: 700;
    }
    .component-tab[aria-selected="true"]:hover {
      color: var(--report-primary-hover);
      background: var(--report-primary-subtle);
      border-bottom-color: var(--report-primary-hover);
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
      gap: .75rem;
    }
    .gallery-grid > .gallery-item {
      display: grid;
      gap: .5rem;
      min-width: 0;
      min-height: 0;
      padding: .5rem;
      color: var(--report-text);
      background: var(--report-surface-subtle);
      border: 1px solid var(--report-border);
      text-align: start;
    }
    .gallery-grid > .gallery-item:hover {
      color: var(--report-text);
      border-color: var(--report-primary);
    }
    .gallery-grid > :is(.gallery-item-added, .gallery-item-copied) {
      background: color-mix(in srgb, var(--report-success-background), var(--report-surface) 50%);
    }
    .gallery-grid > :is(.gallery-item-deleted) {
      background: color-mix(in srgb, var(--report-danger-background), var(--report-surface) 50%);
    }
    .gallery-grid > :is(.gallery-item-modified, .gallery-item-renamed) {
      background: color-mix(in srgb, var(--report-modified-background), var(--report-surface) 50%);
    }
    .gallery-image-frame {
      display: flex;
      position: relative;
      height: 8rem;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background: repeating-conic-gradient(
        var(--report-checker-dark) 0 25%,
        var(--report-checker-light) 0 50%
      ) 50% / 1rem 1rem;
      border: 1px solid var(--report-border);
      border-radius: .25rem;
    }
    .gallery-image-frame img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .gallery-current-image {
      position: absolute;
      inset: 0;
      opacity: 0;
    }
    .gallery-item:is(.gallery-item-modified, .gallery-item-renamed):hover .gallery-current-image {
      opacity: 1;
    }
    .gallery-item:is(.gallery-item-modified, .gallery-item-renamed):hover .gallery-preview-image {
      opacity: 0;
    }
    .gallery-caption { display: grid; gap: .5rem; min-width: 0; }
    .gallery-caption code {
      display: -webkit-box;
      min-height: 2.4em;
      overflow: hidden;
      font-size: .75rem;
      line-height: 1.2;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
    .gallery-status { display: flex; gap: .375rem; width: 100%; align-items: center; justify-self: stretch; }
    .dimension-warning {
      margin-inline-start: auto;
      color: var(--report-warning-foreground);
      font-size: 1.25rem;
      line-height: 1;
    }
    .gallery-empty { margin: 0; color: var(--report-subtext); font-size: .875rem; }
    .table-navigation { margin: 1.5rem 0 .5rem; }
    .table-navigation h2 { margin: 0 0 .5rem; font-size: 1rem; font-weight: 500; }
    .table-wrap {
      overflow-x: auto;
      margin-bottom: 2rem;
      background: var(--report-surface);
      border: 1px solid var(--report-border);
      border-radius: .5rem;
      box-shadow: 0 0 .5rem var(--report-shadow);
    }
    table { width: 100%; min-width: 60rem; border-collapse: collapse; }
    th, td {
      border-bottom: 1px solid var(--report-border);
      padding: .5rem .75rem;
      text-align: left;
      vertical-align: middle;
    }
    th {
      color: var(--report-subtext);
      background: var(--report-surface-subtle);
      font-size: .875rem;
      font-weight: 500;
      white-space: nowrap;
    }
    tbody:last-child tr:last-child td { border-bottom: 0; }
    .snapshot-group-heading th {
      color: var(--report-text);
      background: var(--report-group-background);
      border-color: var(--report-border);
      border-inline-start: .25rem solid var(--report-group-border);
      font-weight: 500;
    }
    .snapshot-group-label {
      display: flex;
      gap: 1rem;
      align-items: center;
      justify-content: space-between;
    }
    .snapshot-group-count { color: var(--report-subtext); font-weight: 400; }
    .snapshot-row:hover { background: var(--report-primary-subtle); }
    code {
      overflow-wrap: anywhere;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: .875em;
    }
    .status {
      display: inline-block;
      border: 1px solid;
      border-radius: 6.25rem;
      padding: .125rem .5rem;
      font-size: .75rem;
      font-weight: 500;
    }
    .status-modified, .status-renamed {
      color: var(--report-modified-foreground);
      background: var(--report-modified-background);
      border-color: var(--report-modified-border);
    }
    .status-added, .status-copied {
      color: var(--report-success-foreground);
      background: var(--report-success-background);
      border-color: var(--report-success-border);
    }
    .status-deleted {
      color: var(--report-danger-foreground);
      background: var(--report-danger-background);
      border-color: var(--report-danger-border);
    }
    .dimensions, .dimension-change { white-space: nowrap; font-variant-numeric: tabular-nums; }
    .dimension-change {
      display: inline-flex;
      align-items: center;
      gap: .5rem;
      border: 1px solid var(--report-warning-border);
      border-radius: .25rem;
      background: var(--report-warning-soft-background);
      color: var(--report-warning-soft-foreground);
      padding: .125rem .5rem;
      font-weight: 700;
    }
    .dimension-old { font-weight: 400; }
    .not-applicable { color: var(--report-subtext); }
    .snapshot-toggle {
      display: flex;
      gap: .5rem;
      align-items: center;
      min-height: 0;
      padding: 0;
      color: var(--report-primary);
      background: transparent;
      border: 0;
      border-radius: .25rem;
      outline-offset: .25rem;
      font-weight: 400;
      text-align: start;
      text-decoration: underline;
      text-underline-offset: .2em;
    }
    .snapshot-toggle code { font-size: .8125rem; }
    .snapshot-row > td:nth-child(n + 3) { font-size: .8125rem; }
    .snapshot-toggle::before {
      content: "";
      width: .5rem;
      height: .5rem;
      flex: 0 0 auto;
      border-inline-end: .125rem solid currentColor;
      border-block-end: .125rem solid currentColor;
      transform: rotate(-45deg);
    }
    .snapshot-toggle:hover {
      color: var(--report-primary-hover);
      background: transparent;
      border-color: transparent;
    }
    .snapshot-toggle[aria-expanded="true"] {
      color: var(--report-primary);
      background: transparent;
      border-color: transparent;
      font-weight: 500;
      text-decoration: none;
    }
    .snapshot-toggle[aria-expanded="true"]::before { transform: rotate(45deg); }
    .snapshot-details > td { padding: 0; background: var(--report-surface-subtle); }
    .snapshot-content {
      padding: 1.5rem;
      border-inline-start: .25rem solid var(--report-primary-soft);
    }
    .snapshot-filename { margin: 0 0 1rem; font-size: .875rem; font-weight: 500; }
    .snapshot-filename code { font-size: 1em; }
    dl { display: flex; flex-wrap: wrap; gap: 1.5rem; margin: 0 0 1rem; }
    dl div { display: grid; gap: .2rem; }
    dt { color: var(--report-subtext); font-size: .75rem; }
    dd { margin: 0; font-variant-numeric: tabular-nums; }
    .view-switcher { display: flex; flex-wrap: wrap; gap: .5rem; margin-bottom: 1rem; }
    button {
      min-height: 2.25rem;
      padding: .3125rem .75rem;
      color: var(--report-text);
      background: var(--report-surface);
      border: 1px solid var(--report-text);
      border-radius: .375rem;
      outline: 2px solid transparent;
      outline-offset: 2px;
      font: inherit;
      font-weight: 500;
      cursor: pointer;
    }
    button:hover {
      color: var(--report-primary-hover);
      background: var(--report-primary-subtle);
      border-color: var(--report-primary-hover);
    }
    button[aria-pressed="true"] {
      color: var(--report-primary-foreground);
      background: var(--report-primary);
      border-color: var(--report-primary);
    }
    button:focus-visible { outline-color: var(--report-primary); }
    .viewer[data-mode="diff"] .mode:not(.diff-mode),
    .viewer[data-mode="overlay"] .mode:not(.overlay-mode),
    .viewer[data-mode="side"] .mode:not(.side-mode) { display: none; }
    figure { margin: 0; min-width: 0; }
    figcaption { margin-top: .5rem; color: var(--report-subtext); font-size: .875rem; }
    .image-frame, .diff-mode > img {
      max-width: 100%;
      width: fit-content;
      background: repeating-conic-gradient(
        var(--report-checker-dark) 0 25%,
        var(--report-checker-light) 0 50%
      ) 50% / 1rem 1rem;
      border: 1px solid var(--report-border);
      border-radius: .25rem;
    }
    img { display: block; max-width: 100%; height: auto; }
    .overlay-stack { position: relative; }
    .overlay-current { position: absolute; inset: 0; opacity: .5; }
    .overlay-mode label { display: flex; gap: .75rem; align-items: center; margin-top: .75rem; }
    .opacity { width: min(24rem, 60vw); }
    .side-mode { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
    .viewer[data-mode="side"] .side-mode { display: grid; }
    .side-diff-preview { position: relative; }
    .side-diff-image {
      position: absolute;
      inset: 0;
      opacity: 0;
      transition: opacity .15s ease;
    }
    .side-diff-preview:hover .side-diff-image { opacity: .7; }
    @media (prefers-reduced-motion: reduce) {
      .side-diff-image { transition: none; }
    }
    [hidden] { display: none !important; }
    .empty {
      padding: 2rem;
      background: var(--report-surface);
      border: 1px dashed var(--report-input-border);
      border-radius: .5rem;
    }
    @media (max-width: 700px) {
      .viewer[data-mode="side"] .side-mode { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <main>
    <header class="report-header">
      <h1>Snapshot changes (${summary.snapshots.length})</h1>
      <p class="meta">Compared working tree with <code>${escapeHtml(summary.baseRef)}</code> (${summary.baseSha.slice(0, 12)}).</p>
    </header>
    ${
      summary.snapshots.length
        ? `<input class="filter" type="search" placeholder="Filter snapshot paths" aria-label="Filter snapshot paths">
    ${implementationFilter}
    <section class="gallery" aria-labelledby="gallery-heading">
      <div class="gallery-header">
        <h2 id="gallery-heading">
          <button class="gallery-toggle" type="button" aria-expanded="true" aria-controls="gallery-content">Diff gallery</button>
        </h2>
        <span class="gallery-count">${summary.snapshots.length} snapshots</span>
      </div>
      <div id="gallery-content">
        ${galleryTabs}
        <div class="gallery-grid" id="gallery-panel" role="tabpanel">${galleryItems}</div>
        <p class="gallery-empty" hidden>No matching snapshots.</p>
      </div>
    </section>
    <div class="table-navigation">
      <h2>Snapshot table</h2>
      ${tableTabs}
    </div>
    <div class="table-wrap" id="table-panel" role="tabpanel">
      <table>
        <thead><tr><th>Snapshot</th><th>Status</th><th>Dimensions</th><th>Pixels</th><th>Ratio</th></tr></thead>
        ${tableBodies}
      </table>
    </div>`
        : '<p class="empty">No changed snapshot PNGs were found.</p>'
    }
  </main>
  <script>
    document.querySelectorAll('.view-switcher button').forEach((button) => {
      button.addEventListener('click', () => {
        const switcher = button.closest('.view-switcher');
        const viewer = switcher.nextElementSibling;
        viewer.dataset.mode = button.dataset.mode;
        switcher.querySelectorAll('button').forEach((candidate) => {
          candidate.setAttribute('aria-pressed', String(candidate === button));
        });
      });
    });

    document.querySelectorAll('.opacity').forEach((input) => {
      input.addEventListener('input', () => {
        input.closest('.overlay-mode').querySelector('.overlay-current').style.opacity = input.value;
      });
    });

    document.querySelectorAll('.snapshot-toggle').forEach((button) => {
      button.addEventListener('click', () => {
        const shouldExpand = button.getAttribute('aria-expanded') === 'false';
        document.querySelectorAll('.snapshot-toggle[aria-expanded="true"]').forEach((expandedButton) => {
          expandedButton.setAttribute('aria-expanded', 'false');
          document.getElementById(expandedButton.getAttribute('aria-controls')).hidden = true;
        });
        if (shouldExpand) {
          button.setAttribute('aria-expanded', 'true');
          document.getElementById(button.getAttribute('aria-controls')).hidden = false;
        }
      });
    });

    document.querySelectorAll('.gallery-item').forEach((item) => {
      item.addEventListener('click', () => {
        const detailsId = item.getAttribute('aria-controls');
        const rowButton = document.querySelector('.snapshot-toggle[aria-controls="' + detailsId + '"]');
        if (rowButton.getAttribute('aria-expanded') === 'false') rowButton.click();
        rowButton.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    const galleryToggle = document.querySelector('.gallery-toggle');
    galleryToggle.addEventListener('click', () => {
      const expanded = galleryToggle.getAttribute('aria-expanded') === 'true';
      galleryToggle.setAttribute('aria-expanded', String(!expanded));
      document.getElementById(galleryToggle.getAttribute('aria-controls')).hidden = expanded;
    });

    let activeComponent = '';
    const filter = document.querySelector('.filter');
    const implementationInputs = [...document.querySelectorAll('.implementation-option input')];
    const matchesBaseFilters = (item, query) =>
      item.dataset.search.includes(query) &&
      (!item.dataset.implementation ||
        implementationInputs.some((input) => input.value === item.dataset.implementation && input.checked));
    const updateComponentCounts = (query, galleryItems) => {
      document.querySelectorAll('.component-tab').forEach((tab) => {
        const count = galleryItems.filter(
          (item) =>
            matchesBaseFilters(item, query) &&
            (!tab.dataset.component || item.dataset.component === tab.dataset.component)
        ).length;
        const text = tab.dataset.label + ' (' + count + ')';
        tab.dataset.text = text;
        tab.textContent = text;
      });
    };
    const applyFilters = () => {
      const query = filter.value.trim().toLowerCase();
      document.querySelectorAll('.snapshot-row').forEach((row) => {
        const matches =
          matchesBaseFilters(row, query) && (!activeComponent || row.dataset.component === activeComponent);
        const button = row.querySelector('.snapshot-toggle');
        row.hidden = !matches;
        document.getElementById(button.getAttribute('aria-controls')).hidden =
          !matches || button.getAttribute('aria-expanded') === 'false';
      });
      document.querySelectorAll('.snapshot-group').forEach((group) => {
        const visibleRows = [...group.querySelectorAll('.snapshot-row')].filter((row) => !row.hidden);
        group.querySelector('.snapshot-group-heading').hidden = visibleRows.length === 0;
        group.querySelector('.snapshot-group-count').textContent =
          visibleRows.length + ' ' + (visibleRows.length === 1 ? 'change' : 'changes');
      });
      const galleryItems = [...document.querySelectorAll('.gallery-item')];
      galleryItems.forEach((item) => {
        item.hidden =
          !matchesBaseFilters(item, query) || (activeComponent && item.dataset.component !== activeComponent);
      });
      document.querySelector('.gallery-empty').hidden = galleryItems.some((item) => !item.hidden);
      const visibleCount = galleryItems.filter((item) => !item.hidden).length;
      document.querySelector('.gallery-count').textContent =
        visibleCount + ' snapshot' + (visibleCount === 1 ? '' : 's');
      updateComponentCounts(query, galleryItems);
    };

    document.querySelectorAll('.component-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeComponent = tab.dataset.component;
        document.querySelectorAll('.component-tab').forEach((candidate) => {
          candidate.setAttribute('aria-selected', String(candidate.dataset.component === activeComponent));
        });
        applyFilters();
      });
    });
    filter?.addEventListener('input', applyFilters);
    implementationInputs.forEach((input) => input.addEventListener('change', applyFilters));
  </script>
</body>
</html>
`;

  return deduplicateEmbeddedImages(html);
}

export function assertSafeOutputDirectory(repoRoot, output) {
  const outputDir = path.resolve(repoRoot, output);
  const relative = path.relative(repoRoot, outputDir);
  if (!relative || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error('Report output must be a directory inside the repository');
  }
  if (relative.split(path.sep).includes('.git')) {
    throw new Error('Report output cannot be inside .git');
  }

  const gitRelative = relative.split(path.sep).join('/');
  const overlapsSnapshots = SNAPSHOT_ROOTS.some(
    (snapshotRoot) =>
      gitRelative === snapshotRoot ||
      gitRelative.startsWith(`${snapshotRoot}/`) ||
      snapshotRoot.startsWith(`${gitRelative}/`)
  );
  if (overlapsSnapshots) {
    throw new Error('Report output cannot overlap an official snapshot directory');
  }

  return outputDir;
}

async function prepareOutputDirectory(outputDir) {
  if (existsSync(outputDir)) {
    if (!existsSync(path.join(outputDir, REPORT_MARKER))) {
      throw new Error(`Refusing to replace ${outputDir}: it is not a snapshot report directory`);
    }
    await rm(outputDir, { recursive: true });
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, REPORT_MARKER), '');
}

function usage() {
  return `Usage: npm run e2e:snapshot-report -- [options]

Options:
  --base <ref>          Git tree to compare against (default: HEAD)
  --output <directory>  Report directory inside the repository (default: snapshot-report)
  --threshold <0..1>    Pixelmatch color threshold (default: 0)
  --help                Show this help`;
}

async function generateReport(options) {
  const repoRoot = findRepoRoot();
  const baseSha = resolveBase(repoRoot, options.base);
  const outputDir = assertSafeOutputDirectory(repoRoot, options.output);
  const changes = findChangedSnapshots(repoRoot, baseSha);
  await prepareOutputDirectory(outputDir);

  const renderedSnapshots = [];
  for (const change of changes) {
    const reportPath = change.newPath ?? change.oldPath;
    const beforeBuffer = change.oldPath ? readBaseImage(repoRoot, baseSha, change.oldPath) : null;
    const afterBuffer = change.newPath ? await readFile(path.join(repoRoot, ...change.newPath.split('/'))) : null;
    const comparison = comparePngBuffers(beforeBuffer, afterBuffer, options.threshold);

    renderedSnapshots.push({
      path: reportPath,
      oldPath: change.oldPath,
      status: change.status,
      before: comparison.before,
      after: comparison.after,
      canvas: comparison.canvas,
      dimensionChanged: comparison.dimensionChanged,
      changedPixels: comparison.changedPixels,
      totalPixels: comparison.totalPixels,
      changedRatio: comparison.changedRatio,
      bounds: comparison.bounds,
      assets: {
        before: `data:image/png;base64,${comparison.beforePng.toString('base64')}`,
        after: `data:image/png;base64,${comparison.afterPng.toString('base64')}`,
        diff: `data:image/png;base64,${comparison.diffPng.toString('base64')}`
      }
    });
  }

  renderedSnapshots.sort(
    (left, right) => right.changedRatio - left.changedRatio || left.path.localeCompare(right.path)
  );
  const snapshots = renderedSnapshots.map(({ assets: _assets, ...snapshot }) => snapshot);
  const summary = {
    generatedAt: new Date().toISOString(),
    baseRef: options.base,
    baseSha,
    threshold: options.threshold,
    snapshots
  };

  await Promise.all([
    writeFile(path.join(outputDir, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`),
    writeFile(path.join(outputDir, REPORT_FILENAME), renderHtml({ ...summary, snapshots: renderedSnapshots }))
  ]);

  return { outputDir, summary };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log(usage());
    return;
  }

  const { outputDir, summary } = await generateReport(options);
  console.log(
    `Generated ${path.relative(process.cwd(), outputDir) || outputDir}/${REPORT_FILENAME} for ${summary.snapshots.length} changed snapshot${summary.snapshots.length === 1 ? '' : 's'}.`
  );
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
