/**
 * Main script for generating AI-optimized documentation from the Design Factory portal.
 *
 * Reads component markdown, demo source files, and API docs from the portal,
 * then writes structured output to TWO per-package bundles.
 *
 * Components with `package: angular` in their frontmatter are routed to
 * `projects/angular/components/.ai/`. All others go to `projects/design-factory/.ai/`.
 *
 * Output structure (per package):
 *   .ai/
 *     index.md                          -- component catalog with links
 *     docs/components/{slug}/           -- per-component markdown (examples, overview, api, ...)
 *     docs/demos/{slug}/{variant}/*.ts  -- demo source files (.ts + .html)
 *
 * Run: `npm run generate-ai-docs -w projects/angular/components` to generate
 * the next-generation bundle, or run `npm run build` to generate both bundles.
 *
 * Package targeting: pass `--package <design-factory|angular>` to generate only
 * that bundle. The two `generate-ai-docs` wireit tasks (one per package) each pass
 * their own target so they can run concurrently without racing on shared output
 * directories — each invocation owns exactly the directory its wireit `output`
 * declares. With no `--package` argument, both bundles are generated (standalone runs).
 */
import { globSync, promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

import {
  COMPONENTS_DIR,
  DEMOS_SRC_DIR,
  OUTPUT_DIRS,
  AiPackage,
  getDemoSourceDirectories,
  resolvePackage,
  SKIP_COMPONENTS
} from './ai-docs/paths';
import { loadApiDocs, renderComponentApi, loadDemoTagInfo, DemoTagInfo } from './ai-docs/api-docs';
import {
  stripTagWrappers,
  transformExamples,
  hasDemoTags,
  inlineSourceTags,
  resolveReplacementSlug,
  deprecationBanner,
  BANNER_MARKER
} from './ai-docs/helpers';

/** Per-component docs output dir for a package. */
const compOut = (pkg: AiPackage) => path.join(OUTPUT_DIRS[pkg], 'docs', 'components');
/** Demo source output dir for a package. */
const demoOut = (pkg: AiPackage) => path.join(OUTPUT_DIRS[pkg], 'docs', 'demos');

// ── Copy raw docs ──────────────────────────────────────────────────────────

/**
 * Copy component markdown files from the portal pages into `.ai/docs/components/{slug}/`.
 * `examples.md` gets smart transformation (demo tags -> section headings with demo links,
 * dos/donts wrappers -> sub-headings). All other markdown files get basic tag stripping.
 */
const OVERRIDES_DIR = path.resolve(__dirname, 'ai-docs', 'overrides');

interface ComponentOverride {
  /** Alternative source file for examples (read from portal, processed with transformExamples) */
  examplesFile?: string;
  /** Portal source files to skip (in addition to the examplesFile and overridden files) */
  skipFiles?: Set<string>;
}

/**
 * Component markdown files that should never be copied into AI docs output.
 * These pages are developer-facing and may contain wrapped-demo references or
 * other content that is intentionally excluded from the AI docs bundle at the moment.
 */
const SKIP_FILES = new Set<string>([]);

/**
 * Per-component overrides for AI doc generation.
 * Static file overrides are placed in `scripts/ai-docs/overrides/{slug}/`.
 */
const COMPONENT_OVERRIDES: Record<string, ComponentOverride> = {
  'waves-of-progress-deprecated': {
    skipFiles: new Set(['examples.md'])
  }
};

async function copyComponentDocs(pkg: AiPackage, slugs: string[], tagInfo: Map<string, DemoTagInfo>) {
  for (const slug of slugs) {
    const destDir = path.join(compOut(pkg), slug);
    await fs.mkdir(destDir, { recursive: true });
    const override = COMPONENT_OVERRIDES[slug];

    if (override) {
      // Copy static override files (e.g. overview.md, module.md)
      const overrideDir = path.join(OVERRIDES_DIR, slug);
      const overrideFiles = globSync(path.join(overrideDir, '*.md'));
      const overriddenNames = new Set(overrideFiles.map((f) => path.basename(f)));
      for (const f of overrideFiles) {
        await fs.copyFile(f, path.join(destDir, path.basename(f)));
      }

      // Generate examples.md from alternative source file
      if (override.examplesFile) {
        const raw = await fs.readFile(path.join(COMPONENTS_DIR, slug, override.examplesFile), 'utf8');
        const { content } = matter(raw);
        const transformed = transformExamples(content, slug, tagInfo);
        if (transformed) await fs.writeFile(path.join(destDir, 'examples.md'), transformed, 'utf8');
      }

      // Copy remaining portal files, skipping overridden ones
      const skipFiles = new Set([...SKIP_FILES, ...(override.skipFiles ?? []), ...overriddenNames]);
      for (const file of globSync(path.join(COMPONENTS_DIR, slug, '*.md'))) {
        const name = path.basename(file);
        if (skipFiles.has(name)) continue;
        const raw = inlineSourceTags(await fs.readFile(file, 'utf8'), path.dirname(file));
        const content =
          name === 'examples.md' || hasDemoTags(raw) ? transformExamples(raw, slug, tagInfo) : stripTagWrappers(raw);
        if (content && content !== 'TODO') await fs.writeFile(path.join(destDir, name), content, 'utf8');
      }
      continue;
    }

    for (const file of globSync(path.join(COMPONENTS_DIR, slug, '*.md'))) {
      const raw = inlineSourceTags(await fs.readFile(file, 'utf8'), path.dirname(file));
      const name = path.basename(file);
      if (SKIP_FILES.has(name)) continue;
      const content =
        name === 'examples.md' || hasDemoTags(raw) ? transformExamples(raw, slug, tagInfo) : stripTagWrappers(raw);
      if (content && content !== 'TODO') await fs.writeFile(path.join(destDir, name), content, 'utf8');
    }
  }
}

/**
 * Copy demo `.ts` and `.html` source files into `.ai/docs/demos/{slug}/{variant}/`.
 * Uses {@link getDemoSourceDirectories} to map component slugs to their demo source directory
 * names when they differ (e.g. `button` -> `buttons/`).
 *
 * Rule B: Demo sources are packaged for ALL components (both packages) because
 * developer.md inline snippets do not fully cover demo source code (component classes, signals, forms).
 */
async function copyDemoSources(pkg: AiPackage, slugs: string[]) {
  for (const slug of slugs) {
    const demoDirs = getDemoSourceDirectories(slug);

    for (const demoDir of demoDirs) {
      const srcDir = path.join(DEMOS_SRC_DIR, demoDir.source);
      let variants: import('fs').Dirent[];
      try {
        variants = await fs.readdir(srcDir, { withFileTypes: true });
      } catch {
        continue;
      }

      for (const v of variants) {
        if (!v.isDirectory()) continue;
        // Exclude *.spec.ts test files — they are not usage examples and must not
        // ship to consumers in the published .ai bundle.
        const files = globSync(path.join(srcDir, v.name, '**/*.{ts,html}'), {
          exclude: (file) => file.endsWith('.spec.ts')
        });
        if (!files.length) continue;
        const dest = path.join(demoOut(pkg), slug, ...(demoDir.output ? [demoDir.output] : []), v.name);
        await fs.mkdir(dest, { recursive: true });
        for (const f of files) await fs.copyFile(f, path.join(dest, path.basename(f)));
      }
    }
  }
}

// ── Renderers ──────────────────────────────────────────────────────────────

/**
 * Render `index.md` — the top-level component catalog.
 * Lists all components in a table with links to their docs and demos directories.
 */
function renderIndex(components: { slug: string; title: string; description: string }[]): string {
  const rows = components
    .map(
      (c) => `| ${c.title} | ${c.description} | [docs](docs/components/${c.slug}/) | [demos](docs/demos/${c.slug}/) |`
    )
    .join('\n');

  return `# Design Factory -- AI Documentation

This documentation is auto-generated from the Design Factory portal.

## Components

| Component | Description | Docs | Demos |
|-----------|-------------|------|-------|
${rows}

Each component directory includes an \`api.md\` with selectors, inputs, and outputs (when available).

## Usage rules

- Always use Design Factory CSS classes and Angular components instead of custom implementations.
- Use design tokens (CSS custom properties) for colors, spacing, and typography -- never hard-code values.
- Follow the do/don't guidelines in each component doc.
- Components prefixed with \`df-\` are Angular components; CSS-only components use Bootstrap-style class names.
`;
}

// ── Main ───────────────────────────────────────────────────────────────────

async function main() {
  const apiDocs = loadApiDocs();
  const tagInfo = await loadDemoTagInfo();

  const allSlugs = globSync(path.join(COMPONENTS_DIR, '*.md'))
    .sort()
    .map((f) => path.basename(f, '.md'))
    .filter((s) => !SKIP_COMPONENTS.has(s));

  // Read frontmatter once per slug; partition into per-package buckets.
  const buckets: Record<AiPackage, { slug: string; title: string; description: string }[]> = {
    'design-factory': [],
    angular: []
  };
  for (const slug of allSlugs) {
    const { data } = matter(await fs.readFile(path.join(COMPONENTS_DIR, `${slug}.md`), 'utf8'));
    const pkg = resolvePackage(data);
    buckets[pkg].push({ slug, title: data.title ?? slug, description: data.description ?? '' });
  }

  // Resolve which bundle(s) to generate. Each wireit task targets a single
  // package via `--package`, so the two tasks never write the same directory
  // concurrently. Note: the angular bucket is always partitioned (above) even
  // when only the design-factory bundle is generated, so deprecation-banner
  // replacement validation can resolve against the full angular slug set.
  // Accept both `--package angular` (space) and `--package=angular` (equals) forms.
  const pkgArgIndex = process.argv.indexOf('--package');
  const pkgArgEq = process.argv.find((a) => a.startsWith('--package='));
  const requested = pkgArgEq
    ? pkgArgEq.slice('--package='.length)
    : pkgArgIndex !== -1
      ? process.argv[pkgArgIndex + 1]
      : undefined;
  if (requested !== undefined && requested !== 'design-factory' && requested !== 'angular') {
    throw new Error(`Invalid --package '${requested}'. Expected 'design-factory' or 'angular'.`);
  }
  const targets: AiPackage[] = requested ? [requested as AiPackage] : (Object.keys(buckets) as AiPackage[]);

  for (const pkg of targets) {
    const components = buckets[pkg];
    const slugs = components.map((c) => c.slug);
    // Clean the bundle's output dirs first so generation is deterministic and
    // independent of any prior run. Without this, the deprecation banner (which is
    // prepended to an existing file) could stack across runs, and renamed or
    // unflagged components could leave orphaned docs behind.
    await fs.rm(compOut(pkg), { recursive: true, force: true });
    await fs.rm(demoOut(pkg), { recursive: true, force: true });
    await fs.mkdir(compOut(pkg), { recursive: true });
    await fs.mkdir(demoOut(pkg), { recursive: true });
    await copyComponentDocs(pkg, slugs, tagInfo);
    await copyDemoSources(pkg, slugs);

    let apiCount = 0;
    for (const { slug, title } of components) {
      const md = renderComponentApi(slug, title, apiDocs);
      if (md) {
        await fs.writeFile(path.join(compOut(pkg), slug, 'api.md'), md, 'utf8');
        apiCount++;
      }
    }

    if (pkg === 'design-factory') {
      for (const { slug, title } of components.filter((c) => c.slug.endsWith('-deprecated'))) {
        const { data } = matter(await fs.readFile(path.join(COMPONENTS_DIR, `${slug}.md`), 'utf8'));
        const replacementSlug = resolveReplacementSlug(slug, data);
        const replacement = buckets.angular.find((c) => c.slug === replacementSlug);
        if (replacementSlug !== null && !replacement) {
          throw new Error(
            `Deprecated component '${slug}' resolves to replacement '${replacementSlug}', which is not present in the @design-factory/angular bundle. ` +
              `Add 'package: angular' to pages/components/${replacementSlug}.md, or set 'replacedBy' on ${slug}.md.`
          );
        }
        const banner = deprecationBanner(title, replacement);
        // Prepend the banner to EVERY doc of the deprecated component. An AI agent
        // often retrieves a single file by path (e.g. api.md), so the CRITICAL
        // warning must appear on each one, not only a primary doc. The prepend is
        // idempotent (skipped if the banner is already present) so it never stacks.
        const destDir = path.join(compOut(pkg), slug);
        const docs = globSync(path.join(destDir, '*.md'));
        if (docs.length === 0) {
          // No docs were copied for this deprecated component — still surface the warning.
          await fs.writeFile(path.join(destDir, 'overview.md'), banner, 'utf8');
        } else {
          for (const p of docs) {
            const content = await fs.readFile(p, 'utf8');
            if (content.includes(BANNER_MARKER)) continue;
            await fs.writeFile(p, banner + content, 'utf8');
          }
        }
      }
    }

    await fs.writeFile(path.join(OUTPUT_DIRS[pkg], 'index.md'), renderIndex(components), 'utf8');
    console.log(`Generated AI docs for '${pkg}' (${slugs.length} components, ${apiCount} with api.md).`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
