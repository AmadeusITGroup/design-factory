# Toast Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-toast` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy toasts are based on `ngb-toast` / `NgbToast` from `@ng-bootstrap/ng-bootstrap/toast` or
`@ng-bootstrap/ng-bootstrap`, often combined with legacy Design Factory helpers:

- `DfToastModule`
- `NgbToastModule`
- `NgbToastConfig`
- `dfInsertToastIcon`
- `DfInsertIconDirective`
- `toast-success`, `toast-info`, `toast-warning`, `toast-danger` type classes
- `df-toast-subtle` / `df-toast-light` appearance classes (no class meant the solid appearance)
- a hand-written close button (`fa-xmark` or `btn-close`) projected into the toast content

Legacy inputs were `animation`, `autohide` (default `true`), `delay` (default `5000`), and `header`. Outputs were
`(shown)` and `(hidden)`. Programmatic `show()` / `hide()` returned an `Observable` that completed after the
transition, and `shown` / `hidden` were `EventEmitter`s.

## New API

New toasts use standalone exports from `@design-factory/angular/toast`:

```ts
import { DfToast, DfToastAction, provideDfToastConfig } from '@design-factory/angular/toast';
```

Common template forms:

```html
<df-toast type="success" closable (closed)="onClosed()">Changes saved</df-toast>

<df-toast type="info" autoHide [delay]="4000">Copied</df-toast>

<df-toast type="info">
  Item deleted
  <button dfToastAction (click)="undo()">Undo</button>
</df-toast>
```

Supported toast types are `success`, `info`, `warning`, and `danger`. The default type is `info`.

Supported inputs and outputs are `type`, `visible` (two-way), `animated`, `closable`, `autoHide`, `delay`, `ariaLive`,
`ariaCloseButtonLabel`, `(shown)`, and `(closed)`. `open()` and `close()` return `Promise<void>`. `autoHide` defaults to
`false`, unlike the legacy `autohide`.

A closed `df-toast` stays in the template and renders nothing; reopen it with `open()` or the two-way `[(visible)]`
binding. A legacy `@if (flag) { <ngb-toast (hidden)="flag = false"> }` keeps working with `(closed)`, because `closed`
is emitted after the closing transition. Do not gate a toast on its own visibility signal with an outer `@if`: the
element would be removed as soon as closing starts and the transition would be cut off.

`df-toast` renders its own status icon, uses a single (subtle) appearance, and its host element is
`display: contents`. Classes on the `df-toast` host therefore no longer create a box: margins, padding, `d-flex`,
positioning, and custom layout classes on the host have no effect. Inherited text utilities such as `text-nowrap` still
apply.

`df-toast` derives its announcement from the type (`assertive` with `role="alert"` for `warning` and `danger`, `polite`
with `role="status"` otherwise), while the legacy toast was always `polite` with `role="alert"`. This applies to every
migrated toast and has no TODO of its own; set `ariaLive` only if the old behavior must be kept.

## Deterministic Schematic Changes

The schematic handles these changes when the syntax is local and unambiguous:

- `ngb-toast` -> `df-toast`
- `dfInsertToastIcon` removal and `DfInsertIconDirective` import cleanup
- `animation` -> `animated`
- `autohide` -> `autoHide`, keeping the legacy auto-hide behavior while the default changes from `true` to `false`: no
  `autohide` or `[autohide]="true"` -> `autoHide`; `[autohide]="false"` -> removed; other bindings -> `[autoHide]`
- static `delay="4000"` -> `[delay]="4000"`; `delay` is removed when the toast no longer auto-hides
- static `aria-live="polite"` / `aria-live="assertive"` -> `ariaLive`
- `(hidden)` -> `(closed)`; `(shown)` is unchanged
- `#toast="ngbToast"` -> `#toast`
- static `toast-<type>` class -> `type="<type>"`; unsupported types are normalized (`toast-error` -> `danger`, others ->
  `info`)
