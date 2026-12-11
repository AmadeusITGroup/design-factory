/**
 * Path constants for the AI docs pipeline.
 *
 * All paths are resolved relative to the repository root using `import.meta.url`.
 * Source paths point into the portal project. Output paths are per-package (see OUTPUT_DIRS):
 * components with `package: angular` in their frontmatter are written to
 * `projects/angular/components/.ai/`, all others to `projects/design-factory/.ai/`.
 */
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const PORTAL_APP = path.join(REPO_ROOT, 'projects', 'portal', 'portal-app');

/** Portal component pages directory (contains `{slug}.md` and `{slug}/` subdirs) */
export const PAGES_DIR = path.join(PORTAL_APP, 'pages');
/** Portal component page directory (contains `{slug}.md` frontmatter and `{slug}/` subdirs with examples, overview, etc.) */
export const COMPONENTS_DIR = path.join(PAGES_DIR, 'components');
/** Portal demo source directory (contains per-component demo variant directories) */
export const DEMOS_SRC_DIR = path.join(REPO_ROOT, 'projects', 'portal', 'demos', 'src');
/** Paths to all three demo-list JSON files (standard, iframe, CSR) */
export const DEMO_LIST_PATHS = [
  path.join(DEMOS_SRC_DIR, 'demo-list.json'),
  path.join(DEMOS_SRC_DIR, 'iframe-demo-list.json'),
  path.join(DEMOS_SRC_DIR, 'csr-demo-list.json')
];
/** AI doc bundle owner packages. */
export type AiPackage = 'design-factory' | 'angular';

/** Root output directory for each package's `.ai/` bundle (package root, copied to dist via ng-packagr assets). */
export const OUTPUT_DIRS: Record<AiPackage, string> = {
  'design-factory': path.join(REPO_ROOT, 'projects', 'design-factory', '.ai'),
  angular: path.join(REPO_ROOT, 'projects', 'angular', 'components', '.ai')
};

/** A demo source directory and its optional destination namespace in AI docs. */
export interface DemoSourceDirectory {
  source: string;
  output?: string;
}

type DemoSourceMapping = string | DemoSourceDirectory;

/** Resolve which package owns a component from its portal-page frontmatter. Absent/other → legacy default. */
export function resolvePackage(frontmatter: { package?: string }): AiPackage {
  return frontmatter.package === 'angular' ? 'angular' : 'design-factory';
}

/** Markdown files in the components directory that are not actual components */
export const SKIP_COMPONENTS = new Set(['overview']);

/**
 * Maps component slug to the demo source directory name(s).
 * Only entries where the demo directory name differs from the component slug
 * need to be listed (e.g. `button` -> `buttons`, `card` -> `cards`).
 * Use an array when a component's demos span multiple source directories.
 */
export const SLUG_TO_DEMO_DIR: Record<string, DemoSourceMapping | DemoSourceMapping[]> = {
  'breadcrumb-deprecated': 'breadcrumbs-deprecated',
  'checkbox-deprecated': 'checkbox-deprecated',
  form: 'forms',
  'image-deprecated': 'images-deprecated',
  'input-deprecated': 'inputs-deprecated',
  link: 'links',
  'navbar-deprecated': 'navbar',
  // The deprecated separator page reuses the legacy `separator/` demos; there is no
  // dedicated `separator-deprecated/` demo source dir (same case as `navbar-deprecated`).
  'separator-deprecated': 'separator',
  'slider-deprecated': [
    { source: 'slider-deprecated/ngx-slider', output: 'ngx-slider' },
    { source: 'slider-deprecated/agnosui', output: 'agnosui' }
  ],
  'table-deprecated': [
    { source: 'tables-deprecated', output: 'basic' },
    { source: 'tableaggrid-deprecated', output: 'ag-grid' }
  ]
};

/** Return the demo source directories for a component, normalizing shorthand mappings. */
export function getDemoSourceDirectories(slug: string): DemoSourceDirectory[] {
  const mapping = SLUG_TO_DEMO_DIR[slug] ?? slug;
  const entries: DemoSourceMapping[] = Array.isArray(mapping) ? mapping : [mapping];
  return entries.map((entry) => (typeof entry === 'string' ? { source: entry } : entry));
}
