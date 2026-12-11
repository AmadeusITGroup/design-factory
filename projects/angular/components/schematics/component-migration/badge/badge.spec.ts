import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';
import { BADGE_TODO_CODES } from './constants';
import { getBadgeCandidates } from './steps/classify';

function assertOrderMigration(output: string) {
  assert.match(output, /<button dfButton \(click\)="openInbox\(\)">\s+Inbox\s+<!-- TODO\(df-migration badge\.review\)/);
  assert.match(output, /<df-badge type="danger" size="sm">3<\/df-badge>\s+<\/button>/);
  assert.match(output, /<df-tag-button aria-label="Filter" \(click\)="filter\(\)">Filter<\/df-tag-button>/);
  assert.match(
    output,
    /<button dfButton appearance="outline" class="badge bg-success" \(click\)="select\(\)">Selected<\/button>/
  );
  assert.ok(!/<df-[\w-]+[^>]*dfButton/.test(output));
  assert.equal(output.match(/TODO\(df-migration button\.review\)/g)?.length, 2);
  assert.equal(output.match(/TODO\(df-migration badge\.native-interactive-host\)/g)?.length, 1);
  for (const symbol of ['DfButton', 'DfBadge', 'DfTagButton']) {
    assert.equal(output.match(new RegExp(`import \\{ ${symbol} \\}`, 'g'))?.length, 1, symbol);
    assert.match(output, new RegExp(`imports: \\[[^\\]]*\\b${symbol}\\b`), symbol);
  }
}

