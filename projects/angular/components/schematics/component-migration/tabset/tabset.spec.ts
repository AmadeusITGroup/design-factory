import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as ts from 'typescript';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';

const TABSET_TODO_CODES = [
  'tabset.ids',
  'tabset.selection-events',
  'tabset.keep-content',
  'tabset.closable',
  'tabset.programmatic-api',
  'tabset.non-tab-item',
  'tabset.routed',
  'tabset.outlet',
  'tabset.non-canonical-structure',
  'tabset.aria-label',
  'tabset.legacy-import',
  'tabset.indirect-component-imports',
  'tabset.appearance',
  'tabset.unsupported-variant',
  'tabset.no-content',
  'tabset.interactive-label',
  'tabset.tab-attributes',
  'tabset.style',
  'tabset.config'
];

describe('migrate-tabset schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts tabset usages without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('tabset: 32 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('accordion:')));
    assert.ok(!context.logs.some((message) => message.startsWith('dropdown:')));
  });

  it('migrates canonical local tabs, labels, ids, host attributes, and imports', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'basic-tabset.component.ts');
  });

  it('preserves structural directives, control flow, refs, and outlets around tabs', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'structural-tabset.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'edge-tabset.component.ts');
  });

  it('keeps quotes in migrated labels readable', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'label-quotes-tabset.component.ts');
  });

  it('migrates selection bindings and leaves event adaptations for the AI pass', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'events-tabset.component.ts');
  });

  it('keeps link handlers with side effects for the AI pass', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'side-effects-tabset.component.ts');
  });

  it('keeps nav template references for queries by name', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'string-query-tabset.component.ts');
  });

  it('migrates routed tabs to df-tabset-nav and dfTabLink', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'routed-tabset.component.ts');
  });

  it('migrates separate legacy outlets and marks unsupported outlet layouts', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'outlet-tabset.component.ts');
  });

  it('leaves unsupported nav patterns for AI or manual migration', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-tabset.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-tabset.component.ts');
  });

  it('marks representative nav style selectors for review', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'styled-tabset.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'styled-tabset.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'styled-tabset.component.scss');
    assert.match(context.tree.readContent('/.df-migration/tabset/guide.md'), /### `tabset\.style`/);
  });

  it('adds tabset imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-tabset.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-tabset.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-tabset.module.ts');
  });

  it('leaves indirect component imports for second-pass migration', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-tabset.component.ts');
  });

  it('marks legacy nav config usage for human review', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'config-tabset.ts');
  });

  it('removes unused legacy nav imports from files without tabsets', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'unused-imports-tabset.ts');
  });

  it('keeps exported legacy nav imports and imports of components with unknown templates', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'exported-imports-tabset.module.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'unknown-template-tabset.component.ts');
  });

  it('keeps migrated inline templates valid TypeScript', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    for (const fileName of readdirSync(join(__dirname, 'test-cases', 'input')).filter((name) => name.endsWith('.ts'))) {
      const { diagnostics } = ts.transpileModule(context.tree.readContent(`/${fileName}`), {
        fileName,
        reportDiagnostics: true
      });
      assert.deepStrictEqual(diagnostics?.map((diagnostic) => diagnostic.messageText) ?? [], [], fileName);
    }
  });

  it('does not duplicate TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-tabset', context);
  });

  it('covers every tabset TODO code in unit fixtures', async () => {
    await runner.runSchematic('migrate-tabset', { project: 'app' }, context.tree);

    const output = readdirSync(join(__dirname, 'test-cases', 'input'))
      .map((fileName) => context.tree.readContent(`/${fileName}`))
      .join('\n');

    for (const code of TABSET_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('documents every tabset TODO code in the guide', () => {
    const guide = readFileSync(join(__dirname, 'guide.md'), 'utf8');

    for (const code of TABSET_TODO_CODES) {
      assert.ok(guide.includes(`### \`${code}\``), code);
    }
  });
});
