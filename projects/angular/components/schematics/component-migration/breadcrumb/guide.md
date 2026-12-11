# Breadcrumb Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-breadcrumb` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy breadcrumbs are CSS-only Design Factory / Bootstrap markup — there is no legacy Angular component or module:

```html
<nav aria-label="Breadcrumb">
  <ul class="breadcrumb">
    <li class="breadcrumb-item">
      <a class="df-breadcrumb-icon" href="...">Previous Level</a>
    </li>
    <li class="breadcrumb-item"><a href="...">Level 1</a></li>
    <li class="breadcrumb-item active" aria-current="page">Current Page</li>
  </ul>
</nav>
```

- `.breadcrumb` — container on `<ul>`/`<ol>`
- `.breadcrumb-item` — each `<li>`
- `.active` (+ `aria-current="page"`) — current-page `<li>`
- `.breadcrumb-sm` / `.breadcrumb-lg` — size variants
- `.df-breadcrumb-icon` — mobile back-arrow link ("Previous Level" item)
- `.df-breadcrumb-item-icon` — per-item icon `<span>` inside a link

## New API

Standalone exports from `@design-factory/angular/breadcrumb`:

```ts
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';
```

```html
<df-breadcrumb aria-label="Breadcrumb">
  <df-breadcrumb-item><a dfBreadcrumbLink routerLink="/level1">Level 1</a></df-breadcrumb-item>
  <df-breadcrumb-item>Current Page</df-breadcrumb-item>
</df-breadcrumb>
```

- `<df-breadcrumb>` is the `role="navigation"` landmark and carries the required `aria-label`; no outer `<nav>` is needed.
- The last `<df-breadcrumb-item>` is detected as the current page automatically (`aria-current="page"`); no `active` class.
- `dfBreadcrumbLink` is required on every projected `<a>`; it renders the mobile back-arrow and separators automatically.
- Separators between items are rendered by the component — do not author separator/chevron characters or elements.
- Size variants and a dedicated "Previous Level" item no longer exist.

## Deterministic Schematic Changes

The schematic handles these changes when the markup is fully static:

- `<ul class="breadcrumb">` / `<ol class="breadcrumb">` -> `<df-breadcrumb aria-label="...">`
- surrounding `<nav>` unwrapped only when its only metadata is an optional static or bound `aria-label`
  (`[aria-label]`/`[attr.aria-label]`), which is moved onto `<df-breadcrumb>` verbatim, preserving pipes/expressions
- `<li class="breadcrumb-item">` -> `<df-breadcrumb-item>`, `breadcrumb-item` class removed
- `dfBreadcrumbLink` added to each item `<a>`
- `active` class always removed from every item; `aria-current` always removed when present
  (current page is detected automatically by position, so neither has any meaning in the new API)
- a bare `[class.active]="expr"` binding on an item is also always removed — it toggles only the
  `active` class, so no information is lost. This is safe even when the item's position can't be
  proven static (e.g. inside `@for`); it does not apply to `[ngClass]`/`[class]` bindings, since
  those may mix `active` with other classes and can't be safely rewritten automatically (see
  `breadcrumb.dynamic-active` below)
- `df-breadcrumb-item-icon` class removed from per-item icon `<span>` (the icon markup is kept)
- the legacy `df-breadcrumb-icon` "Previous Level" item dropped
- `breadcrumb-sm` / `breadcrumb-lg` size classes removed
- `DfBreadcrumb`, `DfBreadcrumbItem`, and `DfBreadcrumbLink` added to component/module imports
- TODO comments for cases that need review or manual migration

Breadcrumbs with dynamic or generated items (`@for`, `@if`, `*ngFor`, `[ngClass]`, `[class]`) are partially migrated:
per-item edits (tag rename, class cleanup, `active`/`[class.active]` removal, `dfBreadcrumbLink`) are applied
automatically, preserving the control-flow structure; container-level concerns (current-page detection,
`aria-label`) are flagged for human review.

Breadcrumbs with a dynamic class binding on the container itself (`[ngClass]` on the `<ul>`) and non-navigation usages
(steppers with `disabled` items) are left untouched with a `[human]` TODO for manual migration.

## TODO Codes

TODO comments may include `[human]`. Verify every TODO and remove it only when the underlying issue is actually
resolved. Preserve `[human]` TODO comments unchanged so a human can review them after the AI-assisted pass.

