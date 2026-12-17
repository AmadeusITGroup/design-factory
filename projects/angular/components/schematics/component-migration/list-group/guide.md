# List group migration guide

Run `ng generate @design-factory/angular:migrate-list-group --project <project>` to migrate supported legacy list
group markup. Use `--scan` to count legacy list groups without changing files. The scan counts outermost groups and
`list-group-item` elements outside any group (orphan items); nested groups are migrated independently. Orphan items are
migrated like group items, with a TODO asking to migrate their parent group.

## Classification

| Category     | Schematic behavior                                              | AI behavior                                                              |
| ------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Schematic    | Convert mechanical structure and add `list-group.review`        | Verify the conversion and resolve the review TODO                        |
| TODO and AI  | Add a targeted TODO; keep the affected markup                   | Inspect the template and component source, migrate when intent is clear  |
| Human only   | Add a `[human]` TODO; keep the affected group or item unchanged | Leave the marker and the associated markup unchanged                     |
| Human review | Migrate the group; add a `[human]` TODO next to the review TODO | Keep the marker; resolve `list-group.review` but not the flagged concern |

Human-only decisions take priority over AI tasks. Do not edit markup next to a Human only `[human]` marker, even when
part of it looks mechanical. Human review markers (`list-group.size-variant`, `list-group.skip-links`) flag a change
that was already applied: keep the marker unchanged, and do not try to resolve its concern, but handle the rest of the
group like any other migrated group.

The migration is partial. A group is converted even when some items are unsupported: those items keep their legacy
`list-group-item` markup and get a targeted TODO. This includes items nested inside another item and items on hosts
other than `li`, `div`, `a` or `button`. Group-level blockers (`dynamic-classes`, `listbox`, `custom-host`,
`layout-variant`, `no-items`) leave the whole group untouched. A skipped nested group does not block its parent.

Legacy items left inside a converted group are no longer styled correctly. Bootstrap `.list-group-item` takes its
padding, border, colors and background from variables declared on `.list-group`, and the converted group no longer has
that class. This also applies to legacy items rendered by child components (`list-group.external-items`). A rerun cannot
detect items left in a converted group: the TODOs are the only trace. Do not remove them before the item is migrated.

## Legacy API and new API

Legacy list groups are CSS classes from Bootstrap and `@design-factory/design-factory`. The new list group lives in
`@design-factory/angular/list-group` and uses attribute selectors on native hosts.

| Legacy                                                     | Deterministic mapping                                                        |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `ul`, `ol`, `div` with `.list-group`                       | `dfListGroup` / `DfListGroup`, class removed                                 |
| `.list-group-flush`                                        | `borderless`                                                                 |
| `.df-list-group-sm`, `.df-list-group-lg`                   | Removed, with the `list-group.size-variant` `[human]` TODO                   |
| `li`, `div` with `.list-group-item`                        | `dfListGroupItem` / `DfListGroupItem`                                        |
| `button.list-group-item(.list-group-item-action)`          | `button[dfListGroupItem]` / `DfListGroupItemButton`; `type="button"` dropped |
| `a.list-group-item` with `href` or `routerLink`            | `a[dfListGroupItem]` / `DfListGroupItemLink`                                 |
| `.active`, `[class.active]` on a button or link            | `active`, `[active]`                                                         |
| `aria-current`, `[attr.aria-current]` with an active state | Removed; owned by `active`                                                   |
| `aria-current="page"` or `"true"` without an active state  | `active`                                                                     |
| `aria-current="false"` or `""` without an active state     | Removed                                                                      |
| Other `aria-current` values or bindings, no active state   | Kept, with the `list-group.aria-current` TODO                                |
| `routerLinkActive="active"`                                | `routerLinkActive="df-active"` and `ariaCurrentWhenActive="page"`            |
| Bound `[routerLinkActive]` on a link                       | Kept, with the `list-group.router-link-active` TODO                          |
| `.disabled`, `[class.disabled]` on a link                  | `disabled`, `[disabled]`; `aria-disabled` and `tabindex="-1"` removed        |
| `.disabled`, `[class.disabled]` on a button                | `disabled`, `[disabled]`; dropped if a native `disabled` already exists      |
| `.list-group-item-action` on a static `li` or `div`        | Class dropped                                                                |
| Exact rich rows (see below)                                | `df-list-group-item-content`, `-title`, `-description`, `-trailing`          |

Import the symbols from `@design-factory/angular/list-group`. The schematic adds only the symbols actually used,
to the standalone component or declaring NgModule `imports`.

Structured rows are converted only for these exact shapes, on converted static, button and link items:

1. An item with `d-flex justify-content-between` and exactly two children: text, `span` or `strong`, followed by a
   trailing `df-badge`, `span.badge` or `small`.
2. A heading (`h4`, `h5`, `h6`) or `strong`, followed by `p` or `small`.
3. A flex `div` row holding a heading and a trailing element, optionally followed by a description.

