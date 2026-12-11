/**
 * API documentation loader and renderer.
 *
 * Loads the generated `api-docs.ts` blob (a giant JSON object of component/directive
 * metadata) and the demo-list JSON files, then provides functions to render per-component
 * `api.md` files with selectors, inputs, and outputs.
 */
import { promises as fs, readFileSync } from 'fs';
import path from 'path';
import { DEMO_LIST_PATHS, getDemoSourceDirectories, PAGES_DIR, SLUG_TO_DEMO_DIR } from './paths';

/** Metadata extracted from demo-list.json for a single demo variant */
export interface DemoTagInfo {
  /** Human-readable title (e.g. "Basic", "With icon", "Color Mirror") */
  title: string;
  /** Directory name of the demo variant (e.g. "basic", "sidenav-basic-with-icon") */
  variantDir: string;
}

/** Shape of a single entry in the portal's demo-list.json */
interface DemoEntry {
  /** Custom element tag (e.g. "df-demo-buttons-basic") */
  tag: string;
  /** Relative import path (e.g. "./buttons/basic/buttons-basic") */
  importFile: string;
  /** Display title for the demo (e.g. "Basic") */
  title: string;
}

/** Shape of a single component/directive entry from the generated api-docs.ts blob */
export interface ApiDocEntry {
  /** Source file path relative to the project root */
  fileName: string;
  /** Entry type: "Component", "Directive", "Injectable", etc. */
  type: string;
  /** TypeScript class name (e.g. "DfSidenav") */
  className: string;
  /** Angular selector (e.g. "df-sidenav", "[dfDatepickerRange]") */
  selector?: string;
  /** Component/directive @Input() declarations */
  inputs?: { name: string; type: string; defaultValue?: string; description: string; required?: boolean }[];
  /** Component/directive @Output() declarations */
  outputs?: { name: string; type: string; description: string }[];
  /** JSDoc description of the class */
  description: string;
  /** First-available-since version metadata. */
  since?: { version: string; description?: string };
  /** Public methods. */
  methods?: {
    name: string;
    description?: string;
    args?: { name: string; type: string; description?: string }[];
    returnType?: string;
  }[];
  /** Public properties (used by Configuration entries and some classes). */
  properties?: { name: string; type: string; description?: string }[];
}

/**
 * Build a flat list of all demo source directory prefixes from SLUG_TO_DEMO_DIR.
 * Each entry maps a directory prefix (e.g. "tables") to the variant offset
 * (how many path segments the prefix consumes, so the next segment is the variant).
 */
function buildDemoDirIndex(): { prefix: string; depth: number; output?: string }[] {
  const entries: { prefix: string; depth: number; output?: string }[] = [];
  for (const slug of Object.keys(SLUG_TO_DEMO_DIR)) {
    for (const directory of getDemoSourceDirectories(slug)) {
      entries.push({
        prefix: directory.source,
        depth: directory.source.split('/').length,
        output: directory.output
      });
    }
  }
  return entries.sort((a, b) => b.depth - a.depth);
}

/**
 * Load all demo-list JSON files and build a tag-to-metadata lookup.
 * Reads `demo-list.json`, `iframe-demo-list.json`, and `csr-demo-list.json`.
 * Uses SLUG_TO_DEMO_DIR to correctly resolve the variant directory from
 * each demo's import path, handling non-standard directory structures.
 */