- `[class]="'toast-' + expr"`, `class="toast-{{ expr }}"`, and `[class.toast-x]="expr === 'x'"` sets ->
  `[type]="expr"`
- `df-toast-subtle`, `df-toast-light`, and `[class.df-toast-subtle]` removal
- `d-flex` and `df-toast-dismissible` removal from the host; they only laid out the legacy toast content
- a projected `<button class="... df-toast-action">` with static classes -> `<button dfToastAction>`, dropping the
  `btn`, `btn-*`, `df-btn-*` and `df-toast-action` classes (other classes are kept), and `DfToastAction` is added to the
  imports. Anchors, dynamic classes and icon-only buttons keep a `toast.action` TODO
- a hand-written close button (`fa-xmark` / `btn-close` with one `(click)`) -> `closable` (or `[closable]="condition"`
  when the button was the only content of an `@if`), its `aria-label` -> `ariaCloseButtonLabel`, and its click handler
  -> `(closed)` when the toast had no `(hidden)` handler or the same one
- `NgbToast`, `NgbToastModule`, and `DfToastModule` -> `DfToast` in component and NgModule imports
- `NgbToastModule` and `DfToastModule` removal from component and NgModule imports that no longer render a toast
- `NgbToast` type references -> `DfToast`
- programmatic `show()` / `hide()` on `viewChild` / `@ViewChild` toast queries -> `open()` / `close()` when the
  returned value is not used
- TODO comments for cases that need review or AI/manual migration

Do not repeat these changes unless the schematic missed a local occurrence.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final result must remain visible for human verification.

### `toast.review`

The schematic added this TODO because the migration made a choice that only a reader can confirm. The message names the
reason, which is one or more of:

- the legacy toast had no type class, so it had no status color (only the info icon) and the schematic set
  `type="info"` explicitly. Check whether another type fits the message better;
- the removed close button click handler now runs on `(closed)`, which `df-toast` also emits when the toast
  auto-hides. Check that the handler is still correct in that case.

- the toast has an action button and auto-hides (`autoHide` was kept or added to preserve the legacy behavior). The DF
  toast guidelines say not to auto-close a toast that contains an action, and to make it `closable`, because users can no
  longer reach the action once the toast disappears (WCAG 2.2.1). Either remove `autoHide` and add `closable`, or keep
  the toast as is when the action is available elsewhere. Do not change this silently: it changes what users see.

If the choice is right, remove this TODO.

### `toast.dynamic-type`

Legacy type class logic became a `[type]` binding. Confirm the expression only returns `success`, `info`, `warning`, or
`danger`. Normalize other values (for example `error`, `tip`, `primary`, or an empty value) in TypeScript or template
logic. When the expression is typed, `DfToastType` from `@design-factory/angular/toast` can be used. A `[type]` binding is
type-checked by `strictTemplates`, so a plain `string` or a string `enum` (even with the same values) is a compile
error. Two fixes that keep the expression readable:

```ts
// a string enum bound in the template: add a typed getter
get type(): DfToastType {
  return this.toast.style; // ToastStylesEnum with the values 'success' | 'info' | 'warning' | 'danger'
}

// a value that is stored as a string: type it where it is created
readonly message = signal<{ text: string; type: DfToastType } | null>(null);
```

Prefer fixing the declared type over casting in the template. Map values that are not a toast type (for example
`error`) where the value is produced.

### `toast.unsupported-type`

A static legacy type class was not a supported toast type and was replaced (`toast-error` -> `danger`, other values ->
`info`). Verify the replacement matches the intent of the message.

### `toast.dynamic-class`

The toast keeps dynamic classes such as `[ngClass]`, `[class]`, or `[class.toast-x]` bindings that could not be mapped,
or several static type classes.

Inspect the expression. If it selects a legacy `toast-*` type, convert it to a `[type]` expression, for example:

