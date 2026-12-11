# TabSet Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-tabset` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy tabsets use ng-bootstrap nav directives with Bootstrap and legacy Design Factory classes:

- `ngbNav`, `ngbNavItem`, `ngbNavLink`, `ngbNavContent`, `ngbNavOutlet`
- `.nav`, `.nav-tabs`, `.nav-item`, `.nav-link`, `.nav-justified`, `.nav-fill`, `.nav-sm`, `.tab-content`, `.tab-pane`
- the legacy DF `.secondary` tabs style
- `NgbNav`, `NgbNavItem`, `NgbNavChangeEvent`, `NgbNavContentContext` and `NgbNavConfig` TypeScript APIs

Navs styled as pills, vertical navs, navbar navs, and navs used as navigation or filter bars without panels are not
tabsets and are not migrated.

## New API

New tabsets use standalone exports from `@design-factory/angular/tabset`.

Local panels:

```ts
import { DfTab, DfTabContent, DfTabLabel, DfTabSet, DfTabSetOutlet } from '@design-factory/angular/tabset';
```

```html
<df-tabset aria-label="Account" [(selected)]="selected">
  <df-tab id="profile" label="Profile">
    <ng-template dfTabContent>Profile content</ng-template>
  </df-tab>
  <df-tab id="billing">
    <ng-template dfTabLabel><span class="fa-solid fa-credit-card" aria-hidden="true"></span> Billing</ng-template>
    <ng-template dfTabContent>Billing content</ng-template>
  </df-tab>
</df-tabset>
```

Router-driven tabs:

```ts
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';
```

```html
<df-tabset-nav aria-label="Account">
  <a dfTabLink routerLink="profile">Profile</a>
  <a dfTabLink routerLink="billing">Billing</a>
</df-tabset-nav>
```

Useful inputs and outputs:

- `df-tabset`: `selected` / `selectedChange`, `canSelect`, `alignment`, `animated`, `keepContent`, `panelOutlet`,
  `aria-label`, `aria-labelledby`
- `df-tab`: `id`, `label`, `aria-label`, `aria-describedby`, `disabled`, `keepContent`, `closable`, `closeRequested`
- `df-tabset-nav`: `alignment`, `panel`, `aria-label`, `aria-labelledby`
- `a[dfTabLink]`: `routerLink`, `routerLinkActiveOptions`, `disabled`, `closable`, `closeRequested`
- `df-tabset-outlet`: renders the panels of a `df-tabset` bound with `[panelOutlet]`
- `df-tabset-nav-panel`: wraps routed content when `df-tabset-nav` is bound with `[panel]`
- `provideDfTabSetConfig({ animated })`: default animation setting

Panels render inside `df-tabset` by default. Use `[panelOutlet]` only when panels must render elsewhere in the same
template.

Tab ids are strings. They are used as DOM ids, and panels use `<id>-panel`, so they must be unique on the page. When no
`id` is set, the tab gets a generated id.

`df-tabset` has no public `select()` method. Change the selection by updating the value bound to `[(selected)]`.

`selectedChange` is emitted after the selection changed and cannot be canceled. Use `[canSelect]` to prevent a
selection.

`selectedChange` emits `string | undefined`. When the bound selection is missing or disabled, the tabset selects the
first enabled tab itself and emits `selectedChange`. This happens on first render when no valid id is bound and after
the selected tab is removed. Legacy `navChange` was only emitted for user selections.

New tabs are 48px high. They are taller than legacy tabs, so check dense layouts.

## Deterministic Schematic Changes

The schematic migrates canonical `ngbNav` markup: each `ngbNavItem` contains one `ngbNavLink` and optionally one
`ng-template[ngbNavContent]`. Items may be wrapped in `ng-container`, `@for`, `@if`, `*ngFor` or `*ngIf`.

It can:

- replace the nav host with `df-tabset` and each item with `df-tab`;
- replace navs whose links all have `routerLink` and whose items have no content with `df-tabset-nav` and
  `a[dfTabLink]`;
