# Badge Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-badge` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy badges are plain elements styled by the Bootstrap and Design Factory `.badge` classes. The same markup was used
for read-only, interactive, and closable labels:

```html
<!-- read-only -->
<span class="badge bg-success">Success</span>
<span class="badge bg-info-soft df-badge-lg">Info</span>
<span class="badge df-badge-outline-danger">Error</span>
<span class="badge df-badge-dot bg-warning">Pending</span>
<span class="badge bg-danger"><span class="fa-light fa-minus-octagon df-badge-icon"></span>Error</span>

<!-- interactive -->
<span class="badge bg-info" role="button" tabindex="0" (click)="select()" (keyup.enter)="select()">Filter</span>

<!-- closable -->
<span class="badge df-closable bg-success">
  Paris
  <button type="button" aria-label="Remove Paris" (click)="remove()">
    <span aria-hidden="true" class="fa-light fa-times"></span>
  </button>
</span>

<!-- interactive and closable -->
<div class="badge df-closable bg-success" role="group" tabindex="0" aria-label="..." (keyup)="onKey($event)">
  <span role="button" aria-hidden="true" (click)="select()">Paris</span>
  <button type="button" aria-hidden="true" tabindex="-1" (click)="remove()">
    <span class="fa-light fa-times"></span>
  </button>
</div>
```

Legacy classes:

- `.badge`: base class;
- `.bg-{type}` (solid), `.bg-{type}-soft` (soft), `.df-badge-outline-{type}` (outline), with `success`, `info`,
  `warning`, `danger`, `neutral`, `light`, `tip`, `chromatic1`, `chromatic2`, `white`;
- `.df-badge-dot`: dot marker;
- `.df-badge-sm`, `.df-badge-lg`, `.df-badge-xl`: sizes (no class is the default size);
- `.rounded-pill`: pill shape;
- `.df-badge-icon`: leading icon spacing, and `.text-{type}` on that icon for "color-mix" icon colors;
- `.df-closable`: closable container with a child close `<button>`;
- `.disabled`, `disabled`, `aria-disabled="true"`: disabled interactive or closable badge.

## New API

The legacy badge is split by semantics into three standalone components:

```ts
import { DfBadge } from '@design-factory/angular/badge';
import { DfTag, DfTagButton } from '@design-factory/angular/tag';
```

```html
<!-- read-only -->
<df-badge type="success">Success</df-badge>
<df-badge type="warning" appearance="dot" size="lg">Pending</df-badge>

<!-- closable label -->
<df-tag type="success" aria-label="Paris. Press Delete to remove" (closeRequested)="remove()">Paris</df-tag>

<!-- interactive label -->
<df-tag-button type="info" aria-label="Filter. Press Enter to select" (click)="select()">Filter</df-tag-button>
```

| Component       | Inputs and outputs                                                                                          | Defaults              |
| --------------- | ----------------------------------------------------------------------------------------------------------- | --------------------- |
| `df-badge`      | `type`, `size` (`sm`, `md`, `lg`), `appearance` (`solid`, `dot`)                                            | `info`, `md`, `solid` |
| `df-tag`        | `type`, `size` (`md`, `lg`), `appearance` (`soft`, `outline`), `disabled`, `aria-label`, `(closeRequested)` | `info`, `md`, `soft`  |
| `df-tag-button` | `type`, `size` (`md`, `lg`), `appearance` (`soft`, `outline`), `disabled`, `aria-label`, host `(click)`     | `info`, `md`, `soft`  |

Supported types are `success`, `info`, `warning`, `danger`, `neutral`, `tip`, `chromatic1`, `chromatic2`, and `white`.

Key differences:

- `df-badge` is never interactive: no role, `tabindex`, or handlers. Only badges can be `solid` or `dot`; only tags can
  be `soft` or `outline`.
- `df-tag` and `df-tag-button` require a localized `aria-label` that names the value and describes the action. They
  manage `role`, `tabindex`, `aria-disabled`, and keyboard handling themselves.
- `df-tag-button` turns `Enter` / `Space` into its host `(click)`. It is never closable.
- `df-tag` renders its own close button and emits `(closeRequested)` on click or `Delete` / `Backspace`. The close click
  does not bubble, and the component does not remove itself: the parent removes the value.
- `xl`, `light`, `rounded-pill`, arbitrary `bg-*` colors, and "color-mix" icon colors are not supported.

## Deterministic Schematic Changes