Row flex utilities, `mb-0|1|2` and `text-muted|secondary` are dropped on matched parts. Heading tags are unwrapped on
button and link items (phrasing content only) and kept inside the title on static items. `h1` to `h3` are not matched.
The conversion bails out on extra attributes, bindings, references or directives on dropped elements and on structural
blocks. Extra attributes on the item itself stay on the host.

## Schematic review

### `list-group.review`

The group was migrated mechanically. Check structure, spacing, item states and accessible names. Verify that items
that kept legacy markup are tracked by their own TODOs, and that children flagged with `list-group.external-items` are
handled. Remove the TODO after review.

## TODO and AI

These TODOs preserve markup until the second pass. If intent remains ambiguous, leave them unresolved.

### `list-group.no-items`

The group has no `list-group-item` in its own template, so it was kept unchanged. Its items are usually rendered by a
child component, projected through `ng-content`, rendered by a template outlet, or bound dynamically. Find where the
items come from, then migrate the group and its items together so that neither is left half migrated. Leave the TODO
when the items cannot be found.

### `list-group.orphan-item`

A `list-group-item` is not inside a list group in this template. Its group is usually in a parent component template.
The item was migrated like any group item when it is supported (otherwise it also has a targeted item TODO), and its
nested items were handled with it. Search for the usages of this component selector to find the parent group. If that
group is still legacy (often flagged with `list-group.no-items`), migrate it to `dfListGroup`: the item lost its
legacy styling and has no group border or separators until then. Remove the TODO once the parent group is migrated.
Leave it when the parent group cannot be found or is used by several parents with different states.
Items are detected when `list-group-item` is in a static `class`, in an interpolated `class="list-group-item {{ expr }}"`,
or in `[class]`, `[ngClass]` or `[class.list-group-item]`. Only static and interpolated classes are converted.

### `list-group.external-items`

A child of a converted group (custom element, `ng-content` or template outlet) may render legacy `list-group-item`
markup from another template. That markup lost its styling when the group was migrated. Check the child template or the
projected content and migrate its items; a schematic run also covers that template, where items carry a
`list-group.orphan-item` TODO. Remove this TODO when the child renders no legacy list group item.

### `list-group.placeholder-link`

An `a` without a real `href` or `routerLink`, or with `href="#"`/`javascript:void(0)` and a `(click)` handler. It is an
action, not navigation: replace it with `button[dfListGroupItem]`, keeping the handler and the active and disabled
state. Add a real destination instead only when the link truly navigates.

### `list-group.clickable-row`

A `li` or `div` has `(click)`, `role="button"` or `tabindex`. Prefer `button[dfListGroupItem]` for the row; otherwise
put a button inside a static item. Preserve the handler, keyboard behavior and accessible name.

### `list-group.keyboard`

An item has custom keyboard handlers or a `tabindex`, so only that item was kept. Check the handlers in the component
source. If they only duplicate native button or link behavior, migrate the item and remove the redundant handlers and
`tabindex`. Otherwise keep the keyboard behavior and leave the TODO.

### `list-group.form-rows`

An item contains checkbox or radio controls (or `form-check`), so only that item was kept. If the row is a plain item
wrapping the control, migrate it to `dfListGroupItem` on a `li` or `div`, keeping the control and its label inside. Do
not make a button or link host contain the control. Otherwise leave the TODO.

### `list-group.dynamic-classes`

Item classes are bound through `[ngClass]`, `[class]` or `[class.*]` mixing list group tokens. On a group this skips the
whole group. Use component source to map the logic to `dfListGroup` / `dfListGroupItem`, `[active]` and `[disabled]`,
and keep unrelated class logic.

### `list-group.custom-host`

The `list-group` class is on a host that is not `ul`, `ol` or `div` (for example `mat-tree` or virtual scroll), so the
whole group was kept. If the host can be replaced by or wrapped in a native `ul`, `ol` or `div` without breaking the
component that renders it, migrate the group. Otherwise leave the TODO.

### `list-group.dynamic-active`

The active state is set through `[ngClass]` or `[class]` on an unmigrated item. Move it to `[active]` on a button or
link item, or to `routerLinkActive="df-active" ariaCurrentWhenActive="page"`.

### `list-group.router-link-active`

A migrated link item binds `[routerLinkActive]`, so the schematic could not rewrite its classes. Resolve the bound value
from the component source. If it applies the legacy `active` class, replace it with `df-active` and add
`ariaCurrentWhenActive="page"` unless an `ariaCurrentWhenActive` is already set. Otherwise remove the TODO.

### `list-group.static-active`

A static item has an `active` class or binding, but static `dfListGroupItem` has no active input. Turn the row into a
button or link item and bind `[active]`, or remove the state if it is purely decorative.

### `list-group.static-disabled`