- map item ids to `id` and keep numeric ids as strings;
- map plain text and single-interpolation link labels to `label` / `[label]`, and other labels to
  `ng-template[dfTabLabel]`; labels with double quotes use a single-quoted attribute, and labels with both quote types
  stay in `ng-template[dfTabLabel]`;
- keep `i18n` labels in `ng-template[dfTabLabel]`;
- map `ngbNavContent` to `dfTabContent`;
- map `activeId`, `[activeId]`, `[(activeId)]` and `(activeIdChange)` to `selected` / `selectedChange`;
- map `(navChange)` handlers that only read `$event.nextId` or ignore `$event` to `(selectedChange)`;
- map `[animation]` to `[animated]`;
- map `destroyOnHide` to `keepContent`;
- map `.nav-justified` and `.nav-fill` to `alignment="justified"`;
- map item `[hidden]` to an `@if` block;
- map link `aria-label`, `aria-describedby` and their `[attr.*]` bindings to the tab;
- remove `.nav`, `.nav-tabs`, `.nav-sm`, `.secondary`, `role`, `keyboard`, `roles`, horizontal `orientation`, `href`
  and redundant link classes;
- remove an outlet that directly follows its nav, and drop its spacing classes because DF panels have built-in spacing;
- replace other outlets with `df-tabset-outlet` and bind it with `[panelOutlet]`;
- remove a plain `router-outlet` directly following a routed nav, because `df-tabset-nav` renders its own;
- keep nav template references used by the template or by queries by name, such as `viewChild('nav')`;
- add standalone imports, remove stale legacy imports from simple scopes, and remove legacy nav imports from files whose
  templates no longer contain any nav;
- add TODO comments for review, skipped patterns, and behavior-sensitive cases.

The schematic skips the whole nav and leaves a TODO when it uses an unsupported variant, has no tab items, has
non-canonical markup, or has local items without content.

## TODO Codes

TODO comments may include `[human]`.

TODOs without `[human]` are for the AI-assisted pass: apply the change, then remove the TODO when it is resolved. Keep a
TODO only when it needs a product, design, or behavior decision that the code, guides and package source cannot answer,
and report why it was kept.

`[human]` TODOs are design, accessibility or product decisions. AI must keep them unchanged so a human can review them
after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the comment when the intent is clear.

### `tabset.ids`

Some tab ids are numeric or computed. Ids are now strings and are used as DOM ids.

- Replace numeric ids with stable, meaningful string ids when possible, such as `id="details"` instead of `id="1"`.
- Update the values bound to `selected` and any TypeScript code that sets, stores, or compares tab ids, including
  numeric fields, enums, and `===` comparisons with numbers. `selected` is a `string`, so binding `[(selected)]` to a
  number field does not compile.
- Make sure ids are unique on the page, including in repeated components, and that `<id>-panel` does not collide with
  another DOM id.
- `[id]="'' + (i)"` converts an index to a string. Replace it with a meaningful id when possible.

### `tabset.selection-events`

A legacy selection event was mapped or removed.

- `(navChange)` mapped to `(selectedChange)`: move logic that called `$event.preventDefault()` or relied on running
  before the change to `[canSelect]`, a `({ current, next }) => boolean | Promise<boolean>` function on the tabset.
- Removed `(navChange)`: rewrite the quoted handler. Use `[canSelect]` for cancellation and `(selectedChange)` for the
  rest. `$event.activeId` maps to `current` and `$event.nextId` maps to `next` in `canSelect`, or to the
  `selectedChange` value.
- Removed `(shown)` / `(hidden)`: move the logic to `(selectedChange)` on the tabset, comparing the new selection with
  the tab id.
- Removed link `(click)`, `(keydown)` or `(keyup)`: move the logic to `(selectedChange)` or `[canSelect]`. Handlers
  that only set the active id or call `$event.preventDefault()` are removed without a TODO.
- `let-active` on the content template: the variable is not provided anymore. Without `keepContent`, content is only
  rendered while its tab is selected, so remove the variable and its checks. With `keepContent`, add a reference such
  as `#profileTab` on the `df-tab` and use `profileTab.isSelected()`.
