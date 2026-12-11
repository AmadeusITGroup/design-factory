/**
 * Verification tests for the generated AI documentation.
 *
 * These tests validate the on-disk output produced by `generate-ai-docs.ts`
 * without re-generating it. They catch common quality regressions: empty files,
 * leaked custom tags, broken demo links, etc.
 *
 * The spec iterates over both package bundles (`design-factory` and `angular`)
 * so that structural checks apply to every generated `.ai/` directory.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';
import matter from 'gray-matter';
import { OUTPUT_DIRS, resolvePackage } from './paths';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');

const BUNDLES = Object.entries(OUTPUT_DIRS) as [keyof typeof OUTPUT_DIRS, string][];

function hasEmptyCodeBlock(content: string): boolean {
  const codeBlocks = content.matchAll(/^```[^\r\n]*\r?\n([\s\S]*?)^```[ \t]*\r?$/gm);
  return Array.from(codeBlocks).some((match) => match[1].trim().length === 0);
}

describe('empty code block detection', () => {
  it('does not mistake adjacent populated blocks for an empty block', () => {
    expect(hasEmptyCodeBlock('```angular-html\n<df-tag>Paris</df-tag>\n```\n\n```ts\nremove(0);\n```')).toBe(false);
  });

  it.each(['', 'ts', 'angular-html'])('detects an empty block with language "%s"', (language) => {
    expect(hasEmptyCodeBlock(`\`\`\`${language}\n \t\n\`\`\``)).toBe(true);
  });

  it('detects an empty block after a populated block with CRLF line endings', () => {
    expect(hasEmptyCodeBlock('```ts\r\nremove(0);\r\n```\r\n\r\n```angular-html\r\n\r\n```')).toBe(true);
  });
});

/**
 * Sections that are empty in the portal source (e.g. image-only content that gets stripped).
 * These are content issues, not pipeline regressions.
 * Keys are `"<relative-path>:<1-based-line>"` relative to the bundle's AI_DIR.
 * Entries are scoped per package so that a known-empty from one bundle does not
 * suppress a real violation in the other.
 */
const KNOWN_EMPTY: Record<keyof typeof OUTPUT_DIRS, Set<string>> = {
  'design-factory': new Set<string>(),
  angular: new Set<string>()
};