describe('migrate-badge schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts every legacy badge, skipped ones included, without reporting other migrations', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('badge: 90 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('button:')));
  });

  it('classifies legacy badges by target or skip code', () => {
    const classify = (html: string) => getBadgeCandidates(html).map((c) => c.target ?? c.skip);

    assert.deepEqual(classify('<span class="badge bg-info">A</span>'), ['badge']);
    assert.deepEqual(classify('<span class="badge" role="button" (click)="a()">A</span>'), ['tag-button']);
    assert.deepEqual(classify('<span class="badge df-closable"><button (click)="a()">x</button></span>'), ['tag']);
    assert.deepEqual(classify('<span class="badge df-closable">@if (c) {<button (click)="a()">x</button>}</span>'), [
      'badge.unsupported-close'
    ]);
    assert.deepEqual(
      classify('<span class="badge df-closable"><button [hidden]="!removable" (click)="a()">x</button></span>'),
      ['badge.unsupported-close']
    );
    assert.deepEqual(classify('<span class="badge df-closable"><button hidden (click)="a()">x</button></span>'), [
      'badge.unsupported-close'
    ]);
    assert.deepEqual(
      classify('<span class="badge df-closable"><button type="submit" (click)="a()">x</button></span>'),
      ['badge.unsupported-close']
    );
    assert.deepEqual(classify('<span class="badge df-closable"><button type="reset" (click)="a()">x</button></span>'), [
      'badge.unsupported-close'
    ]);
    assert.deepEqual(classify('<span class="badge df-closable"><button [type]="t" (click)="a()">x</button></span>'), [
      'badge.unsupported-close'
    ]);
    assert.deepEqual(
      classify(
        '<span class="badge df-closable" role="group"><span role="button" (click)="o()"></span><button (click)="a()">x</button></span>'
      ),
      ['badge.interactive-closable']
    );
    assert.deepEqual(
      classify(
        '<span class="badge df-closable" role="group"><span role="button"></span><button (click)="a()">x</button></span>'
      ),
      ['badge.interactive-review']
    );
    assert.deepEqual(
      classify('<div class="badge df-closable"><button [dfManageBadgeEventsSelect]="[clear, item]">x</button></div>'),
      ['badge.unsupported-close']
    );
    assert.deepEqual(
      classify(
        '<div class="badge df-closable" role="group"><span role="button" [dfManageBadgeEventsSelect]="[clear, item]">a</span><button [dfManageBadgeEventsSelect]="[clear, item]">x</button></div>'
      ),
      ['badge.interactive-review']
    );
    assert.deepEqual(
      classify('<span class="badge df-closable" (click)="o()"><button (click)="a()">x</button></span>'),
      ['badge.interactive-closable']
    );
    assert.deepEqual(classify('<a class="badge" href="#">A</a>'), ['badge.native-interactive-host']);
    assert.deepEqual(classify('<button class="badge" type="submit">A</button>'), ['badge.native-interactive-host']);
    assert.deepEqual(classify('<button class="badge" type="button" (click)="a()">A</button>'), ['tag-button']);
    assert.deepEqual(classify('<button class="badge" (click)="a()">A</button>'), ['tag-button']);
    assert.deepEqual(classify('<button class="btn btn-primary badge" type="button">A</button>'), [
      'badge.native-interactive-host'
    ]);
    assert.deepEqual(classify('<button dfButton class="badge">A</button>'), ['badge.native-interactive-host']);
    assert.deepEqual(classify('<span class="badge" role="button" dfIconButton>A</span>'), [
      'badge.native-interactive-host'
    ]);
    assert.deepEqual(classify('<span class="badge" (click)="a()">A</span>'), ['badge.interactive-without-role']);
    assert.deepEqual(classify('<span class="badge df-badge-dot df-closable"><button (click)="a()">x</button></span>'), [
      'badge.dot-tag'
    ]);
    assert.deepEqual(classify('<span class="badge bg-primary">A</span>'), ['badge.unsupported-color']);
    assert.deepEqual(classify('<span class="badge bg-success df-badge-outline-danger">A</span>'), [
      'badge.unsupported-color'
    ]);
    assert.deepEqual(classify('<span class="badge" [class.bg-info]="x">A</span>'), ['badge.dynamic-classes']);
    assert.deepEqual(classify('<span class="badge bg-{{ t }}">A</span>'), ['badge.dynamic-classes']);
    assert.deepEqual(classify('<span class="badge" [class.custom]="x">A</span>'), ['badge']);
  });

  it('ignores migrated and unrelated elements', () => {
    const html = '<df-badge class="badge"></df-badge><df-tag class="badge"></df-tag><span class="not-badge"></span>';

    assert.deepEqual(getBadgeCandidates(html), []);
  });

  it('leaves a project without legacy badges unchanged and writes the guide', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'no-badge.component.ts');
    assert.match(context.tree.readContent('/.df-migration/badge/guide.md'), /### `badge\.style`/);
  });

  it('migrates read-only badges to df-badge with inputs, review TODOs and imports', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-badge.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'control-flow-badge.component.ts');
  });

  it('flags lossy mappings and leaves dynamic or skipped badges unchanged with a TODO', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'lossy-badge.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'dynamic-badge.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-badge.component.ts');
  });

  it('migrates interactive badges to df-tag-button with tag mappings, disabled state, aria-label and imports', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'tag-button-badge.component.ts');
  });

  it('migrates closable badges to df-tag with closeRequested, disabled state, aria-label and imports', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'closable-badge.component.ts');
  });

  it('adds badge and tag imports to a declaring NgModule', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-badge.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-badge.module.ts');
  });

  it('flags indirect standalone imports and legacy badge style selectors', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-imports-badge.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-badge.component.scss');
  });

  it('does not duplicate edits or TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-badge', context);
  });

  it('leaves badges on button hosts to migrate-button', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'order-badge.component.ts');
  });

  it('supports running button migration before badge migration', async () => {
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    assertOrderMigration(context.tree.readContent('/order-badge.component.ts'));
  });

  it('supports running badge migration before button migration', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);
    await runner.runSchematic('migrate-button', { project: 'app' }, context.tree);

    assertOrderMigration(context.tree.readContent('/order-badge.component.ts'));
  });

  it('covers every badge TODO code in unit fixtures', async () => {
    await runner.runSchematic('migrate-badge', { project: 'app' }, context.tree);

    const output = readdirSync(join(__dirname, 'test-cases', 'input'))
      .map((fileName) => context.tree.readContent(`/${fileName}`))
      .join('\n');

    for (const code of BADGE_TODO_CODES) {
      assert.ok(output.includes(`TODO(df-migration ${code})`), code);
    }
  });

  it('documents every badge TODO code in the guide', () => {
    const guide = readFileSync(join(__dirname, 'guide.md'), 'utf8');

    for (const code of BADGE_TODO_CODES) {
      assert.ok(guide.includes(`### \`${code}\``), code);
    }
  });
});