```html
<!-- before -->
<df-toast [ngClass]="{ 'toast-warning': isWarning, 'toast-success': isSuccess }">...</df-toast>
<!-- after -->
<df-toast [type]="isWarning ? 'warning' : isSuccess ? 'success' : 'info'">...</df-toast>
```

Map `toast-error` to `danger`. Remember that classes on the `df-toast` host do not affect its layout (see
`toast.host-classes`). Remove `NgClass` imports only after confirming they are unused. If the expression is unrelated
to toast styling and has no layout role, leave it unchanged and remove the TODO.

### `toast.host-classes`

The listed classes stay on the `df-toast` host, which is `display: contents`, so they no longer affect layout.

Move layout classes (margins, padding, flex, sizing, positioning, or app-specific layout classes) to the surrounding
container, or wrap the toast in an element that carries them:

```html
<div class="mb-3">
  <df-toast type="info">Message</df-toast>
</div>
```

Keep structural directives (`*ngIf`, `@if`, `@for`) on the outermost element. Do not change stylesheets; the related
selectors are covered by `toast.style`. Remove the TODO once the layout classes have a box to apply to.

### `toast.aria-live`

The legacy toast had an `aria-live` attribute that was not copied: it is a binding (`[attr.aria-live]`) or its value is
not `polite` or `assertive`. `df-toast` takes `ariaLive` (`polite` or `assertive`); without it the urgency follows the
type. Bind `[ariaLive]` with a supported value, or remove the attribute when the type-derived urgency is acceptable.

### `toast.delay`

A static `delay` value was not a number. `delay` is a numeric input in milliseconds; bind a number, for example
`[delay]="4000"`.

### `toast.close-handler`

A hand-written close button was replaced by `closable`, but its click handler differs from the existing `(closed)`
handler (formerly `(hidden)`). The TODO quotes the removed click handler.

`(closed)` is emitted both when the user closes the toast and when it auto-hides. Merge the two handlers into the
`(closed)` handler when both must run. Keep the TODO for human review if the handlers have different intent.

### `toast.programmatic-api`

TypeScript uses an `NgbToast` instance member that has no direct `DfToast` equivalent. Typical cases:

- `toast.show().subscribe(...)` / `toast.hide().subscribe(...)`: the legacy methods returned an `Observable`; use
  `void toast.open().then(...)` / `void toast.close().then(...)`, or `await` inside an async function.
- `toast.shown.pipe(...)` / `toast.hidden.pipe(...)`: `shown` and `closed` are now Angular `OutputEmitterRef`s. They
  support `subscribe()` but no RxJS operators; use `outputToObservable(toast.shown)` from `@angular/core/rxjs-interop`
  or move the logic to the `(shown)` / `(closed)` template outputs.
- an auto-hide timer implemented in TypeScript (`shown` + `delay` + `hide()`): prefer the built-in `autoHide` and
  `[delay]` inputs.
- `toast.isHidden()` or other legacy members: use the `visible` model instead.

`open()` / `close()` now return promises; do not make surrounding functions `async` if that changes a public API.

### `toast.action`

A projected element uses the legacy `df-toast-action` class and the schematic did not convert it. A plain text
`<button>` with static classes is converted automatically (see above), so this is an anchor, a button with a dynamic
class, or an icon-only button. `dfToastAction` is only supported on `<button>`, and the directive renders a text button,
so an icon-only action needs a human decision. Otherwise replace the legacy button classes with the `dfToastAction`
directive so the button is rendered with the toast actions, and add `DfToastAction` to the component imports:

```html
<button dfToastAction (click)="undo()">Undo</button>
```

Keep the click handler, ARIA attributes, and test selectors.

### `toast.appearance`

The legacy toast used the solid appearance (no `df-toast-subtle` / `df-toast-light` class, or a dynamic
`[class.df-toast-subtle]`). `df-toast` always uses the subtle appearance.

Human review only: a designer or product owner must confirm the new appearance is acceptable. Do not try to recreate
the solid appearance with custom styles.

