import { parseTemplate } from '@angular/compiler';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'node:test';
import {
  cleanupComponentMigrationTest,
  ComponentMigrationTestContext,
  expectSchematicIdempotent,
  expectTestCaseOutputFile,
  setupComponentMigrationTest
} from '../shared/testing';
import { cardMigration, CardMigrationCategory, classifyCardTemplate } from './migration';

const migrate = (template: string) => cardMigration.migrateTemplate!(template);

describe('Card scanner-derived classification', () => {
  const cases: Array<[string, CardMigrationCategory, string, string?]> = [
    ['container with a loader', 'schematic', '<div class="card"><app-loader /></div>'],
    [
      'body with an independent control',
      'schematic',
      '<div class="card"><div class="card-body"><button (click)="save()">Save</button></div></div>'
    ],
    [
      'title and description',
      'schematic',
      '<div class="card"><h3 class="card-title">Title</h3><p class="card-text">Details</p></div>'
    ],
    [
      'phrasing button content',
      'schematic',
      '<button class="card btn btn-outline-primary" (click)="open()"><span>Open</span></button>'
    ],
    [
      'joined static cards',
      'schematic',
      '<div class="card-group"><div class="card">One</div><div class="card">Two</div></div>'
    ],
    [
      'hidden native radio',
      'ai',
      '<button class="card" [dfManageCardSelected]="selected === value"><input type="radio" [(ngModel)]="selected" [value]="value" /><span>Fare</span></button>',
      'selection'
    ],
    [
      'independent native checkbox',
      'ai',
      '<div class="card" [dfManageCardSelected]="checked"><input type="checkbox" [(ngModel)]="checked" /></div>',
      'selection'
    ],
    ['dynamic classes', 'ai', '<div class="card" [ngClass]="appearance">Content</div>', 'dynamic-classes'],
    ['dynamic root class only', 'ai', '<div [class.card]="isCard">Content</div>', 'dynamic-classes'],
    ['interpolated classes', 'ai', '<div class="card {{ appearance }}">Content</div>', 'dynamic-classes'],
    [
      'clickable container',
      'ai',
      '<div class="card" (click)="open()" tabindex="0">Open</div>',
      'interactive-container'
    ],
    [
      'block content in a button',
      'ai',
      '<button class="card btn btn-outline-primary"><div class="card-body"><h3>Admin</h3><p>Open</p></div></button>',
      'button-content'
    ],
    [
      'projected button content',
      'ai',
      '<button class="card"><ng-container *ngTemplateOutlet="content" /></button>',
      'button-content'
    ],
    [
      'independent action link',
      'ai',
      '<div class="card"><a class="card-link" href="/details">Details</a></div>',
      'actions'
    ],
    ['semantic body', 'ai', '<div class="card"><section class="card-body">Details</section></div>', 'part-host'],
    ['native reference', 'ai', '<div class="card" #card>Content</div>', 'host-contract'],
    ['button template reference', 'ai', '<button class="card" #action>Open</button>', 'host-contract'],
    ['button keyboard handler', 'schematic', '<button class="card" (keydown.enter)="open()">Open</button>'],
    ['button autofocus', 'schematic', '<button class="card" autofocus>Open</button>'],
    ['custom native directive', 'ai', '<div class="card" appTrack>Content</div>', 'host-contract'],
    ['combined card and body', 'schematic', '<div class="card card-body">Content</div>'],
    ['combined card and title', 'ai', '<div class="card card-title">Content</div>', 'combined-structure'],
    ['link card', 'schematic', '<a class="card" routerLink="/details"><span>Details</span></a>'],
    [
      'title after body content',
      'ai',
      '<div class="card"><div class="card-body"><p>Intro</p><h3 class="card-title">Title</h3></div></div>',
      'part-host'
    ],
    [
      'subtitle without a title',
      'ai',
      '<div class="card"><div class="card-body"><p class="card-subtitle">Sub</p></div></div>',
      'part-host'
    ],
    [
      'two titles in one card',
      'ai',
      '<div class="card"><h3 class="card-title">One</h3><div class="card-body"><h4 class="card-title">Two</h4></div></div>',
      'part-host'
    ],
    [
      'image inside the body',
      'ai',
      '<div class="card"><div class="card-body"><img class="card-img-top" src="a.webp" /></div></div>',
      'part-host'
    ],
    [
      'expandable cards',
      'ai',
      '<div class="df-accordion-card"><div class="card"><div class="card-header">Title</div></div></div>',
      'expandable'
    ],
    ['card deck', 'human', '<div class="card-deck"><div class="card">Content</div></div>', 'unsupported-layout'],
    [
      'legacy header band',
      'schematic',
      '<div class="card"><div class="card-header">Toolbar</div><div class="card-body">Content</div></div>'
    ],
    [
      'header band holding a heading and a badge',
      'schematic',
      '<div class="card"><div class="card-header d-flex"><h5 class="mb-0">Title</h5><span class="badge">New</span></div></div>'
    ],
    [
      'header band holding a control',
      'ai',
      '<div class="card"><div class="card-header">Title <button (click)="edit()">Edit</button></div></div>',
      'header-content'
    ],
    [
      'header band holding block content',
      'ai',
      '<div class="card"><div class="card-header"><div class="row">Title</div></div></div>',
      'header-content'
    ],
    [
      'header band inside the body',
      'ai',
      '<div class="card"><div class="card-body"><div class="card-header">Title</div></div></div>',
      'header-content'
    ],
    [
      'header band and a title in one card',
      'ai',
      '<div class="card"><div class="card-header">Band</div><div class="card-body"><h5 class="card-title">Title</h5></div></div>',
      'part-host'
    ],
    [
      'colored header band',
      'human',
      '<div class="card"><div class="card-header bg-primary text-white">Title</div></div>',
      'unsupported-presentation'
    ],
    [
      'header band with a footer',
      'human',
      '<div class="card"><div class="card-header">Title</div><div class="card-footer">Footer</div></div>',
      'unsupported-presentation'
    ],
    ['neutral white background', 'schematic', '<div class="card bg-white">Content</div>'],
    ['neutral transparent background', 'schematic', '<div class="card bg-transparent">Content</div>'],
    ['light background variant', 'human', '<div class="card bg-light">Content</div>', 'unsupported-presentation'],
    ['unrelated class binding', 'schematic', '<div class="card" [class.active]="active">Content</div>'],
    [
      'unrelated object-form ngClass',
      'schematic',
      '<div class="card"><div class="card-body" [ngClass]="{ \'p-0\': dense, highlighted: on }">Content</div></div>'
    ],
    [
      'unrelated conditional ngClass',
      'schematic',
      '<div class="card" [ngClass]="selected ? \'active shadow\' : \'\'">Content</div>'
    ],
    [
      'conditional ngClass toggling a border',
      'ai',
      '<div class="card" [ngClass]="flat ? \'border-0\' : \'\'">Content</div>',
      'dynamic-classes'
    ],
    ['ngClass from a method', 'ai', '<div class="card" [ngClass]="classes()">Content</div>', 'dynamic-classes'],
    ['reactive form group host', 'schematic', '<div class="card" [formGroup]="form">Content</div>'],
    ['scroll spy fragment host', 'schematic', '<div class="card" ngbScrollSpyFragment="details">Content</div>'],
    ['test id attribute', 'schematic', '<div class="card" qa-id="summary">Content</div>'],
    [
      'collapsible body',
      'ai',
      '<div class="card"><div class="card-body" [ngbCollapse]="collapsed">Content</div></div>',
      'host-contract'
    ],
    [
      'legacy footer',
      'human',
      '<div class="card"><div class="card-footer">Footer</div></div>',
      'unsupported-presentation'
    ],
    ['background variant', 'human', '<div class="card bg-warning">Warning</div>', 'unsupported-presentation'],
    [
      'image overlay',
      'human',
      '<div class="card"><div class="card-img-overlay">Overlay</div></div>',
      'unsupported-presentation'
    ],
    [
      'semantic card host',
      'human',
      '<article class="card" [dfManageCardSelected]="inherited" tabindex="0">Content</article>',
      'custom-host'
    ],
    [
      'custom choice host',
      'human',
      '<app-fare-card class="card" role="radio" [dfManageCardSelected]="selected" [fare]="fare" />',
      'custom-host'
    ],
    ['submit action', 'schematic', '<button class="card" type="submit">Save</button>'],
    ['implicit submit in a form', 'schematic', '<form><button class="card">Save</button></form>'],
    ['router button', 'schematic', '<button class="card" [routerLink]="route"><span>Open</span></button>'],
    [
      'nested download button',
      'human',
      '<button class="card" [dfManageCardSelected]="selected"><input type="radio" /><button (click)="download(); $event.stopPropagation()">Download</button></button>',
      'nested-interactions'
    ],
    ['nested text input', 'human', '<button class="card"><input type="text" /></button>', 'nested-interactions'],
    [
      'link with a nested button',
      'human',
      '<a class="card" href="/x"><button>Save</button></a>',
      'nested-interactions'
    ],
    [
      'non-card group child',
      'human',
      '<div class="card-group"><section><div class="card">Content</div></section></div>',
      'group-layout'
    ],
    [
      'unsupported button appearance',
      'human',
      '<button class="card btn btn-danger" [ngClass]="appearance">Delete</button>',
      'unsupported-button-style'
    ]
  ];

  cases.push(
    ['object-form dynamic root', 'ai', '<div [ngClass]="{card: active}">Content</div>', 'dynamic-classes'],
    [
      'array-form dynamic root',
      'ai',
      "<div [ngClass]=\"[active ? 'card' : '', style]\">Content</div>",
      'dynamic-classes'
    ],
    [
      'dynamic body class',
      'ai',
      '<div class="card"><div [class.card-body]="body">Content</div></div>',
      'dynamic-classes'
    ],
    [
      'dynamic object-form body',
      'ai',
      '<div class="card"><div [ngClass]="{\'card-body\': body}">Content</div></div>',
      'dynamic-classes'
    ],
    [
      'conditionally rendered title',
      'ai',
      '<div class="card"><h3 *ngIf="show" class="card-title">Title</h3></div>',
      'part-host'
    ],
    [
      'button event target',
      'schematic',
      '<button class="card" (click)="$any($event.currentTarget).disabled = true">Open</button>'
    ],
    ['button event passed to a method', 'schematic', '<button class="card" (click)="open($event)">Open</button>'],
    [
      'dynamic footer',
      'human',
      '<div class="card"><div [class.card-footer]="footer">Footer</div></div>',
      'unsupported-presentation'
    ],
    [
      'conditional non-card group child',
      'human',
      '<div class="card-group">@if (show) { <section><div class="card">Content</div></section> }</div>',
      'group-layout'
    ],
    [
      'group of *ngFor cards',
      'schematic',
      '<div class="card-group"><div class="card" *ngFor="let item of items">{{ item }}</div></div>'
    ],
    [
      'group of cards in an ng-container *ngFor',
      'schematic',
      '<div class="card-group"><ng-container *ngFor="let item of items"><div class="card">{{ item }}</div></ng-container></div>'
    ],
    [
      'title-only body with its own class',
      'ai',
      '<div class="card"><div class="card-body p-4"><h5 class="card-title">Title</h5></div></div>',
      'part-host'
    ],
    ['static ngClass card', 'ai', '<div ngClass="card">Fare</div>', 'dynamic-classes'],
    [
      'static ngClass footer',
      'human',
      '<div class="card"><div ngClass="card-footer">Footer</div></div>',
      'unsupported-presentation'
    ],
    [
      'accordion card with a footer',
      'human',
      '<div class="card df-accordion-card"><div class="card-footer">Footer</div></div>',
      'unsupported-presentation'
    ],
    [
      'accordion card in a deck',
      'human',
      '<div class="card-deck"><div class="card df-accordion-card">One</div></div>',
      'unsupported-layout'
    ],
    ['plain accordion card', 'ai', '<div class="card df-accordion-card">One</div>', 'expandable'],
    ['dfButton card host', 'ai', '<button dfButton class="card">Open</button>', 'host-contract'],
    ['dfIconButton card host', 'ai', '<a dfIconButton class="card">Open</a>', 'host-contract'],
    [
      'title in a body with a click handler',
      'ai',
      '<div class="card"><div class="card-body" (click)="open()"><h5 class="card-title">Title</h5><p>Text</p></div></div>',
      'part-host'
    ],
    [
      'title in a body with a hidden binding',
      'ai',
      '<div class="card"><div class="card-body" [hidden]="collapsed"><h5 class="card-title">Title</h5><p>Text</p></div></div>',
      'part-host'
    ],
    [
      'title in a body with an i18n scope',
      'ai',
      '<div class="card"><div class="card-body" i18n="@@cardTitle"><h5 class="card-title">Title</h5><p>Text</p></div></div>',
      'part-host'
    ],
    [
      'title-only body with an i18n scope',
      'ai',
      '<div class="card"><div class="card-body" i18n="@@cardTitle"><h5 class="card-title">Title</h5></div></div>',
      'part-host'
    ],
    [
      'title in a body with an ngClass binding',
      'ai',
      `<div class="card"><div class="card-body" [ngClass]="{ 'd-none': collapsed }"><h5 class="card-title">Title</h5><p>Text</p></div></div>`,
      'part-host'
    ],
    [
      'title in a body with a class binding',
      'ai',
      '<div class="card"><div class="card-body" [class.d-none]="collapsed"><h5 class="card-title">Title</h5><p>Text</p></div></div>',
      'part-host'
    ],
    [
      'title in a body with a form group',
      'ai',
      '<div class="card"><div class="card-body" formGroupName="address"><h5 class="card-title"><input formControlName="name" /></h5><p>Text</p></div></div>',
      'part-host'
    ],
    [
      'body inside a wrapper element',
      'ai',
      '<div class="card"><section><div class="card-body">Text</div></section></div>',
      'part-host'
    ],
    [
      'body inside a form wrapper',
      'ai',
      '<div class="card"><form><div class="card-body">Text</div></form></div>',
      'part-host'
    ],
    [
      'body inside an ng-container',
      'schematic',
      '<div class="card"><ng-container><div class="card-body">Text</div></ng-container></div>'
    ],
    [
      'body with a structural directive',
      'schematic',
      '<div class="card"><div *ngIf="show" class="card-body">Text</div></div>'
    ],
    [
      'body inside control flow',
      'schematic',
      '<div class="card">@if (show) { <div class="card-body">Text</div> }</div>'
    ],
    ['button card with a tabindex', 'ai', '<button class="card" tabindex="-1">Open</button>', 'host-contract'],
    [
      'button card with aria-disabled',
      'ai',
      '<button class="card" aria-disabled="true">Open</button>',
      'host-contract'
    ],
    ['link card with aria-disabled', 'ai', '<a class="card" aria-disabled="true">Open</a>', 'host-contract'],
    [
      'title in a body with plain attributes',
      'schematic',
      '<div class="card"><div class="card-body" id="main" data-qa="x" aria-label="Details"><h5 class="card-title">Title</h5><p>Text</p></div></div>'
    ],
    [
      'outline selection card',
      'ai',
      '<div class="card btn btn-outline-primary" [dfManageCardSelected]="selected">Fare</div>',
      'selection'
    ],
    ['static selected class', 'ai', '<div class="card df-card-selected">Fare</div>', 'selection'],
    ['bound selected class', 'ai', '<div class="card" [class.df-card-selected]="selected">Fare</div>', 'selection'],
    ['label card', 'ai', '<label class="card"><span>Fare</span></label>', 'selection'],
    [
      'label card with a native radio',
      'ai',
      '<label class="card"><input type="radio" name="fare" [(ngModel)]="fare" value="light" /><span>Light</span></label>',
      'selection'
    ],
    [
      'looped non-card group child',
      'human',
      '<div class="card-group">@for (item of items; track item) { <section><div class="card">Content</div></section> }</div>',
      'group-layout'
    ]
  );

  for (const [name, category, template, code] of cases) {
    it(`classifies ${name} as ${category}`, () => {
      const [result] = classifyCardTemplate(template);
      assert.equal(result.category, category);
      assert.equal(result.todo?.code, code ? `card.${code}` : undefined);
      assert.equal(result.todo?.marker, category === 'human' ? 'human' : undefined);
      const migrated = migrate(template);
      if (category !== 'schematic') {
        assert.ok(migrated.content.includes(result.element.sourceSpan.toString()));
        assert.deepEqual(migrated.standaloneImports, []);
      } else {
        assert.match(migrated.content, /TODO\(df-migration card.review\)/);
        assert.ok(migrated.standaloneImports!.length > 0);
      }
      assert.equal(migrate(migrated.content).content, migrated.content);
      assert.equal(parseTemplate(migrated.content, 'result.html').errors, null);
    });
  }

  it('deduplicates class plus selection matches and detects semantic/custom hosts', () => {
    assert.equal(
      cardMigration.countLegacyTemplateUsages(`
      <div class="card" [dfManageCardSelected]="selected"></div>
      <article class="card"></article>
      <app-choice [dfManageCardSelected]="selected" />
      <div class="card-group"><div class="card"></div></div>
    `),
      5
    );
  });

  it('keeps a human-only parent and every descendant unchanged, but converts a sibling', () => {
    const human = '<div class="card-deck"><div class="card"><div class="card-body">Keep</div></div></div>';
    const result = migrate(`${human}\n<div class="card">Convert</div>`);
    assert.ok(result.content.includes(human));
    assert.match(result.content, /<df-card>Convert<\/df-card>/);
    assert.equal((result.content.match(/\[human\]/g) ?? []).length, 1);
  });

  it('preserves headings, bindings, native content and custom classes in deterministic cards', () => {
    const result = migrate(
      '<div class="card tile border-0" data-testid="product"><img class="card-img-top" [src]="image" alt="Product" /><div class="card-body p-4"><h2 class="card-title" id="title">{{ title }}</h2><p class="card-text">Description</p></div></div>'
    );
    assert.match(result.content, /<df-card class="tile" data-testid="product" borderless>/);
    assert.match(result.content, /<img \[src\]="image" alt="Product" dfCardMedia \/>/);
    // The title leads the body, so it is lifted out as a sibling header.
    assert.match(
      result.content,
      /<df-card-header><h2 id="title">{{ title }}<\/h2><\/df-card-header><df-card-body class="p-4"><p>Description<\/p><\/df-card-body>/
    );
  });

  it('nests an adjacent subtitle inside the header', () => {
    const result = migrate('<div class="card"><h3 class="card-title">Title</h3><p class="card-subtitle">Sub</p></div>');
    assert.match(
      result.content,
      /<df-card-header><h3>Title<\/h3><df-card-subtitle><p>Sub<\/p><\/df-card-subtitle><\/df-card-header>/
    );
    assert.equal(parseTemplate(result.content, 'result.html').errors, null);
  });

  it('lifts a leading title and subtitle out of a multi-line body', () => {
    const result = migrate(`<div class="card">
  <div class="card-body">
    <h5 class="card-title">Title</h5>
    <h6 class="card-subtitle mb-2">Sub</h6>
    <p class="card-text">Text</p>
  </div>
</div>`);
    assert.ok(
      result.content.includes(`<df-card>
  <df-card-header><h5>Title</h5>
    <df-card-subtitle><h6 class="mb-2">Sub</h6></df-card-subtitle></df-card-header>
  <df-card-body>
    <p>Text</p>
  </df-card-body>
</df-card>`)
    );
    assert.deepEqual(result.standaloneImports!.map(({ symbolName }) => symbolName).sort(), [
      'DfCard',
      'DfCardBody',
      'DfCardHeader',
      'DfCardSubtitle'
    ]);
  });

  it('splits a combined card and body host, lifting its leading title', () => {
    const result = migrate('<div class="card card-body p-3"><h5 class="card-title">Title</h5><p>Text</p></div>');
    assert.match(
      result.content,
      /<df-card class="p-3"><df-card-header><h5>Title<\/h5><\/df-card-header><df-card-body><p>Text<\/p><\/df-card-body><\/df-card>/
    );
  });

  it('replaces a bare body holding only the title with the header, instead of leaving an empty body', () => {
    const result = migrate(`<div class="card">
  <div class="card-body">
    <h5 class="card-title">Title</h5>
    <h6 class="card-subtitle">Sub</h6>
  </div>
</div>`);
    assert.ok(
      result.content.includes(`<df-card>
  <df-card-header><h5>Title</h5>
    <df-card-subtitle><h6>Sub</h6></df-card-subtitle></df-card-header>
</df-card>`)
    );
    assert.doesNotMatch(result.content, /df-card-body/);
    assert.ok(!result.standaloneImports!.some(({ symbolName }) => symbolName === 'DfCardBody'));
    assert.equal(migrate(result.content).content, result.content);
  });

  it('lifts a title holding elements of its own out of the body, keeping their classes', () => {
    const result = migrate(
      '<div class="card"><div class="card-body"><h5 class="card-title"><span class="fa-light fa-rocket me-2"></span>Title</h5><p>Text</p></div></div>'
    );
    assert.match(
      result.content,
      /<df-card-header><h5><span class="fa-light fa-rocket me-2"><\/span>Title<\/h5><\/df-card-header><df-card-body><p>Text<\/p><\/df-card-body>/
    );
  });

  it('turns a legacy header band into df-card-header and flags the background change', () => {
    const result = migrate(
      '<div class="card"><div class="card-header d-flex" id="head"><h5 class="mb-0">Title</h5></div><div class="card-body">Content</div></div>'
    );
    assert.match(
      result.content,
      /<df-card-header class="d-flex" id="head"><h5 class="mb-0">Title<\/h5><\/df-card-header>/
    );
    assert.match(result.content, /TODO\(df-migration card.header-background\): The legacy grey header band is gone/);
    assert.deepEqual(result.standaloneImports!.map(({ symbolName }) => symbolName).sort(), [
      'DfCard',
      'DfCardBody',
      'DfCardHeader'
    ]);
    assert.equal(migrate(result.content).content, result.content);
  });

  it('keeps unrelated dynamic classes and neutral backgrounds on the Angular host', () => {
    const result = migrate(
      '<div class="card bg-white" [class.active]="active"><div class="card-body" [ngClass]="{ dense: compact }">Content</div></div>'
    );
    assert.match(
      result.content,
      /<df-card class="bg-white" \[class.active\]="active"><df-card-body \[ngClass\]="{ dense: compact }">Content<\/df-card-body><\/df-card>/
    );
  });

  it('does not open a body on a combined card and body host holding only the title', () => {
    const result = migrate('<div class="card card-body p-3"><h5 class="card-title">Title</h5></div>');
    assert.match(result.content, /<df-card class="p-3"><df-card-header><h5>Title<\/h5><\/df-card-header><\/df-card>/);
    assert.ok(!result.standaloneImports!.some(({ symbolName }) => symbolName === 'DfCardBody'));
  });

  it('migrates *ngFor cards inside a group, keeping the structural directive', () => {
    const result = migrate(
      '<div class="card-group"><div class="card" *ngFor="let item of items">{{ item }}</div></div>'
    );
    assert.match(
      result.content,
      /<df-card-group><df-card \*ngFor="let item of items">{{ item }}<\/df-card><\/df-card-group>/
    );
  });

  it('protects existing human markers even when the current markup looks mechanical', () => {
    const protectedCard =
      '<!-- TODO(df-migration card.custom-host): [human] Keep unchanged -->\n<div class="card">Keep</div>';
    assert.equal(classifyCardTemplate(protectedCard)[0].category, 'human');
    assert.equal(migrate(protectedCard).content, protectedCard);
    const result = migrate(`${protectedCard}\n<div class="card">Convert</div>`);
    assert.ok(result.content.includes(protectedCard));
    assert.match(result.content, /<df-card>Convert<\/df-card>/);
    assert.equal((result.content.match(/card.review/g) ?? []).length, 1);
  });

  it('protects cards inside a human-marked ng-template or control-flow block', () => {
    const marker = '<!-- TODO(df-migration card.group-layout): [human] Preserve layout -->';
    for (const template of [
      `${marker}\n<ng-template #cards><div class="card">Keep</div></ng-template>`,
      `${marker}\n@if (show) { <div class="card">Keep</div> }`,
      `${marker}\n@for (item of items; track item) { <div class="card">Keep</div> }`
    ]) {
      assert.equal(migrate(template).content, template);
    }
  });

  it('protects cards inside a human-marked ancestor beneath a human-marked ng-template sibling only', () => {
    const marker = '<!-- TODO(df-migration card.group-layout): [human] Preserve layout -->';
    const result = migrate(
      `${marker}\n<ng-template #cards><div class="card">Keep</div></ng-template><div class="card">Move</div>`
    );
    assert.match(result.content, /<div class="card">Keep<\/div>/);
    assert.match(result.content, /<df-card/);
  });

  it('protects Card subtrees beneath a human-marked ancestor', () => {
    const template =
      '<!-- TODO(df-migration card.group-layout): [human] Preserve layout -->\n<section><div class="card">Keep</div></section>';
    assert.equal(migrate(template).content, template);
  });

  it('keeps the native button and its bindings, adding dfCardButton', () => {
    const result = migrate(
      '<button type="button" class="card btn btn-outline-primary p-0" [disabled]="busy" [attr.aria-label]="label" [attr.aria-labelledby]="labelId" (click)="open()"><span>Open</span></button>'
    );
    assert.match(
      result.content,
      /<button class="p-0" \[disabled\]="busy" \[attr.aria-label\]="label" \[attr.aria-labelledby\]="labelId" \(click\)="open\(\)" dfCardButton>/
    );
    assert.deepEqual(result.standaloneImports, [
      { moduleName: '@design-factory/angular/card', symbolName: 'DfCardButton' }
    ]);
  });

  it('keeps implicit form submission explicit, because DfCardButton defaults to type="button"', () => {
    assert.match(
      migrate('<form><button class="card">Save</button></form>').content,
      /<button dfCardButton type="submit">/
    );
    assert.match(migrate('<button class="card">Open</button>').content, /<button dfCardButton>/);
  });

  it('keeps implicit form submission when the button joins a form through the form attribute', () => {
    assert.match(
      migrate('<form id="checkout"></form><button class="card" form="checkout">Save</button>').content,
      /type="submit"/
    );
  });

  it('turns a card anchor into a link card', () => {
    const result = migrate('<a class="card border-0" routerLink="/details"><span>Details</span></a>');
    assert.match(result.content, /<a routerLink="\/details" dfCardLink borderless>/);
    assert.deepEqual(result.standaloneImports, [
      { moduleName: '@design-factory/angular/card', symbolName: 'DfCardLink' }
    ]);
  });

  it('handles control flow and nested static cards without overlapping edits', () => {
    const result = migrate(
      '@if (ready) { <div class="card-group">@for (item of items; track item.id) { <div class="card"><div class="card-body"><div class="card">Nested</div></div></div> }</div> }'
    );
    assert.match(result.content, /<df-card-group>/);
    assert.equal((result.content.match(/<df-card>/g) ?? []).length, 2);
    assert.equal(parseTemplate(result.content, 'result.html').errors, null);
  });

  it('preserves self-closing image syntax while adding the media directive', () => {
    const result = migrate('<div class="card"><img class="card-img-top" src="product.webp" /></div>');
    assert.match(result.content, /<img src="product.webp" dfCardMedia \/>/);
    assert.equal(parseTemplate(result.content, 'result.html').errors, null);
  });

  it('ignores existing Angular cards and unrelated class names', () => {
    const template =
      '<df-card><df-card-body>New</df-card-body></df-card><div class="cardinal card-bodyguard">Unrelated</div>';
    assert.equal(cardMigration.countLegacyTemplateUsages(template), 0);
    assert.equal(migrate(template).content, template);
  });

  it('leaves an implicitly closed title to AI rather than moving half of it', () => {
    // The `<div>` implicitly closes the `<p>`, so the title has no end tag and no complete span.
    const template = '<div class="card"><div class="card-body"><p class="card-title">Title<div>More</div></div></div>';
    const [result] = classifyCardTemplate(template);
    assert.equal(result.todo?.code, 'card.part-host');
    assert.equal(parseTemplate(migrate(template).content, 'result.html').errors, null);
  });

  it('reports invalid input rather than silently rewriting partial markup', () => {
    assert.throws(() => migrate('<div class="card"><span></div>'), /Cannot migrate Card template/);
  });
});