The schematic finds every element with a static `badge` class (except `df-badge`, `df-tag`, and `df-tag-button`) and
routes it:

| Legacy pattern                                                                         | Result                                     |
| -------------------------------------------------------------------------------------- | ------------------------------------------ |
| No `role="button"`, no `.df-closable`, no child button, no click or key handler        | `df-badge`                                 |
| `role="button"` on the badge, or a native `<button>` with `type="button"` or no `type` | `df-tag-button`                            |
| `.btn`, `dfButton`, or `dfIconButton` on the badge host (handled by `migrate-button`)  | Unchanged, `badge.native-interactive-host` |
| `.df-closable` with exactly one direct child close `<button>` with only a `(click)`    | `df-tag`                                   |
| Anything else                                                                          | Unchanged, with a skip TODO (see below)    |

For migrated elements, it handles these changes:

- element renamed to `df-badge`, `df-tag`, or `df-tag-button`;
- color, appearance, and size classes mapped to inputs, omitting the default values:

  | Legacy class               | `df-badge`                                   | `df-tag` / `df-tag-button`                   |
  | -------------------------- | -------------------------------------------- | -------------------------------------------- |
  | `.bg-{type}`               | `type="{type}"`                              | `type="{type}"` + `badge.appearance-changed` |
  | `.bg-{type}-soft`          | `type="{type}"` + `badge.appearance-changed` | `type="{type}"`                              |
  | `.df-badge-outline-{type}` | `type="{type}"` + `badge.appearance-changed` | `type="{type}" appearance="outline"`         |
  | `.df-badge-dot`            | `appearance="dot"`                           | Not converted (`badge.dot-tag`)              |
  | `.df-badge-sm`             | `size="sm"`                                  | Default `md` + `badge.size-changed`          |
  | `.df-badge-lg`             | `size="lg"`                                  | `size="lg"`                                  |
  | `.df-badge-xl`             | `size="lg"` + `badge.size-changed`           | `size="lg"` + `badge.size-changed`           |
  | `light` color              | `type="neutral"` + `badge.light-color`       | `type="neutral"` + `badge.light-color`       |
  | `.rounded-pill`            | Removed + `badge.rounded-pill`               | Removed + `badge.rounded-pill`               |

- `badge`, color, size, appearance, `df-closable`, `rounded-pill`, and `disabled` class tokens removed; other classes
  kept on the host; an empty `class` attribute removed;
- `df-badge-icon` removed from child icons (the component spaces a leading icon itself);
- for tags: `role`, `tabindex`, `[attr.tabindex]`, and `type="button"` on a native button removed;
- for tags: `disabled`, `.disabled`, `aria-disabled="true"` -> `disabled`, `[class.disabled]="expr"` ->
  `[disabled]="!!(expr)"` (the `disabled` input treats `0` and `''` as true), and `[attr.disabled]`,
  `[attr.aria-disabled]` -> `[disabled]="expr"`. For `df-tag`, the close button disabled state is
  used when the container has none. An existing `[disabled]` binding is kept;
- for tags: static `aria-label` kept, `[attr.aria-label]` -> `[aria-label]`. Otherwise the `df-tag` close button label
  or the plain text content is used as `aria-label`, with a `badge.aria-label-review` TODO;
- for `df-tag-button`: key handlers removed. An `Enter` / `Space` handler without `$event` becomes `(click)` when there
  is none, and is dropped when it repeats `(click)`;
- for `df-tag`: the close button and its icon removed, and its `(click)` handler moved to `(closeRequested)` without
  `$event.stopPropagation()` statements. Other `$event` uses are kept with a `badge.close-handler` TODO. `Delete` / `Backspace` handlers that repeat the close handler are dropped, other key
  handlers are removed with a `badge.key-handler` TODO;
- `DfBadge`, `DfTag`, and `DfTagButton` added once to standalone component imports or to the declaring NgModule;
- `[human]` style TODOs on legacy badge selectors in component stylesheets;
- TODO comments for cases that need review or AI/manual migration.

Do not repeat these changes unless the schematic missed a local occurrence.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final result must remain visible for human verification.

Some TODOs start with a detail (for example the removed handlers or the reason a badge was skipped) before the generic
message.

### `badge.review`

The badge was migrated to `df-badge`. Verify its `type`, `size`, `appearance`, and content: the text must convey the
status on its own, because color is never the only carrier of meaning. Remove the TODO when the result is correct.