### `breadcrumb.review`

The breadcrumb was migrated automatically. Verify structure, links, current-page detection, and responsive behavior
(mobile truncation and back-arrow). Remove once confirmed.

### `breadcrumb.previous-level`

Human review only. The legacy "Previous Level" back-arrow item (`<a class="df-breadcrumb-icon">`) was removed. The new
`df-breadcrumb` renders the mobile back-arrow automatically via `dfBreadcrumbLink` on the second-to-last item at the
≤ 576 px breakpoint. Confirm the mobile behavior and that no navigation handler on the removed item is still needed.

### `breadcrumb.size-variant`

Human review only. Legacy `breadcrumb-sm` / `breadcrumb-lg` have no equivalent — the Angular component always renders
at the default size. Confirm the layout is acceptable without a size variant.

### `breadcrumb.aria-label`

Human review only. Confirm the accessible name on `<df-breadcrumb>`. The schematic reuses a static `aria-label` from
the legacy `<nav>` or `<ul>` when present. When the label is instead a binding (`[aria-label]`/`[attr.aria-label]`,
for example `[attr.aria-label]="'X.Y.Z' | translate"`), the binding is moved to `<df-breadcrumb>` verbatim and no TODO
is emitted, since no information is lost. This TODO is only emitted when no static or bound `aria-label` is found at
all, in which case the schematic inserts `aria-label="Breadcrumb"`. If the original `<nav>` could not be unwrapped (it
wrapped more than the list), remove the now-redundant `<nav>` navigation landmark.

### `breadcrumb.nav-attributes`

Human review only. The surrounding `<nav>` had metadata other than a static `aria-label` (for example, a class, ID,
directive, binding, template reference, or event handler), so it was preserved rather than silently dropping that
behavior. Review whether the outer navigation landmark is still needed and move any applicable metadata to
`<df-breadcrumb>` manually.

### `breadcrumb.dynamic-structure`

Human review only. The container `<ul>` has a dynamic class binding (`[ngClass]`/`[class.xxx]`) so it was not migrated.
Migrate manually:

- replace `<ul class="breadcrumb">` with `<df-breadcrumb aria-label="...">`;
- convert each `<li class="breadcrumb-item">` to `<df-breadcrumb-item>` with `<a dfBreadcrumbLink>` for links;
- make the last emitted item the current page (plain content, no `active`);
- remove manually rendered separators/chevrons — the component renders them.

### `breadcrumb.dynamic-current-page`

Human review only. The breadcrumb has items generated dynamically (`@for` / `@if` / `*ngFor`) so the schematic cannot
determine which item renders last at compile time. The Angular component detects the last `<df-breadcrumb-item>` as
the current page automatically. The schematic already strips the static `active` class and `aria-current` attribute
from every item (they have no meaning in the new API), so verify that your item order actually places the current
page last.

A common legacy pattern uses the loop's last-item value to render links for ancestor items and plain content for the
current page. The following shows the legacy shape for reference; the deterministic schematic removes `active` and
`aria-current` but otherwise preserves this control-flow structure:

<!-- prettier-ignore -->
```html
<!-- Legacy input before the deterministic schematic runs. -->
@for (item of hierarchy(); track item; let lastItem = $last) {
  @if (!lastItem) {
    <df-breadcrumb-item>
      <a href="javascript:void(0);" (click)="onItemClick(item)" dfBreadcrumbLink>{{ item }}</a>
    </df-breadcrumb-item>
  } @else {
    <df-breadcrumb-item class="active" aria-current="page">{{ item }}</df-breadcrumb-item>
  }
}
```

When both branches represent the same logical item, move the condition inside one item so every iteration emits exactly
one `<df-breadcrumb-item>`:

<!-- prettier-ignore -->
```html
@for (item of hierarchy(); track item; let lastItem = $last) {
  <df-breadcrumb-item>
    @if (!lastItem) {
      <a href="javascript:void(0);" (click)="onItemClick(item)" dfBreadcrumbLink>{{ item }}</a>
    } @else {
      {{ item }}
    }
  </df-breadcrumb-item>
}
```

