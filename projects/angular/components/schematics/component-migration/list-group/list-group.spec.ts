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
import * as ts from 'typescript';
import { addNamedImports, editArrayIdentifierImports } from '../shared/import-edits';
import { applyTemplateEdits, findTemplateElements, TemplateEdit } from '../shared/template-edits';
import { classifyListGroup, getAllListGroups } from './steps/classification';
import { formatListGroupSourceEdits, insertListGroupAttributes } from './steps/formatting';
import { listGroupMigration } from './migration';

describe('migrate-list-group schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('counts outermost list group usages and orphan items without reporting other component migrations', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app', scan: true }, context.tree);

    assert.ok(context.logs.includes('list-group: 43 usages'));
    assert.ok(!context.logs.some((message) => message.startsWith('breadcrumb:')));
  });

  it('converts mechanical groups and static/button/link items', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'mechanical-list-group.component.ts');
  });

  it('migrates active, aria-current, routerLinkActive and disabled states', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'states-list-group.component.ts');
  });

  it('migrates items and groups inside control flow blocks and structural directives', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'control-flow-list-group.component.ts');
  });

  it('keeps unsupported items in partial mode with targeted TODOs', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'partial-list-group.component.ts');
  });

  it('adds AI TODOs for placeholder links, clickable rows, dynamic classes, utilities and nested controls', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'ai-todos-list-group.component.ts');
  });

  it('converts exact rich rows to structured parts and flags other layout rows', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'structured-list-group.component.ts');
  });

  it('skips unsupported groups with group-level TODOs and leaves their markup untouched', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skipped-list-group.component.ts');
  });

  it('migrates orphan items with a TODO for their parent group, and flags standalone layout variants', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'orphan-list-group.component.ts');
  });

  it('flags group children that may render items from another template and skips groups without items', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'external-items-list-group.component.ts');
  });

  it('adds list group imports to the declaring module for non-standalone components', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-list-group.component.html');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-list-group.component.ts');
    expectTestCaseOutputFile(context.tree, __dirname, 'non-standalone-list-group.module.ts');
  });

  it('marks legacy list group style selectors for review', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'styles-list-group.component.scss');
    expectTestCaseOutputFile(context.tree, __dirname, 'styles-list-group.component.ts');
  });

  it('migrates skip links groups and adds a human TODO', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'skip-links-list-group.component.ts');
  });

  it('adds a TODO for indirect component imports', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);

    expectTestCaseOutputFile(context.tree, __dirname, 'indirect-list-group.component.ts');
  });

  it('does not write the AI handoff on scan and writes a guide covering every TODO code otherwise', async () => {
    await runner.runSchematic('migrate-list-group', { project: 'app', scan: true }, context.tree);
    assert.equal(context.tree.exists('/.df-migration/list-group/guide.md'), false);

    await runner.runSchematic('migrate-list-group', { project: 'app' }, context.tree);
    assert.ok(context.tree.exists('/.df-migration/prompt.md'));
    const guide = context.tree.readContent('/.df-migration/list-group/guide.md');
    const sources = ['migration.ts', ...readdirSync(join(__dirname, 'steps')).map((file) => `steps/${file}`)];
    const codes = new Set(
      sources.flatMap((file) => [...readFileSync(join(__dirname, file), 'utf8').matchAll(/'(list-group\.[a-z-]+)'/g)])
    );
    assert.ok(codes.size >= 20);
    for (const [, code] of codes) {
      assert.ok(guide.includes(`### \`${code}\``), `guide is missing ${code}`);
    }
  });

  it('does not duplicate TODOs when run repeatedly', async () => {
    await expectSchematicIdempotent(runner, 'migrate-list-group', context);
  });

  it('produces every TODO code in at least one fixture', () => {
    const sources = ['migration.ts', ...readdirSync(join(__dirname, 'steps')).map((file) => `steps/${file}`)];
    const codes = new Set(
      sources.flatMap((file) =>
        [...readFileSync(join(__dirname, file), 'utf8').matchAll(/'(list-group\.[a-z-]+)'/g)].map((match) => match[1])
      )
    );
    const outputDir = join(__dirname, 'test-cases', 'output');
    const outputs = readdirSync(outputDir)
      .map((file) => readFileSync(join(outputDir, file), 'utf8'))
      .join('\n');
    const missing = [...codes].filter((code) => !outputs.includes(code));

    assert.deepEqual(missing, []);
  });
});