- Type `(selectedChange)` handler parameters as `string | undefined`, or the strict template build fails.
- `(selectedChange)` also runs for the automatic first selection. If a handler must not run on load, bind `[selected]`
  to a valid initial id so no automatic selection happens.

Update any `NgbNavChangeEvent` types in TypeScript.

### `tabset.keep-content`

`destroyOnHide=false` was mapped to `keepContent`.

Human review only. Legacy panels were created at startup. Retained panels are now created the first time they are
displayed, then kept. Check that nothing expects hidden panels to exist early, such as `@ViewChild` queries, form
registration or validation, or data loading started by panel components, and test the affected screens.

### `tabset.closable`

A tab label contains a close control.

Remove the control from the label. Add `closable` to the `df-tab` or `dfTabLink` and move the close logic to
`(closeRequested)`. The new tab renders its own close button and handles keyboard deletion.

### `tabset.programmatic-api`

The template or TypeScript code uses the legacy nav API. In TypeScript, the TODO is placed on each member or statement
that references a legacy nav type.

- Replace `nav.select(id)` calls with an update of the value bound to `[(selected)]`.
- Read `nav.activeId` from the bound selection instead.
- Replace `@ViewChild(NgbNav)` with `DfTabSet` only when it is still needed; it has no `select()` method.
- Template references exporting `ngbNav` are kept on `df-tabset` when the template or a query by name, such as
  `viewChild('nav')`, uses them. These queries now return a `DfTabSet`; update the code that used them.
- Replace `NgbNavChangeEvent` with the selected id type.
- Remove `NgbNavContentContext` types: `dfTabContent` templates have no context. Read the active state from the bound
  selection instead.
- Remove the template reference when it is no longer used.

### `tabset.non-tab-item`

The nav contains an element that is not a tab, such as a button or a dropdown. `df-tabset` only renders `df-tab`
children, so this element is not displayed anymore.

Move the element next to the tabset, keeping its behavior. When it was a link to a page, consider turning the tabset
into a routed `df-tabset-nav`.

### `tabset.routed`

The nav was migrated to `df-tabset-nav` with `a[dfTabLink]`. The router now selects the tab.

- Make sure the parent route redirects to a default child route.
- Set `[routerLinkActiveOptions]="{ exact: true }"` on links whose routes overlap.
- `df-tabset-nav` renders its own `router-outlet`. Remove the outlet that displayed these routes, or wrap it with
  `df-tabset-nav-panel` and bind `[panel]` on `df-tabset-nav` when the content must render elsewhere.
- Move logic from removed selection bindings to router events or guards.

### `tabset.outlet`

The panel outlet could not be migrated.

- No outlet found: panels now render inside `df-tabset`. Check that the layout is still correct.
- Several outlets or outlet content: keep one `df-tabset-outlet` bound with `[panelOutlet]`, or remove the outlet so
  panels render inside `df-tabset`.
- Outlet inside a structural directive or control-flow block: a template ref declared there is not visible to
  `df-tabset`. Move the `df-tabset-outlet` to the same template scope as `df-tabset`, or let panels render inside
  `df-tabset`.
- The legacy `#nav` ref was removed from the host. Remove remaining `[ngbNavOutlet]="nav"` usages once the outlet is
  migrated.

### `tabset.non-canonical-structure`

The nav was not migrated because its markup does not match `ngbNavItem` > `ngbNavLink` + `ngbNavContent`.

Migrate it by hand following the examples in this guide: use the link content as the label and the content template as
`dfTabContent`. Keep custom behavior and test selectors. Remove the TODO once migrated. Leave the legacy markup only
when the behavior cannot be mapped confidently.

### `tabset.aria-label`

The tabset has no accessible name.

Add an `aria-label`, or an `aria-labelledby` pointing to a nearby heading. Use the page wording and the project's i18n
approach.

### `tabset.appearance`

Human review only. The look of the tabset changed: legacy `.secondary` or `.nav-sm` styles were removed, `.nav-fill` was
mapped to justified alignment, the nav did not use `.nav-tabs`, or custom classes and class bindings were kept.

Check the result with a designer. The new tabset only supports the DF tab style with start or justified alignment.

### `tabset.unsupported-variant`