### `badge.tag-review`

The badge was migrated to `df-tag` or `df-tag-button`. Verify the `type`, `size`, `appearance`, `disabled` state,
`aria-label`, and handlers:

- `df-tag-button` `(click)` also fires on `Enter` / `Space`;
- `df-tag` `(closeRequested)` fires on the close button and on `Delete` / `Backspace`, and the parent must remove the
  value from its model;
- content projected into `df-tag-button` must not contain links, buttons, form controls, or focusable elements.

When the TODO says that a native button had no `type`, the legacy button submitted its parent form. If it was inside a
`<form>` and the submission was intended, call the submit logic from `(click)`; otherwise remove the detail.

Remove the TODO when the result is correct.

### `badge.custom-styles`

Custom classes were kept on the `df-tag` or `df-tag-button` host. Human review only: check that they still apply to the
new component (the internal structure and classes changed, see `badge.style`). Do not change stylesheets from the
AI-assisted pass.

### `badge.dynamic-classes`

Legacy badge classes are set with `[class]`, `[ngClass]`, a static `ngClass`, an interpolated `class`, or `[class.x]` on a legacy badge
class, so the element was left unchanged.

Inspect the expression and choose the target component from the markup (read-only, `role="button"`, or closable), then
bind the inputs:

```html
<!-- before -->
<span class="badge" [ngClass]="ok ? 'bg-success' : 'bg-danger'">{{ status }}</span>
<!-- after -->
<df-badge [type]="ok ? 'success' : 'danger'">{{ status }}</df-badge>
```

Map `light` to `neutral` and other legacy appearances as described in Deterministic Schematic Changes. When the
expression returns a `string`, type it with `DfBadgeType` / `DfTagType` where the value is produced. Add the component
import and remove `NgClass` only when it is unused.

### `badge.unsupported-color`

The badge uses a `bg-*` or `df-badge-outline-*` color that has no typed equivalent (for example `bg-primary` or
`bg-secondary`), so the element was left unchanged. Pick the closest supported type with the user or the designer:
`info` for neutral brand accents, `neutral` for grey. If no type fits, keep the legacy markup and the TODO for human
review.

The same TODO is used when the badge has several color classes (for example `bg-success df-badge-outline-danger`): the
type and appearance are ambiguous, so keep a single color class and migrate manually.

### `badge.light-color`

`light` is not supported and was mapped to `type="neutral"`. Human review only: confirm the color. On dark or colored
surfaces, `type="white"` is usually the right replacement.

### `badge.appearance-changed`

The legacy appearance has no equivalent on the target component:

- `df-badge` is `solid` or `dot`, so a soft or outline read-only badge became solid;
- `df-tag` and `df-tag-button` are `soft` or `outline`, so a solid interactive or closable badge became soft.

Human review only. A designer must confirm the new look. Do not recreate the legacy appearance with custom styles.

### `badge.size-changed`

The legacy size has no equivalent: `xl` became `lg` (32px), and `sm` became the default `md` on tags. Human review
only: check the surrounding layout and alignment.

### `badge.rounded-pill`

The `rounded-pill` class was removed because the new components have a fixed shape. Human review only: confirm the
shape change is acceptable. Do not add `rounded-pill` back.

### `badge.icon-color`

A child icon uses a `text-{type}` class for the legacy "color-mix" icon color. The class was kept, but the new
components do not support color-mix icons. Human review only: decide whether to keep the colored icon or remove the
class so the icon uses the component text color.

### `badge.dot-tag`

The badge combines `df-badge-dot` with an interactive or closable pattern. Dots are only available on read-only
`df-badge`. Choose one:

- `df-badge appearance="dot"` without handlers, close button, `role`, or `tabindex` when the interaction is not needed;
- `df-tag` or `df-tag-button` without the dot when the interaction is needed.

Ask the user when the intent is unclear.

### `badge.interactive-closable`

The badge has a confirmed primary action **and** a separate close action, which no new component supports: a host
`role="button"` or `(click)` handler plus a valid close button, or a `span[role="button"]` with its own handler next
to a close button. Choose `df-tag-button` (primary action only) or `df-tag` (closable label) from the intent, and move
the other action elsewhere (for example a separate button or a menu) after asking the user.
When the host has `role="button"` or a `(click)` handler, the host action and the close action cannot be combined.

### `badge.interactive-review`