When the TODO quotes a condition (for example `toast.light`), the solid or subtle look depended on that value. It no
longer has any effect on `df-toast`, so check where the value is defined and whether the option can be removed.

### `toast.close-button-class`

The hand-written close button was removed, but it had a class that is not legacy button styling or a spacing utility.

Human review only. Search the component stylesheets and the tests for that class. A rule that styled only the removed
button is now dead and can be deleted. Do not change stylesheets from the AI-assisted pass.

### `toast.header`

The legacy toast used the `header` input or an `ng-template ngbToastHeader`. `df-toast` has no header slot.

Human review only. Usually the header text can be merged into the toast message, but the content and length of the
message should be confirmed by a human.

### `toast.style`

The schematic found a CSS or SCSS selector that references legacy toast elements, classes, or Angular attributes.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

| Legacy selector                          | New selector or API                          | Notes                                                                                   |
| ---------------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------- |
| `ngb-toast`                              | `df-toast` / `.df-toast`                     | The `df-toast` host is `display: contents`; box styles belong on the inner `.df-toast`. |
| `.toast`                                 | `.df-toast`                                  | The visual toast is an inner element rendered by `df-toast`.                            |
| `.toast-body`                            | `.df-toast-message`                          | Message content is projected into `.df-toast-message`.                                  |
| `.toast-header`                          | No replacement                               | `df-toast` has no header.                                                               |
| `.toast-success`, `.toast-info`, etc.    | `.df-toast-success`, `.df-toast-info`, etc.  | Type classes are applied to the inner `.df-toast` by the `type` input.                  |
| `.df-toast-subtle`, `.df-toast-light`    | `.df-toast`                                  | The subtle appearance is the only appearance.                                           |
| `[dfInsertToastIcon]`, `.df-insert-icon` | `.df-toast-icon`                             | The icon is rendered by `df-toast`.                                                     |
| `.df-toast-action`                       | `button[dfToastAction]` / `.df-toast-action` | Prefer the `DfToastAction` directive.                                                   |
| `.toast .fa-xmark`, `.toast .btn-close`  | `.df-toast-close-button`                     | The close button is rendered by the `closable` input.                                   |

`.toast-container` is a Bootstrap positioning container and remains valid around `df-toast`.

### `toast.legacy-module-import`

A legacy toast module import (`DfToastModule` or `NgbToastModule`) remains after the deterministic migration, for
example because the module is re-exported or because a template served by the import could not be analyzed.

Check whether the module is still needed for other legacy components before removing it. Broad `NgbModule` imports are
not flagged by this TODO; remove them only when the module no longer needs other ng-bootstrap APIs.

### `toast.indirect-component-imports`

The component needs `DfToast`, but its Angular `imports` metadata is not a simple array literal.

Inspect the referenced value or expression. Add `DfToast` to the actual imports list only when the shape is clear. If
the imports value is computed, shared, or otherwise ambiguous, preserve the TODO for human review.

## Configuration Migration

Legacy `NgbToastConfig` is not supported anymore and is marked with `TODO(df-migration toast.config)` for human review.

`provideDfToastConfig()` only supports `animated` and `ariaCloseButtonLabel`. Legacy `autohide`, `delay` and `ariaLive`
defaults have no DI equivalent and must be applied as inputs on each migrated `df-toast`.

## Tests

Unit tests, e2e tests, and page objects that select `ngb-toast`, `.toast`, `.toast-body`, or a custom close button are
not migrated. Report them as follow-up work.

## Validation

After AI-assisted toast migration:

1. Confirm no unexpected `ngb-toast`, `NgbToast`, `NgbToastModule`, or `DfToastModule` usages remain.
2. Run the narrowest useful typecheck/build command for touched projects when the command is clear.
3. Run visual or e2e checks for layout, close, auto-hide, and dynamic type changes when available.
4. Ask the user before running broad or expensive validation commands if the right command is unclear.
