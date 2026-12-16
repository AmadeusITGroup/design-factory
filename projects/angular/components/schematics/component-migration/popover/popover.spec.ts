import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';
import { popoverMigration } from './migration';

const POPOVER_TODO_CODES = [
  'popover.review',
  'popover.undecided-content',
  'popover.hover-trigger',
  'popover.custom-trigger',
  'popover.dynamic-triggers',
  'popover.custom-class',
  'popover.container',
  'popover.dynamic-placement',
  'popover.auto-close',
  'popover.open-close-delay',
  'popover.context',
  'popover.positioning',
  'popover.position-target',
  'popover.template-outlet',
  'popover.programmatic-api',
  'popover.open-context',
  'popover.legacy-import',
  'popover.config',
  'popover.style'
];

function typesPath(pkg: string, subpath: string): string {
  const manifestPath = require.resolve(`${pkg}/package.json`);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  return join(dirname(manifestPath), manifest.exports[subpath].types);
}

describe('migrate-popover schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
    const tsconfig = JSON.parse(readFileSync(join(__dirname, '../shared/test-cases/common/tsconfig.json'), 'utf8'));
    tsconfig.compilerOptions.paths = {
      '@angular/core': [typesPath('@angular/core', '.')],
      '@angular/core/testing': [typesPath('@angular/core', './testing')],
      '@angular/common': [typesPath('@angular/common', '.')],
      '@angular/forms': [typesPath('@angular/forms', '.')],
      '@ng-bootstrap/ng-bootstrap': [typesPath('@ng-bootstrap/ng-bootstrap', '.')],
      '@ng-bootstrap/ng-bootstrap/popover': [typesPath('@ng-bootstrap/ng-bootstrap', './popover')]
    };
    const serializedTsconfig = JSON.stringify(tsconfig, null, 2);
    context.tree.overwrite('/tsconfig.json', serializedTsconfig);
    writeFileSync(join(context.tmpDirPath, 'tsconfig.json'), serializedTsconfig);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts legacy popover content and orphan i18n markers', async () => {
    assert.equal(popoverMigration.countLegacyTemplateUsages('<span i18n-ngbPopover></span><b ngbPopover="x"></b>'), 2);
    await runner.runSchematic('migrate-popover', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('popover: 170 usages'), context.logs.join('\n'));
  });

  it('moves element targets onto the popover and flags CSS selectors for review', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'position-target-popover.component.ts');
  });

  it('migrates text-only and hover tooltip cases', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'tooltip-popover.component.ts');
  });

  it('migrates template references, titles, and conditional content', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'template-popover.component.ts');
  });

  it('inlines safe templates and preserves templates with unsafe references', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'inline-template-popover.component.ts');
  });

  it('escapes tooltip expressions in quoted inline templates', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'quoted-inline-template-popover.component.ts');
  });

  it('generates runtime branches for undecided content and titles', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'undecided-popover.component.ts');
  });

  it('moves structural directives to wrappers only when needed', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'structural-popover.component.ts');
  });

  it('marks unsupported options and preserves supported popover APIs', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'options-popover.component.ts');
  });

  it('adds popover imports to non-standalone declarations', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-popover.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-popover.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-popover.module.ts');
  });

  it('imports DfPopover when retyping an NgModule export', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'popover-exports.module.ts');
  });

  it('keeps the legacy popover module for remaining legacy usage', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'legacy-module-popover.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'legacy-module-popover.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'legacy-module-popover.module.ts');
  });

  it('retypes programmatic popovers without forcing unrelated hover text into a popover', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'programmatic-popover.component.ts');

    const outputPath = context.tree.files.find((filePath) => filePath.endsWith('/programmatic-popover.component.ts'));
    assert.ok(outputPath);
    const output = context.tree.readContent(outputPath);
    assert.match(output, /import \{[^}]*\bDfPopover\b[^}]*\} from '@design-factory\/angular\/popover';/s);
    assert.equal((output.match(/from '@design-factory\/angular\/popover';/g) ?? []).length, 1);
    assert.match(output, /dfTooltip="Unrelated hover text"/);
    assert.match(output, /dfTooltip="Only hover tooltip"/);
  });

  it('covers every popover TODO code in the unit fixtures', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);

    const output = context.tree.files.map((filePath) => context.tree.readContent(filePath)).join('\n');

    for (const code of POPOVER_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('retypes TestBed imports arrays to DfPopover', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'testbed-popover.setup.ts');

    const output = context.tree.readContent('/testbed-popover.setup.ts');
    assert.match(output, /\[FormsModule, NgbCollapse, DfPopover\]/);
    assert.match(output, /import \{ NgbCollapse \} from '@ng-bootstrap\/ng-bootstrap';/);
    assert.match(output, /import \{ DfPopover \} from '@design-factory\/angular\/popover';/);
    assert.doesNotMatch(output, /popover\.programmatic-api/);
    assert.doesNotMatch(output, /\bNgbPopover\b/);
  });

  it('marks legacy popover configuration for manual migration', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'config-popover.ts');
  });

  it('marks legacy popover styles for manual migration', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'styles-popover.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'styles-popover.component.scss');
  });

  it('removes orphan popover i18n markers', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    expectTestCaseOutputFile(context.tree, __dirname, 'orphan-i18n-popover.component.ts');
  });

  it('copies the popover migration guide', async () => {
    await runner.runSchematic('migrate-popover', { project: 'app' }, context.tree);
    assert.match(context.tree.readContent('/.df-migration/popover/guide.md'), /### `popover\.review`/);
  });

  it('documents every popover TODO code in the guide', () => {
    const guide = readFileSync(join(__dirname, 'guide.md'), 'utf8');

    for (const code of POPOVER_TODO_CODES) {
      assert.ok(guide.includes(`\`${code}\``), code);
    }
  });

  it('is idempotent', async () => {
    await expectSchematicIdempotent(runner, 'migrate-popover', context);
  });
});