The badge has `role="group"` or a `span[role="button"]`, but the migration could not confirm a distinct primary action
next to a close control (for example both controls call the same removal directive, or the label has no visible
handler). Two controls are not necessarily two actions. Check the behavior, including external listeners and
directives, then migrate to `df-tag` (closable label), `df-tag-button` (primary action) or `df-badge` (passive label).

### `badge.unsupported-close`

The badge looks closable but does not match the `df-tag` pattern (a label with exactly one direct child close
`<button>` with a single `(click)`). The badge was left unchanged. This is a migration limitation, not proof of a
second action. The TODO starts with the reason:

- **Close button inside control flow or a nested element** (for example `@if (removable) { <button> }`), or
  **controlled by `hidden`** (for example `<button [hidden]="!removable">`): `df-tag` renders its close button by
  default. Migrate to a single `df-tag` and bind `[closable]="removable"`, which keeps the tag appearance and removes the
  close button and its `Delete` / `Backspace` shortcuts when the value is `false`. Use `[disabled]` when the value is
  temporarily locked.
- **Several buttons**, **a close button without a single `(click)`** (for example one managed by a directive such as
  `dfManageBadgeEventsSelect`), **`df-closable` without a close button**, or **a button without `df-closable`**:
  inspect the markup. Migrate to `df-tag` only when there is one clear close action; otherwise keep it unchanged for
  human review.
- **A close button that may submit or reset a form** (`type="submit"`, `type="reset"`, a bound `[type]`, or a `form*`
  attribute): `df-tag` replaces it with a non-form close button, so the native submission or reset would be lost. Keep
  the form action on a separate button, then migrate to `df-tag`.
- **A native button that contains a close button**: this markup is invalid HTML. Rebuild it as `df-tag` or
  `df-tag-button`.
- **A close button that contains another badge**: the close button cannot be removed without losing the nested badge.
  Decide where the nested badge belongs (usually next to the label) before migrating to `df-tag`.

When migrating to `df-tag`, apply the same changes as the schematic: remove the close button, move its handler to
`(closeRequested)`, add a localized `aria-label`, and add `DfTag` to the imports.

### `badge.interactive-without-role`

The badge has `(click)` or key handlers but no `role="button"`, so it was not keyboard accessible. Decide from the
handler:

- it triggers an action: migrate to `df-tag-button`, keep `(click)`, remove `Enter` / `Space` handlers, and add a
  localized `aria-label`;
- it is unrelated to the badge (for example a stray `stopPropagation`): migrate to `df-badge` and move the handler to a
  parent element if still needed.

### `badge.native-interactive-host`

The badge host has link, form, or button semantics that `df-tag-button` does not support. The TODO starts with the
case:

- a native `<a>`;
- a `<button>` that may submit or reset a form (`type` other than `button`, a bound `[type]`, or `form*` attributes);
- a host that is also a button: legacy `.btn` class, or `dfButton` / `dfIconButton` (already migrated by
  `migrate-button`). These hosts are left to `migrate-button`, so both schematics give the same result in any order.

Fixes:

- For links (`href`, `routerLink`), keep the native element and remove the badge classes, or use a `df-badge` inside
  the link when the visual is needed. Do not replace navigation with a `(click)` handler unless the user asks for it.
- For submit or reset buttons, keep the native button with its form behavior. Migrate to `df-tag-button` only when the
  form action can move to `(click)` without changing behavior.
- For button hosts, choose between a DF button (remove the badge classes, keep `dfButton`) and a `df-tag-button`
  (remove `dfButton` / `.btn*` classes and apply the badge mapping) based on the visual intent. A counter is usually a
  `df-badge` inside the button.

### `badge.key-handler`

The legacy key handlers listed in the TODO were removed. `df-tag-button` turns `Enter` / `Space` into `(click)`, and
`df-tag` turns `Delete` / `Backspace` into `(closeRequested)`. Read the removed handlers:

- if they only repeated the click or close action, remove the TODO;
- if they had other logic (other keys, `$event` checks, focus management), move it to `(click)` /
  `(closeRequested)` or to a parent element, and ask the user when the intent is unclear.

### `badge.missing-aria-label`

`aria-label` is required on `df-tag` and `df-tag-button`, and the schematic could not derive one, so the template does
not compile until it is added. Add a localized label that names the value and describes the action, for example
`Filter. Press Enter to select` (`df-tag-button`) or `Paris. Press Delete to remove` (`df-tag`). Follow the project's
i18n approach (for example `i18n-aria-label` or a translated binding).