A static item has a disabled class or binding, but static `dfListGroupItem` has no disabled input. Turn the row into a
button or link item and use `disabled` / `[disabled]`, or remove the state.

### `list-group.aria-current`

A migrated button or link item keeps `[attr.aria-current]` or a static `aria-current` token other than `page`, `true`
or `false`, without any active state. The item directive owns `aria-current` through `active` and overrides it at
runtime. When the value marks the current item, remove the attribute and bind `[active]` to a boolean (for example
`[attr.aria-current]="cur ? 'page' : null"` becomes `[active]="cur"`). Otherwise remove it if it is not needed, or ask
for a design review if another token (`step`, `location`, `date`, `time`) is required.

### `list-group.structured-content`

A rich row uses layout utilities (`d-flex`, `justify-content-*`, `gap-*`, `w-100`, `row`, `col*`) or headings and
paragraphs that did not match an automatic pattern. Rebuild it with `df-list-group-item-content` holding
`df-list-group-item-title` and `df-list-group-item-description`, plus `df-list-group-item-trailing`. On button and link
items use phrasing content only. Do not discard heading meaning without checking the page outline.

### `list-group.utility-overrides`

`px-0`, `p-0`, `border-0` or `rounded-0` were kept on the group or its items. Check whether the new component still
needs them. Prefer `borderless` for border removal.

### `list-group.nested-interactive`

A converted button or link item contains interactive controls, which is invalid HTML. Restructure the row: keep the
primary action on the item and move other controls out of it, or use a static item with separate controls.

### `list-group.nested-item`

A `list-group-item` sits inside another item of the same group, so it was kept. It usually only borrowed the item
padding or borders. Remove the class, or replace it with spacing or border utilities when the visual result must stay.
Do not add `dfListGroupItem` to it. Leave the TODO when the intent is unclear.

### `list-group.custom-item-host`

A `list-group-item` is on a host that the item directives do not match (for example a custom element or a `span`), so
it was kept. Wrap it in an `li` or `div` with `dfListGroupItem` (or use an existing wrapper) and remove the legacy class
from the host. Leave the TODO when the host component styles its own host or when CSS targets this element with the
legacy class.

### `list-group.indirect-component-imports`

The shared import pass could not update the Angular scope safely. Inspect the indirect `imports` value and add the
required `DfListGroup`, item and structured part symbols. Leave it unresolved when ownership is unclear.

## Human only

Leave these markers unchanged during AI migration. Blocking markers also keep their associated markup unchanged. Human
review markers (`size-variant`, `skip-links`) sit on groups that were already migrated: the AI may still verify the
conversion and resolve the adjacent `list-group.review` TODO.

### `list-group.size-variant`

Human review. `df-list-group-sm|lg` has no equivalent and was removed. A designer must decide how density should be
handled. Do not restore the legacy class or add custom spacing.

### `list-group.listbox`

The group uses `role="listbox"` or `aria-selected`. `dfListGroup` has no selection semantics. The whole group is
unchanged.

### `list-group.layout-variant`

Horizontal (`list-group-horizontal*`) and numbered (`list-group-numbered`) groups have no equivalent, including hosts
that use these classes without `list-group`. The whole group is unchanged.

### `list-group.contextual-color`

An item uses `list-group-item-*` colors. Only that item stays unchanged; the design needs reassessment.

### `list-group.skip-links`

Human review. The group belongs to the skip links feature (`df-skip-links*` classes or `dfSkipLink`). It was migrated
like any other group, but the legacy focus and visibility styling no longer applies. Verify that links stay hidden
until focused and keyboard accessible. Do not add or change the skip links styling.

### `list-group.style`

The style pass only marks legacy selectors (`list-group`, `list-group-item`, `list-group-item-action`,
`list-group-flush`, `df-list-group-sm|lg`, `list-group-item-*`); it never renames selectors or changes declarations.
AI must not investigate or modify these TODOs or any stylesheets.

## Behavior changes

- Native `button` items default to `type="button"`, so the explicit attribute is dropped.
- `aria-current` is owned by `active` (and by `ariaCurrentWhenActive` with `routerLinkActive`). Manual values are
  removed or converted to `active`; values that cannot be converted safely are kept with a TODO. A converted value is
  normalized to `"true"` on buttons and `"page"` on links.
- Router active links use `df-active` instead of `active`.
- Disabled links use `disabled` and drop `aria-disabled` and `tabindex="-1"`.
- Skip links groups lose the legacy focus and visibility styling.
- Partial mode leaves legacy items unstyled until each one is migrated: they lose the `.list-group` variables.
- Row margin utilities (`mb-*`) are dropped on matched structured parts.

## Imports and validation

The schematic adds only the symbols required by actual conversions. Legacy imports are not touched: remove them only
after checking all remaining usages.

After the AI pass, check rendered structure, active and disabled states, keyboard navigation, accessible names and
custom CSS dependencies. Use the client's narrowest existing typecheck and component tests.