for (const [pkg, dir] of BUNDLES) {
  const AI_DIR = path.isAbsolute(dir) ? dir : path.join(REPO_ROOT, dir);
  const DOCS_DIR = path.join(AI_DIR, 'docs');
  const COMPONENTS_DIR = path.join(DOCS_DIR, 'components');

  const allMdFiles = globSync(path.join(AI_DIR, '**', '*.md'));

  describe(`AI docs verification (${pkg})`, () => {
    it('does not package demo test files', () => {
      expect(globSync(path.join(DOCS_DIR, 'demos', '**', '*.spec.ts'))).toEqual([]);
    });

    it('index.md exists and has a components table with entries', () => {
      if (allMdFiles.length === 0) return;

      const indexPath = path.join(AI_DIR, 'index.md');
      expect(existsSync(indexPath), 'index.md should exist').toBe(true);

      const content = readFileSync(indexPath, 'utf8');
      expect(content).toContain('| Component |');

      const dataRows = content
        .split('\n')
        .filter((line) => line.startsWith('| ') && !line.startsWith('| Component') && !line.startsWith('|---'));
      expect(dataRows.length).toBeGreaterThan(0);
    });

    it('no empty files (0 bytes or whitespace-only)', () => {
      if (allMdFiles.length === 0) return;

      const emptyFiles: string[] = [];
      for (const file of allMdFiles) {
        const stat = statSync(file);
        if (stat.size === 0) {
          emptyFiles.push(path.relative(AI_DIR, file));
          continue;
        }
        const content = readFileSync(file, 'utf8');
        if (content.trim().length === 0) {
          emptyFiles.push(path.relative(AI_DIR, file));
        }
      }
      expect(emptyFiles, `Empty files found:\n${emptyFiles.join('\n')}`).toEqual([]);
    });

    it('no placeholder files (content is just "TODO")', () => {
      if (allMdFiles.length === 0) return;

      const todoFiles: string[] = [];
      for (const file of allMdFiles) {
        const content = readFileSync(file, 'utf8').trim();
        if (content === 'TODO') {
          todoFiles.push(path.relative(AI_DIR, file));
        }
      }
      expect(todoFiles, `Placeholder TODO files found:\n${todoFiles.join('\n')}`).toEqual([]);
    });

    it('no empty code blocks', () => {
      if (allMdFiles.length === 0) return;

      const violations: string[] = [];
      for (const file of allMdFiles) {
        const content = readFileSync(file, 'utf8');
        if (hasEmptyCodeBlock(content)) {
          violations.push(path.relative(AI_DIR, file));
        }
      }
      expect(violations, `Files with empty code blocks:\n${violations.join('\n')}`).toEqual([]);
    });

    it('no empty sections (heading followed by same-or-higher-level heading with no content)', () => {
      if (allMdFiles.length === 0) return;

      const knownEmpty = KNOWN_EMPTY[pkg];
      const violations: string[] = [];
      for (const file of allMdFiles) {
        const content = readFileSync(file, 'utf8');
        const lines = content.split('\n');

        for (let i = 0; i < lines.length; i++) {
          const headingMatch = lines[i].match(/^(#{1,6})\s+/);
          if (!headingMatch) continue;

          const level = headingMatch[1].length;

          // Scan lines after this heading to determine if the section has content.
          // Stop at the first non-empty line or at the next heading.
          let nextHeadingLevel: number | null = null;
          let foundContent = false;
          for (let j = i + 1; j < lines.length; j++) {
            const nextHeadingMatch = lines[j].match(/^(#{1,6})\s+/);
            if (nextHeadingMatch) {
              nextHeadingLevel = nextHeadingMatch[1].length;
              break;
            }
            if (lines[j].trim().length > 0) {
              foundContent = true;
              break;
            }
          }

          if (nextHeadingLevel !== null && nextHeadingLevel <= level && !foundContent) {
            const key = `${path.relative(AI_DIR, file)}:${i + 1}`;
            if (!knownEmpty.has(key)) {
              violations.push(key);
            }
          }
        }
      }
      expect(violations, `Empty sections found:\n${violations.join('\n')}`).toEqual([]);
    });

    it('no leaked YAML frontmatter', () => {
      if (allMdFiles.length === 0) return;

      const violations: string[] = [];
      for (const file of allMdFiles) {
        const content = readFileSync(file, 'utf8');
        if (content.startsWith('---')) {
          violations.push(path.relative(AI_DIR, file));
        }
      }
      expect(violations, `Files with leaked YAML frontmatter:\n${violations.join('\n')}`).toEqual([]);
    });

    it('no remaining DF custom tags in component docs', () => {
      if (allMdFiles.length === 0) return;

      const componentMdFiles = globSync(path.join(COMPONENTS_DIR, '**', '*.md'));
      const violations: string[] = [];
      const customTagPattern = /<df-(?:md|demo)-[^>]*>/;

      for (const file of componentMdFiles) {
        const content = readFileSync(file, 'utf8');
        const match = content.match(customTagPattern);
        if (match) {
          violations.push(`${path.relative(AI_DIR, file)}: ${match[0]}`);
        }
      }
      expect(violations, `Files with leaked DF custom tags:\n${violations.join('\n')}`).toEqual([]);
    });

    it('all demo links resolve to existing directories on disk', () => {
      if (allMdFiles.length === 0) return;

      const componentMdFiles = globSync(path.join(COMPONENTS_DIR, '**', '*.md'));
      const broken: string[] = [];
      const demoLinkPattern = /\[docs\/demos\/[^\]]+\]\(([^)]+)\)/g;

      for (const file of componentMdFiles) {
        const content = readFileSync(file, 'utf8');
        let match;
        while ((match = demoLinkPattern.exec(content)) !== null) {
          const linkTarget = match[1].replace(/\/$/, '');
          const resolved = path.resolve(path.dirname(file), linkTarget);
          if (!existsSync(resolved) || !statSync(resolved).isDirectory()) {
            broken.push(`${path.relative(AI_DIR, file)}: ${match[0]} -> ${path.relative(AI_DIR, resolved)}`);
          }
        }
      }
      expect(broken, `Broken demo links:\n${broken.join('\n')}`).toEqual([]);
    });

    if (pkg === 'design-factory') {
      it('keeps deprecated Slider demo families in separate output namespaces', () => {
        const sliderDemoDir = path.join(DOCS_DIR, 'demos', 'slider-deprecated');
        const expectedDemoDirs = ['agnosui/simple', 'ngx-slider/simple'];

        for (const expectedDemoDir of expectedDemoDirs) {
          expect(existsSync(path.join(sliderDemoDir, expectedDemoDir))).toBe(true);
        }
      });

      it('keeps deprecated Table docs and both demo families in the legacy bundle only', () => {
        const tableDocDir = path.join(COMPONENTS_DIR, 'table-deprecated');
        const tableDemoDir = path.join(DOCS_DIR, 'demos', 'table-deprecated');
        for (const [page, variant, source] of [
          ['basic.md', 'basic/expandable', 'tables-expandable.ts'],
          ['complex.md', 'ag-grid/expandable', 'tableaggrid-expandable.ts']
        ]) {
          expect(readFileSync(path.join(tableDocDir, page), 'utf8')).toContain(
            `docs/demos/table-deprecated/${variant}/`
          );
          expect(existsSync(path.join(tableDemoDir, variant, source))).toBe(true);
        }
        expect(existsSync(path.join(OUTPUT_DIRS.angular, 'docs', 'components', 'table'))).toBe(false);
        expect(existsSync(path.join(OUTPUT_DIRS.angular, 'docs', 'components', 'table-deprecated'))).toBe(false);
      });

      it('every doc of a deprecated component carries a CRITICAL banner with accurate replacement guidance', () => {
        if (allMdFiles.length === 0) return;

        // The banner must appear on EVERY file, not just one: an AI agent often
        // retrieves a single doc by path (e.g. api.md) and must always see the warning.
        const violations: string[] = [];
        for (const dir of globSync(path.join(COMPONENTS_DIR, '*-deprecated'))) {
          const portalPage = path.join(
            REPO_ROOT,
            'projects/portal/portal-app/pages/components',
            `${path.basename(dir)}.md`
          );
          const hasReplacement = matter(readFileSync(portalPage, 'utf8')).data.replacedBy !== null;
          const docs = globSync(path.join(dir, '*.md'));
          if (docs.length === 0) {
            violations.push(`${path.relative(AI_DIR, dir)} (no docs)`);
            continue;
          }
          for (const f of docs) {
            const [banner] = readFileSync(f, 'utf8').split('\n\n', 1);
            if (
              !banner.includes('CRITICAL') ||
              (hasReplacement
                ? !banner.includes('@design-factory/angular')
                : !banner.includes('No Design Factory replacement is available.'))
            ) {
              violations.push(path.relative(AI_DIR, f));
            }
          }
        }
        expect(violations, `Deprecated docs missing CRITICAL banner:\n${violations.join('\n')}`).toEqual([]);
      });

      it('deprecated component docs never contain a duplicated CRITICAL banner', () => {
        if (allMdFiles.length === 0) return;

        const duplicated: string[] = [];
        for (const file of globSync(path.join(COMPONENTS_DIR, '*-deprecated', '*.md'))) {
          const content = readFileSync(file, 'utf8');
          const count = content.split('CRITICAL — DEPRECATED COMPONENT').length - 1;
          if (count > 1) duplicated.push(`${path.relative(AI_DIR, file)} (${count} banners)`);
        }
        expect(duplicated, `Files with a stacked deprecation banner:\n${duplicated.join('\n')}`).toEqual([]);
      });
    }

    if (pkg === 'angular') {
      it('components with a portal developer.md include it in the bundle', () => {
        // developer.md is the richest new-component usage doc; it must not be skipped.
        const compDirs = readdirSync(COMPONENTS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory());
        const missing: string[] = [];
        for (const d of compDirs) {
          const portalDeveloper = path.join(
            REPO_ROOT,
            'projects/portal/portal-app/pages/components',
            d.name,
            'developer.md'
          );
          if (existsSync(portalDeveloper)) {
            // Skip portal developer.md stubs — the generator drops files whose content (after stripping frontmatter) is 'TODO'.
            const raw = readFileSync(portalDeveloper, 'utf8');
            const body = raw.replace(/^---[\s\S]*?---\n?/, '').trim();
            if (body === 'TODO') continue;
            if (!existsSync(path.join(COMPONENTS_DIR, d.name, 'developer.md'))) {
              missing.push(d.name);
            }
          }
        }
        expect(missing, `Components missing developer.md in bundle:\n${missing.join('\n')}`).toEqual([]);
      });
    }
  });
}

describe('AI docs cross-cutting sweep', () => {
  const PORTAL_COMPONENTS = path.join(REPO_ROOT, 'projects/portal/portal-app/pages/components');

  it('every non-skip portal component lands in exactly one bundle', () => {
    // Skip when neither bundle has been generated (e.g. a partial local run);
    // the test only makes sense once the .ai/ directories exist on disk.
    const anyBundleGenerated = Object.values(OUTPUT_DIRS).some((dir) => existsSync(path.join(dir, 'docs/components')));
    if (!anyBundleGenerated) return;

    const SKIP = new Set(['overview']);
    const pages = globSync(path.join(PORTAL_COMPONENTS, '*.md'))
      .map((f) => path.basename(f, '.md'))
      .filter((s) => !SKIP.has(s));

    const missing: string[] = [];
    const duplicated: string[] = [];
    for (const slug of pages) {
      const fm = matter(readFileSync(path.join(PORTAL_COMPONENTS, `${slug}.md`), 'utf8')).data;
      const pkg = resolvePackage(fm);
      const here = existsSync(path.join(OUTPUT_DIRS[pkg], 'docs/components', slug));
      const other = existsSync(
        path.join(OUTPUT_DIRS[pkg === 'angular' ? 'design-factory' : 'angular'], 'docs/components', slug)
      );
      if (!here) missing.push(`${slug} (expected in ${pkg})`);
      if (other) duplicated.push(slug);
    }
    expect(missing, `Components missing from their bundle:\n${missing.join('\n')}`).toEqual([]);
    expect(duplicated, `Components present in both bundles:\n${duplicated.join('\n')}`).toEqual([]);
  });

  it('each bundle index lists exactly the components generated', () => {
    for (const [, dir] of Object.entries(OUTPUT_DIRS)) {
      if (!existsSync(path.join(dir, 'index.md'))) continue;
      const index = readFileSync(path.join(dir, 'index.md'), 'utf8');
      const generated = existsSync(path.join(dir, 'docs/components'))
        ? readdirSync(path.join(dir, 'docs/components'))
        : [];
      for (const slug of generated) {
        expect(index, `index for ${dir} missing entry for ${slug}`).toContain(`components/${slug}/`);
      }
    }
  });
});