Apply the same rewrite to equivalent `*ngFor` / `*ngIf` forms. Preserve the loop expression, tracking expression, item
label, link target, directives, attributes, and event handlers. Remove legacy `active` and `aria-current`; the final
rendered `<df-breadcrumb-item>` receives `aria-current="page"` from the component automatically.

Only perform this rewrite when the last-item alias and both branches are clear and each branch emits one version of the
same logical breadcrumb item. The expected difference between an ancestor link and plain current-page content is safe;
it is not, by itself, a reason to keep the TODO. Preserve the loop expression, tracking expression, item label, link
target, directives, attributes, and event handlers while removing only obsolete `active` and `aria-current` markers.

After verifying that the collection always emits at least one item and that its final emitted item is the current page,
remove the `breadcrumb.dynamic-current-page` TODO. Keep the TODO when either branch emits multiple items, represents a
different logical item, has unrelated side effects, the collection may be empty without another current-page item, or
the current-page ordering cannot be proven.

### `breadcrumb.dynamic-active`

Human review only. Emitted per-item on a `<df-breadcrumb-item>` that has an `[ngClass]` or `[class]` binding whose
expression may reference `active` alongside other classes (a bare `[class.active]` binding is handled automatically
by the schematic and never produces this TODO). The Angular component detects the last `<df-breadcrumb-item>` as the
current page automatically, so the `active` part of the binding is usually redundant, but the schematic can't safely
rewrite an arbitrary expression on its own. Resolve manually:

- If the expression only ever toggles `active` (e.g. `[ngClass]="{ active: isLast }"` or
  `[class]="isLast ? 'active' : ''"`), remove the whole binding.
- If the expression also manages other classes (e.g. `[ngClass]="{ active: isLast, disabled: isDisabled }"`), remove
  only the `active` key/condition and keep the rest (e.g. `[ngClass]="{ disabled: isDisabled }"`); convert to a plain
  `[class.xxx]="expr"` binding if only one class remains.
- After editing, check whether the binding is now empty (e.g. `[ngClass]="{}"`) and remove it entirely if so.
- Order the items so the current page is actually last, since that is what now determines the current-page styling.

### `breadcrumb.non-navigation`

Human review only. This `.breadcrumb` markup is used for something other than site navigation — typically a wizard /
stepper with `disabled` steps. `df-breadcrumb` has no step or disabled semantics and applies `role="navigation"`. Do not
force the migration; use a stepper component or keep the existing markup.

### `breadcrumb.style`

Human review only. AI must not investigate or change this TODO or any stylesheet. `.breadcrumb` and `.breadcrumb-item`
are also Bootstrap classes, so a match is not necessarily a Design Factory breadcrumb. The mapping below is for manual
migration.

| Legacy selector            | New selector or API   | Notes                                                                    |
| -------------------------- | --------------------- | ------------------------------------------------------------------------ |
| `.breadcrumb`              | `.df-breadcrumb`      | Host class on `<df-breadcrumb>`.                                         |
| `.breadcrumb-item`         | `.df-breadcrumb-item` | Host class on `<df-breadcrumb-item>`.                                    |
| `.breadcrumb-item.active`  | last item (auto)      | Current page is detected by position; style via `[aria-current="page"]`. |
| `.breadcrumb-sm`           | none                  | Size variants removed.                                                   |
| `.breadcrumb-lg`           | none                  | Size variants removed.                                                   |
| `.df-breadcrumb-icon`      | `dfBreadcrumbLink`    | Mobile back-arrow rendered automatically; no dedicated item/class.       |
| `.df-breadcrumb-item-icon` | projected icon markup | Project the icon directly inside `<df-breadcrumb-item>`.                 |

### `breadcrumb.indirect-component-imports`

The component needs the breadcrumb imports, but its Angular `imports` metadata is not a simple array literal. Inspect the
referenced value and add `DfBreadcrumb`, `DfBreadcrumbItem`, and `DfBreadcrumbLink` only when the shape is clear;
otherwise preserve the TODO for human review.

## Validation

After AI-assisted breadcrumb migration:

1. Confirm no unexpected `<ul class="breadcrumb">` / `.breadcrumb-item` navigation markup remains.
2. Run the narrowest useful typecheck/build command for touched projects when the command is clear.
3. Run visual or e2e checks for responsive truncation, the mobile back-arrow, and current-page rendering when available.
4. Ask the user before running broad or expensive validation commands if the right command is unclear.