### `badge.aria-label-review`

The `aria-label` was reused from the legacy close button label or generated from the badge text. Localize it with the
project's i18n approach and make it describe the action, as in `badge.missing-aria-label`.

### `badge.close-handler`

`df-tag` emits `(closeRequested)` without an event and stops the close click itself. The close button handler either
used `$event` (moved as is) or only contained `$event.stopPropagation()` (not moved).

- Remove `$event` arguments and `$event.preventDefault()` / `$event.stopPropagation()` calls, and update the method
  signature when it is only called from this template.
- When no `(closeRequested)` was added, add one that removes the value, or confirm that the tag must not be closable
  and migrate it to `df-badge` or `df-tag-button`.

### `badge.style`

The schematic found a CSS or SCSS selector that references legacy badge classes. Generic utilities such as `.bg-success`
are only flagged when combined with a legacy badge class.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

| Legacy selector                                | New selector                                          | Notes                                                           |
| ---------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------- |
| `.badge`                                       | `df-badge` / `.df-badge`, `.df-tag`, `.df-tag-button` | Use the class of the component the badge was migrated to.       |
| `.badge.bg-{type}`, `.badge.bg-{type}-soft`    | `.df-badge-{type}`, `.df-tag-{type}`                  | Type classes are applied by the `type` input.                   |
| `.df-badge-outline-{type}`                     | `.df-tag-outline.df-tag-{type}`                       | `df-badge` has no outline appearance.                           |
| `.df-badge-dot`                                | `.df-badge-dot`                                       | Applied to `df-badge` by `appearance="dot"`.                    |
| `.df-badge-sm`, `.df-badge-lg`, `.df-badge-xl` | `.df-badge-sm`, `.df-badge-lg`, `.df-tag-lg`          | `xl` has no replacement; tags have no `sm`.                     |
| `.df-badge-icon`                               | Icon projected into the component                     | The component spaces a leading icon itself.                     |
| `.df-closable`, `.badge button`                | `.df-tag`, `.df-tag-close`                            | The close control is internal and its icon is not customizable. |
| `.badge[role='button']`, `span[role='button']` | `.df-tag-button`, `.df-tag-action`                    | The primary action is an internal span.                         |
| `.badge.disabled`, `.badge[disabled]`          | `[aria-disabled='true']` on the tag host              | Set by the `disabled` input.                                    |

Prefer removing overrides that only recreated the legacy look over retargeting them to internal classes.

### `badge.indirect-component-imports`

The component needs `DfBadge`, `DfTag`, or `DfTagButton`, but its Angular `imports` metadata is not a simple array
literal.

Inspect the referenced value or expression. Add the needed symbols to the actual imports list only when the shape is
clear. Preserve the TODO when the imports value is computed, shared, or otherwise ambiguous.

## Non-Angular HTML

The schematic only processes Angular component templates. It intentionally does not rewrite:

- strings later assigned through `[innerHTML]`;
- Mustache, email, PDF, or server-rendered HTML templates;
- arbitrary TypeScript strings outside `@Component` template metadata.

Do not insert `df-badge`, `df-tag`, or `df-tag-button` into such HTML. Angular will not instantiate the components
there. Legacy `.badge` markup remains appropriate unless the rendering flow is redesigned as Angular template content.

## Tests

Unit tests, e2e tests, and page objects are not migrated. Report as follow-up work the selectors and interactions that
target:

- `.badge`, `.bg-*`, `.df-badge-*`, `.df-closable`, or `[role="button"]` on badges;
- the legacy close `<button>` inside a badge (now an internal `.df-tag-close` span, not a button);
- `keyup` events used to activate or close a badge (the components handle `keydown`).

## Validation

After AI-assisted badge migration:

1. Review every `TODO(df-migration badge.*)` comment.
2. Search Angular templates for unexpected remaining `class="... badge ..."` usages outside non-Angular HTML.
3. Confirm every `df-tag` and `df-tag-button` has an `aria-label`; the template does not compile otherwise.
4. Confirm `DfBadge`, `DfTag`, and `DfTagButton` appear exactly once in each required standalone or NgModule imports
   scope.
5. Run the narrowest useful typecheck/build command for touched projects when the command is clear.
6. Run visual or e2e checks for appearance changes, close actions, and keyboard interaction when available.
7. Ask the user before running broad or expensive validation commands if the right command is unclear.