export async function loadDemoTagInfo(): Promise<Map<string, DemoTagInfo>> {
  const entries: DemoEntry[] = [];
  for (const p of DEMO_LIST_PATHS) {
    try {
      entries.push(...JSON.parse(await fs.readFile(p, 'utf8')));
    } catch {
      /* skip */
    }
  }
  const demoDirIndex = buildDemoDirIndex();
  const map = new Map<string, DemoTagInfo>();
  for (const e of entries) {
    const relPath = e.importFile.replace(/^\.\//, '');
    const match = demoDirIndex.find((d) => relPath.startsWith(d.prefix + '/'));
    const variantDir = relPath.split('/')[match ? match.depth : 1];
    if (variantDir) {
      map.set(e.tag, {
        title: e.title,
        variantDir: match?.output ? `${match.output}/${variantDir}` : variantDir
      });
    }
  }
  return map;
}

/**
 * Load the generated `api-docs.ts` from the portal-app directory.
 * The file exports a const containing a JSON object of all component/directive metadata.
 * We extract the JSON via regex since the file is TypeScript, not importable at runtime.
 */
export function loadApiDocs(): Record<string, ApiDocEntry> {
  const content = readFileSync(path.join(PAGES_DIR, '..', 'api-docs.ts'), 'utf8');
  const match = content.match(/=\s*(\{[\s\S]*\});\s*\n\nexport default/);
  if (!match) throw new Error('Could not parse api-docs.ts');
  return JSON.parse(match[1]);
}

/** Escape pipe characters so they are not treated as column delimiters in markdown tables. */
function escapeCell(s: string): string {
  return s.replace(/\|/g, '\\|');
}

/** Convert the blob's HTML description fragments to plain single-line text. */
function htmlToText(html: string | undefined): string {
  if (!html) return '';
  return html
    .replace(/<\/(p|div|li|h[1-6])>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Render a per-component `api.md` file listing selectors, inputs, outputs,
 * methods, properties, and Configuration entries.
 * Uses fuzzy slug matching to find relevant entries in the API docs blob.
 *
 * @returns Markdown string, or `null` if the component has no API entries
 */
export function renderComponentApi(slug: string, title: string, apiDocs: Record<string, ApiDocEntry>): string | null {
  const entries = findApiEntries(slug, apiDocs);
  if (entries.length === 0) return null;

  const lines: string[] = [`# ${title} — API`, ''];
  for (const e of entries) {
    const heading = e.selector ? `\`${e.selector}\`` : e.className;
    lines.push(`## ${heading} — ${e.type}`, '');
    if (e.since?.version) lines.push(`_Since ${e.since.version}_`, '');
    const desc = htmlToText(e.description);
    if (desc) lines.push(desc, '');

    const inputs = e.inputs ?? [];
    const outputs = e.outputs ?? [];
    const methods = e.methods ?? [];
    const properties = e.properties ?? [];

    if (inputs.length) {
      lines.push(
        '### Inputs',
        '',
        '| Name | Type | Required | Default | Description |',
        '|------|------|----------|---------|-------------|'
      );
      for (const i of inputs)
        lines.push(
          `| ${i.name} | \`${escapeCell(i.type)}\` | ${i.required ? 'Yes' : ''} | ${i.defaultValue ? `\`${escapeCell(i.defaultValue)}\`` : ''} | ${escapeCell(htmlToText(i.description))} |`
        );
      lines.push('');
    }
    if (outputs.length) {
      lines.push('### Outputs', '', '| Name | Type | Description |', '|------|------|-------------|');
      for (const o of outputs)
        lines.push(`| ${o.name} | \`${escapeCell(o.type)}\` | ${escapeCell(htmlToText(o.description))} |`);
      lines.push('');
    }
    if (properties.length) {
      lines.push('### Properties', '', '| Name | Type | Description |', '|------|------|-------------|');
      for (const p of properties)
        lines.push(`| ${p.name} | \`${escapeCell(p.type)}\` | ${escapeCell(htmlToText(p.description ?? ''))} |`);
      lines.push('');
    }
    if (methods.length) {
      lines.push('### Methods', '');
      for (const m of methods) {
        const args = (m.args ?? []).map((a) => `${a.name}: ${a.type}`).join(', ');
        lines.push(`#### \`${m.name}(${args})\`${m.returnType ? ` => \`${m.returnType}\`` : ''}`, '');
        const md = htmlToText(m.description);
        if (md) lines.push(md, '');
      }
    }
  }
  return lines.join('\n');
}

// ── Fuzzy slug matching ────────────────────────────────────────────────────

/**
 * Find API doc entries that match a component slug.
 * Matches by source directory name and Angular selector using exact matching
 * (with singular/plural normalization).
 */
function findApiEntries(slug: string, apiDocs: Record<string, ApiDocEntry>): ApiDocEntry[] {
  const norm = slug.toLowerCase().replace(/-/g, '');
  const sing = norm.replace(/s$/, '');
  const results: ApiDocEntry[] = [];
  const seen = new Set<string>();

  for (const entry of Object.values(apiDocs)) {
    if (entry.type !== 'Component' && entry.type !== 'Directive' && entry.type !== 'Configuration') continue;
    // Configuration entries have no selector; match them by className/file dir.
    if (entry.type !== 'Configuration' && (!entry.selector || seen.has(entry.className))) continue;
    if (entry.type === 'Configuration' && seen.has(entry.className)) continue;

    const dirMatch = entry.fileName.match(/(?:lib\/angular|angular\/components\/src)\/([^/]+)\//);
    const dirKey = dirMatch?.[1].toLowerCase().replace(/-/g, '') ?? '';

    if (exactMatch(dirKey, norm, sing) || (entry.selector && selectorMatchesSlug(entry.selector, norm, sing))) {
      results.push(entry);
      seen.add(entry.className);
    }
  }
  return results;
}

/** Check if a key exactly matches the normalized or singularized slug. */
function exactMatch(key: string, norm: string, sing: string): boolean {
  return !!key && (key === norm || key === sing);
}

/**
 * Check if an Angular selector string matches a component slug.
 * Handles comma-separated selectors, element selectors (`df-sidenav`),
 * and attribute selectors (`[dfDatepickerRange]`). Strips the `df` prefix
 * before matching.
 */
function selectorMatchesSlug(selector: string, norm: string, sing: string): boolean {
  for (const part of selector.split(',')) {
    const attrMatch = part.match(/\[(\w+)\]/);
    for (const raw of [part.replace(/\[.*?\]/g, '').trim(), attrMatch?.[1]]) {
      if (!raw) continue;
      const stripped = raw.toLowerCase().replace(/-/g, '').replace(/^df/, '');
      if (exactMatch(stripped, norm, sing)) return true;
    }
  }
  return false;
}
