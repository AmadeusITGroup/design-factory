import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const migrationName = 'migrate-topnav-quick-action-search';
const runner = new SchematicTestRunner('migrations', require.resolve('../../migration.json'));

function createWorkspace(files: Record<string, string>) {
  const tree = new HostTree();
  tree.create(
    '/angular.json',
    JSON.stringify({
      version: 1,
      projects: {
        app: {
          root: '',
          sourceRoot: 'src',
          architect: {
            build: {
              builder: '@angular/build:application',
              options: { tsConfig: 'tsconfig.json', styles: ['src/styles.scss'] }
            }
          }
        }
      }
    })
  );
  tree.create(
    '/tsconfig.json',
    JSON.stringify({
      compilerOptions: { experimentalDecorators: true, types: [] },
      files: Object.keys(files).filter((file) => file.endsWith('.ts'))
    })
  );
  for (const [file, text] of Object.entries(files)) {
    tree.create(file, text);
  }
  return tree;
}

describe('version 23 TopNav quick-action search migration', () => {
  it('updates the portal inline template, replacing an aliased import without duplicating DfIcon', async () => {
    const tree = createWorkspace({
      'src/demo.ts': `
import { Component } from '@angular/core';
import { DfTopNavQuickActionSearch, DfTopNavQuickActionSearchInput as LegacyInput } from '@design-factory/angular/topnav';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  imports: [DfTopNavQuickActionSearch, LegacyInput, DfIcon],
  template: \`
    <df-topnav-quick-action-search>
      <ng-template>
        <input dfTopNavQuickActionSearchInput placeholder="Search" aria-label="Search" />
      </ng-template>
    </df-topnav-quick-action-search>
  \`
})
export class Demo {}
`
    });

    const result = await runner.runSchematic(migrationName, {}, tree);
    const source = result.readContent('/src/demo.ts');
    assert.ok(
      source.includes(`<df-input-group>
          <df-icon class="fal fa-search" aria-hidden="true" />
          <input dfInput type="search" placeholder="Search" aria-label="Search" />
        </df-input-group>`)
    );
    assert.match(source, /import \{ DfInput, DfInputGroup \} from '@design-factory\/angular\/input';/);
    assert.match(source, /imports: \[DfTopNavQuickActionSearch, DfIcon, DfInput, DfInputGroup\]/);
    assert.doesNotMatch(source, /LegacyInput|DfTopNavQuickActionSearchInput/);
  });

  it('preserves external typeahead bindings and updates scoped stylesheet overrides', async () => {
    const tree = createWorkspace({
      'src/app.ts': `
import { Component } from '@angular/core';
import { DfTopNavQuickActionSearch, DfTopNavQuickActionSearchInput } from '@design-factory/angular/topnav';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';

@Component({
  imports: [DfTopNavQuickActionSearch, DfTopNavQuickActionSearchInput, NgbTypeahead],
  templateUrl: './app.html'
})
export class App {}
`,
      'src/app.html': `<df-topnav-quick-action-search ariaLabel="Find a repository">
  <ng-template>
    <input
      dfTopNavQuickActionSearchInput
      placeholder="Find a repository"
      aria-label="Find a repository"
      [ngbTypeahead]="search.search"
      [resultTemplate]="result"
      [inputFormatter]="search.format"
      container="body"
      popupClass="app-search-results"
      (focus)="search.load()"
      (selectItem)="search.select($event)"
    />
  </ng-template>
</df-topnav-quick-action-search>
`,
      'src/styles.scss': `
df-topnav df-topnav-quick-action-search .df-topnav-quick-action-search-container {
  width: clamp(16rem, 30vw, 28rem);
}
.df-topnav-quick-action-search-container-extra { color: red; }
`
    });

    const result = await runner.runSchematic(migrationName, {}, tree);
    const source = result.readContent('/src/app.ts');
    const template = result.readContent('/src/app.html');
    const style = result.readContent('/src/styles.scss');
    assert.doesNotMatch(source, /DfTopNavQuickActionSearchInput/);
    assert.match(source, /imports: \[DfTopNavQuickActionSearch, NgbTypeahead, DfIcon, DfInput, DfInputGroup\]/);
    assert.match(source, /import \{ DfIcon \} from '@design-factory\/angular\/icon';/);
    assert.match(template, /<df-topnav-quick-action-search ariaLabel="Find a repository">/);
    assert.ok(
      template.includes(`<df-input-group>
      <df-icon class="fal fa-search" aria-hidden="true" />
      <input
        dfInput type="search"
        placeholder="Find a repository"
        aria-label="Find a repository"
        [ngbTypeahead]="search.search"
        [resultTemplate]="result"
        [inputFormatter]="search.format"
        container="body"
        popupClass="app-search-results"
        (focus)="search.load()"
        (selectItem)="search.select($event)"
      />
    </df-input-group>`)
    );
    assert.ok(style.includes('df-topnav df-topnav-quick-action-search .df-input-group {\n  width: clamp'));
    assert.match(style, /\.df-topnav-quick-action-search-container-extra/);

    const repeated = await runner.runSchematic(migrationName, {}, result);
    assert.equal(repeated.readContent('/src/app.ts'), source);
    assert.equal(repeated.readContent('/src/app.html'), template);
    assert.equal(repeated.readContent('/src/styles.scss'), style);
  });

  it('flags a structural directive on the input without removing a still-used import', async () => {
    const tree = createWorkspace({
      'src/demo.ts': `
import { Component } from '@angular/core';
import { DfTopNavQuickActionSearch, DfTopNavQuickActionSearchInput } from '@design-factory/angular/topnav';

@Component({
  imports: [DfTopNavQuickActionSearch, DfTopNavQuickActionSearchInput],
  template: \`
    <df-topnav-quick-action-search>
      <ng-template>
        <input *ngIf="showSearch" dfTopNavQuickActionSearchInput />
      </ng-template>
    </df-topnav-quick-action-search>
  \`
})
export class Demo {}
`
    });

    const result = await runner.runSchematic(migrationName, {}, tree);
    const source = result.readContent('/src/demo.ts');
    assert.match(source, /TODO\(df-migration topnav-search\.structural-directive\)/);
    assert.match(source, /imports: \[DfTopNavQuickActionSearch, DfTopNavQuickActionSearchInput\]/);
    assert.match(source, /<input \*ngIf="showSearch" dfTopNavQuickActionSearchInput \/>/);
  });
});