describe('list group classification', () => {
  function classify(template: string) {
    return classifyListGroup(getAllListGroups(template)[0].element);
  }

  function itemKinds(items: string): string[] {
    const result = classify(`<ul class="list-group">${items}</ul>`);
    assert.equal(result.kind, 'migrate');
    return result.kind === 'migrate' ? result.items.map((item) => item.kind) : [];
  }

  it('reports the first group blocker by priority', () => {
    const skipCode = (template: string) => {
      const result = classify(template);
      return result.kind === 'skip' ? result.todo.code : result.kind;
    };

    assert.equal(skipCode('<ul class="list-group" [ngClass]="x" role="listbox"></ul>'), 'list-group.dynamic-classes');
    assert.equal(skipCode('<ul class="list-group" role="listbox"></ul>'), 'list-group.listbox');
    assert.equal(
      skipCode('<mat-tree class="list-group"><li class="list-group-item" aria-selected="true"></li></mat-tree>'),
      'list-group.listbox'
    );
    assert.equal(skipCode('<mat-tree class="list-group"></mat-tree>'), 'list-group.custom-host');
    assert.equal(skipCode('<ul class="list-group list-group-horizontal-md"></ul>'), 'list-group.layout-variant');
    assert.equal(skipCode('<ol class="list-group list-group-numbered"></ol>'), 'list-group.layout-variant');
    assert.equal(skipCode('<ol class="list-group-numbered"></ol>'), 'list-group.layout-variant');
    assert.equal(skipCode('<div class="list-group"><app-row></app-row></div>'), 'list-group.no-items');
    assert.equal(skipCode('<div class="list-group"><div class="list-group-item"></div></div>'), 'migrate');
  });

  it('classifies each item kind', () => {
    assert.deepEqual(
      itemKinds(`
        <li class="list-group-item">Static</li>
        <button class="list-group-item list-group-item-action">Button</button>
        <a class="list-group-item" href="/home">Link</a>
        <a class="list-group-item" routerLink="/home">Link</a>
        <a class="list-group-item" href="#">Placeholder</a>
        <a class="list-group-item" href="javascript:void(0)">Placeholder</a>
        <a class="list-group-item" (click)="go()">Placeholder</a>
        <li class="list-group-item" (click)="go()">Clickable</li>
        <li class="list-group-item" role="button">Clickable</li>
        <div class="list-group-item" tabindex="0">Clickable</div>
        <li class="list-group-item"><input type="checkbox" /> Form</li>
        <li class="list-group-item form-check">Form</li>
        <li class="list-group-item list-group-item-danger">Colored</li>
        <li class="list-group-item" (keydown.enter)="go()">Keyboard</li>
        <li class="list-group-item" [tabindex]="i">Keyboard</li>
        <button class="list-group-item" tabindex="2">Keyboard</button>
        <li class="list-group-item" [ngClass]="x">Dynamic</li>
        <li class="list-group-item" [class.active]="a" [class.disabled]="d">State</li>
        <li class="list-group-item {{ cls }}">Interpolated</li>
        <li class="list-group-item" [class]="cls">Bound class</li>
        <app-row class="list-group-item">Custom host</app-row>
        <span class="list-group-item">Span host</span>
        <li class="list-group-item"><app-row class="list-group-item">Nested</app-row></li>
      `),
      [
        'static',
        'button',
        'link',
        'link',
        'placeholder-link',
        'placeholder-link',
        'placeholder-link',
        'clickable-row',
        'clickable-row',
        'clickable-row',
        'form-row',
        'form-row',
        'contextual-color',
        'keyboard',
        'keyboard',
        'keyboard',
        'dynamic-classes',
        'static',
        'static',
        'dynamic-classes',
        'custom-host',
        'custom-host',
        'static',
        'nested-item'
      ]
    );
  });
});