Human review only. The nav uses pills, a vertical orientation, `flex-column`, `navbar-nav` or `nav-stacked`. These
variants have no tabset equivalent and were not migrated. Choose a supported design.

### `tabset.no-content`

Human review only. The nav has items without `ngbNavContent` and no router links, so it acts as a navigation or filter
bar rather than tabs. It was not migrated. Choose a suitable DF component.

### `tabset.interactive-label`

Human review only. A tooltip, popover or dropdown was attached to the tab link, or the label contains interactive
content. The new tab renders its own button, and interactive content cannot be nested in it. Redesign the interaction.

### `tabset.tab-attributes`

Human review only. Attributes from the legacy item or link were removed because the new tab renders its own button.
Move test hooks, styles or behavior elsewhere if they are still needed, and update tests and page objects.

### `tabset.style`

The schematic found a CSS or SCSS selector that references legacy nav elements, classes, or Angular attributes.
Bootstrap nav classes may also be used by components other than tabsets.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

| Legacy selector                  | New selector or API                          | Notes                                                                     |
| -------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------- |
| `[ngbNav]`, `.nav`, `.nav-tabs`  | `df-tabset`, `df-tabset-nav`, `.df-tabset`   | The component host carries `.df-tabset`.                                  |
| `.nav-tabs` list                 | `.df-tabset-list`                            | The `role="tablist"` element rendered inside the tabset.                  |
| `[ngbNavItem]`, `.nav-item`      | No direct replacement                        | `df-tab` renders no element of its own.                                   |
| `[ngbNavLink]`, `.nav-link`      | `.df-tabset-tab`                             | The generated tab button, or the `a[dfTabLink]` host.                     |
| `.nav-link.active`               | `.df-tabset-tab[aria-selected='true']`       | Selection is exposed through ARIA.                                        |
| `.nav-link.disabled`             | `.df-tabset-tab:disabled`, `[aria-disabled]` |                                                                           |
| Link content                     | `.df-tabset-label`                           |                                                                           |
| `.nav-justified`, `.nav-fill`    | `alignment="justified"`                      | Applies `.df-tabset-justified` to `.df-tabset-list`.                      |
| `[ngbNavOutlet]`, `.tab-content` | `df-tabset-outlet`, `.df-tabset-outlet`      | Only when panels render outside the tabset with `[panelOutlet]`.          |
| `.tab-pane`                      | `.df-tabset-panel`                           | The `role="tabpanel"` element; routed content uses `df-tabset-nav-panel`. |
| `.secondary`, `.nav-sm`          | No replacement                               | Secondary and small tabs are not supported.                               |

### `tabset.config`

Human review only. Legacy `NgbNavConfig` is not supported anymore. Migrate the `animation` default to
`provideDfTabSetConfig({ animated })`. Move other defaults, such as `destroyOnHide`, to the tabsets that need them.

### `tabset.legacy-import`

A legacy ng-bootstrap nav import remains for second-pass verification.

The deterministic schematic removes stale legacy imports for simple fully migrated scopes, and unused legacy nav imports
from files whose templates contain no nav. If this TODO remains, the file still has legacy nav markup, an indirect or
shared imports shape, a template it could not read, or programmatic TypeScript usage.

Remove the import only after confirming no remaining legacy nav template or TypeScript API is used in the file.

### `tabset.indirect-component-imports`

The component needs DF tabset imports, but its Angular `imports` metadata is not a simple array literal.

Inspect the referenced value or expression. Add `DfTabSet`, `DfTab`, `DfTabContent`, `DfTabLabel`, `DfTabSetOutlet`,
`DfTabSetNav` or `DfTabLink` as used by the template only when the imports shape is clear. Keep the TODO when the
imports value is computed, shared, or otherwise ambiguous.

## Validation

- Review every `TODO(df-migration tabset.*)` comment.
- Check the initial selection, disabled tabs, and selection changes.
- Check that panels render in the right place and that hidden panels behave as expected.
- Check routed tabs with deep links and the browser back button.
- Check the 48px tab height in dense layouts.
- Check tests and page objects that query `.nav-link`, `.nav-item`, `.active` or `.tab-pane`.