describe('migrate-card schematic', () => {
  const runner = new SchematicTestRunner('schematics', require.resolve('../../collection.json'));
  let context: ComponentMigrationTestContext;

  beforeEach(() => {
    context = setupComponentMigrationTest(runner, __dirname);
  });

  afterEach(() => {
    cleanupComponentMigrationTest(context);
  });

  it('scans without changing templates or writing an AI handoff', async () => {
    const before = context.tree.readContent('/static-card.component.ts');
    await runner.runSchematic('migrate-card', { project: 'app', scan: true }, context.tree);
    assert.ok(context.logs.includes('card: 2 usages'));
    assert.equal(context.tree.readContent('/static-card.component.ts'), before);
    assert.equal(context.tree.exists('/.df-migration/card/guide.md'), false);
  });

  it('migrates inline and external fixtures and wires standalone and NgModule imports', async () => {
    await runner.runSchematic('migrate-card', { project: 'app' }, context.tree);
    for (const file of ['static-card.component.ts', 'module-card.component.html', 'module-card.module.ts']) {
      expectTestCaseOutputFile(context.tree, __dirname, file);
    }
    assert.match(
      context.tree.readContent('/.df-migration/card/guide.md'),
      /Leave these markers and their associated Card subtrees unchanged/
    );
    assert.ok(context.tree.exists('/.df-migration/prompt.md'));
  });

  it('marks legacy styles for humans without changing declarations', async () => {
    await runner.runSchematic('migrate-card', { project: 'app' }, context.tree);
    const styles = context.tree.readContent('/module-card.component.scss');
    assert.equal((styles.match(/TODO\(df-migration card.style\): \[human\]/g) ?? []).length, 2);
    assert.match(styles, /\.card > \.card-body \{\n {2}padding: 0;/);
    assert.match(styles, /\[dfManageCardSelected\] \{\n {2}cursor: pointer;/);
  });

  it('keeps legacy selection imports while adding imports for safe siblings', async () => {
    context.tree.overwrite(
      '/static-card.component.ts',
      `
      import { Component } from '@angular/core';
      import { DfAdvancedCardModule } from '@design-factory/design-factory';
      @Component({
        imports: [DfAdvancedCardModule],
        template: '<div class="card" [dfManageCardSelected]="selected">Choice</div><div class="card">Static</div>'
      })
      export class SelectionComponent { selected = true; }
    `
    );
    await runner.runSchematic('migrate-card', { project: 'app' }, context.tree);
    const result = context.tree.readContent('/static-card.component.ts');
    assert.match(result, /imports: \[DfAdvancedCardModule, DfCard\]/);
    assert.match(result, /TODO\(df-migration card.selection\)/);
  });

  it('leaves indirect Angular imports to the AI pass', async () => {
    context.tree.overwrite(
      '/static-card.component.ts',
      `
      import { Component } from '@angular/core';
      const sharedImports = [];
      @Component({ imports: sharedImports, template: '<div class="card">Content</div>' })
      export class IndirectComponent {}
    `
    );
    await runner.runSchematic('migrate-card', { project: 'app' }, context.tree);
    assert.match(
      context.tree.readContent('/static-card.component.ts'),
      /TODO\(df-migration card.indirect-component-imports\)/
    );
  });

  it('is idempotent including styles, imports and the generated handoff', async () => {
    await expectSchematicIdempotent(runner, 'migrate-card', context);
  });
});