describe('list group formatting', () => {
  function insertAttributes(template: string, attributes: string[]): string {
    const edits: TemplateEdit[] = [];
    for (const element of findTemplateElements(template, (element) => element.name === 'li')) {
      insertListGroupAttributes(element, attributes, edits);
    }
    return applyTemplateEdits(template, edits);
  }

  function formatSource(content: string, createEdits: (sourceFile: ts.SourceFile) => TemplateEdit[]): string {
    const sourceFile = ts.createSourceFile('test.ts', content, ts.ScriptTarget.Latest, true);
    return applyTemplateEdits(content, formatListGroupSourceEdits(sourceFile, createEdits(sourceFile)));
  }

  it('inserts attributes with single spaces in a single-line tag', () => {
    assert.equal(
      insertAttributes('<li class="x">Item</li>', ['dfListGroupItem']),
      '<li class="x" dfListGroupItem>Item</li>'
    );
  });

  it('inserts one attribute per line in a multi-line tag', () => {
    assert.equal(
      insertAttributes('<li\n  class="x"\n  title="y">Item</li>', ['dfListGroupItem', 'active']),
      '<li\n  class="x"\n  title="y"\n  dfListGroupItem\n  active>Item</li>'
    );
    assert.equal(
      insertAttributes('<li\n  class="x"\n>Item</li>', ['dfListGroupItem']),
      '<li\n  class="x"\n  dfListGroupItem\n>Item</li>'
    );
  });

  it('moves the next attribute up when the attribute on the tag name line is removed', () => {
    const template =
      '<div class="list-group">\n  <button type="button"\n    class="list-group-item list-group-item-action"\n    (click)="go()">Go</button>\n  <button type="button"\n    class="list-group-item list-group-item-action">Only</button>\n</div>\n';

    assert.ok(
      listGroupMigration.migrateTemplate!(template).content.includes(
        '<button (click)="go()"\n    dfListGroupItem>Go</button>\n  <button dfListGroupItem>Only</button>'
      )
    );
  });

  it('adds the list group import after the last import', () => {
    const content = "// Angular imports\nimport { Component } from '@angular/core';\n\nexport class Test {}\n";

    assert.equal(
      formatSource(content, (sourceFile) =>
        addNamedImports(sourceFile, '@design-factory/angular/list-group', ['DfListGroup'])
      ),
      "// Angular imports\nimport { Component } from '@angular/core';\nimport { DfListGroup } from '@design-factory/angular/list-group';\n\nexport class Test {}\n"
    );
  });

  it('adds one symbol per line to a multi-line imports array', () => {
    const content = 'const imports = [\n  CommonModule,\n  RouterLink\n];\n';
    const createEdits = (sourceFile: ts.SourceFile) => {
      const array = (sourceFile.statements[0] as ts.VariableStatement).declarationList.declarations[0].initializer;
      return editArrayIdentifierImports(sourceFile, array as ts.ArrayLiteralExpression, [
        'DfListGroup',
        'DfListGroupItem'
      ]);
    };

    assert.equal(
      formatSource(content, createEdits),
      'const imports = [\n  CommonModule,\n  RouterLink,\n  DfListGroup,\n  DfListGroupItem\n];\n'
    );
    assert.equal(
      formatSource('const imports = [CommonModule];\n', createEdits),
      'const imports = [CommonModule, DfListGroup, DfListGroupItem];\n'
    );
  });
});
