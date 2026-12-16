# Modal Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-modal` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy modals use `NgbModal`, `NgbModalRef`, `NgbActiveModal`, `NgbModalOptions`, `NgbModalUpdatableOptions`,
`NgbModalConfig`, `NgbModalModule`, and `ModalDismissReasons` from `@ng-bootstrap/ng-bootstrap/modal` or
`@ng-bootstrap/ng-bootstrap`.

Typical legacy template content is an `ng-template` or component containing Bootstrap modal structure:

```html
<ng-template #content let-close="close" let-dismiss="dismiss">
  <div class="modal-header">
    <h2 class="modal-title">Delete item?</h2>
    <button class="btn-close" type="button" aria-label="Close" (click)="dismiss('Cross click')"></button>
  </div>
  <div class="modal-body">This action cannot be undone.</div>
  <div class="modal-footer">
    <button type="button" (click)="dismiss('cancel')">Cancel</button>
    <button type="button" ngbAutofocus (click)="close(item)">Delete</button>
  </div>
</ng-template>
```

The content is commonly opened through `NgbModal.open()`. Component content often injects `NgbActiveModal`, while
callers mutate `NgbModalRef.componentInstance` to provide data or subscribe to events.

Legacy references expose several completion and lifecycle mechanisms:

- `result` resolves for `close(result)` and rejects for `dismiss(reason)`;
- `closed` and `dismissed` are separate Observables;
- `shown` and `hidden` represent visual transition lifecycle;
- `componentInstance` exposes service-created component content;
- `update()` changes selected options while the modal is open.

Legacy options include `animation`, `ariaLabelledBy`, `ariaDescribedBy`, `autoFocus`, `backdrop`, `beforeDismiss`,
`centered`, `container`, `fullscreen`, `injector`, `keyboard`, `restoreFocus`, `role`, `scrollable`, `size`,
`windowClass`, `modalDialogClass`, and `backdropClass`. Applications may also centralize many of these defaults through
`NgbModalConfig` or wrapper services.

## New API

New modals use standalone exports from `@design-factory/angular/modal`:

```ts
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions,
  DfModalService,
  injectDfModalApi,
  injectDfModalRef,
  provideDfModalConfig,
  type DfModalOpenOptions,
  type DfModalRef
} from '@design-factory/angular/modal';
```

Only import the symbols used by the migrated source or template.

### Content structure

A modal has a required header, a scrolling body, and optional actions. The standard header owns the level-two heading,
accessible name, visual type icon, and close button.

```html
<df-modal-header>Delete item?</df-modal-header>
<df-modal-body>This action cannot be undone.</df-modal-body>
<df-modal-actions>
  <df-modal-secondary-actions>
    <button type="button" dfModalDismiss>Cancel</button>
  </df-modal-secondary-actions>
  <button type="button" autofocus [dfModalClose]="item">Delete</button>
</df-modal-actions>
```

Use `DfModalHeader` content only for the heading. Do not project help buttons, toolbars, or other interactive controls
into it because that content is rendered inside the heading. Move secondary controls into the body or actions and keep
the `[human]` TODO when the correct product layout requires review.

Use `dfModalClose` to successfully complete the modal, optionally with a result. Use `dfModalDismiss` for an ordinary
cancel action. `DfModalSecondaryActions` groups actions at the logical start; direct `DfModalActions` children form the
primary action group.

### Opening content

Prefer `DfModalService` with a component when the content is reusable or has its own dependencies and tests. A
`TemplateRef` remains appropriate when the current component owns the content.

```ts
private readonly modal = inject(DfModalService);

protected open(content: TemplateRef<unknown>): DfModalRef<SaveResult> {
  return this.modal.open<SaveResult>(content, { width: 'lg' });
}
```

Template content keeps access to its owning component and receives named `close` and `dismiss` functions. Component
content receives values and events through Angular runtime bindings.

`DfModalOpenOptions` supports direct values or signals for `animated`, `centered`, `disableUserDismissal`,
`hideCloseButton`, `role`, `type`, and `width`. Signal changes continue to update the open modal. `bindings` and
`injector` apply only to component content.

Supported widths are `sm`, `md`, `lg`, and `xl`. Supported visual types are `default`, `info`, `warning`, and `error`.

### Outcome

Every service opening returns a typed `DfModalRef<TResult>`. Its `outcome` is one non-rejecting promise that resolves
when the modal is logically closed or dismissed; it does not wait for the visual exit transition to finish.

```ts
const ref = this.modal.open<SaveResult>(content);
const outcome = await ref.outcome;

if (outcome.status === 'closed') {
  this.save(outcome.result);
} else {
  this.trackDismissal(outcome.reason);
}
```

Do not recreate rejection-based control flow. Dismissal is an expected outcome, not an error. Preserve genuine errors
raised by work inside a previous success callback separately from modal dismissal.

This also applies to application-owned modal service wrappers: update their production callers instead of adapting
dismissed outcomes back into rejected promises. Search wrapper callers for legacy `.result` access explicitly;
indirect usages may not have a generated TODO.

### Component bindings

Replace access through `componentInstance` with Angular `inputBinding()`, `outputBinding()`, or `twoWayBinding()` entries
passed to `open({ bindings })`.

```ts
const ref = this.modal.open<SaveResult>(SaveModalComponent, {
  bindings: [
    inputBinding('item', () => this.item),
    outputBinding('saved', (result: SaveResult) => this.handleSaved(result))
  ]
});
```

Use the exact public input and output names of the content component. A plain public property is not an Angular input;
convert it to a public input when it belongs to the component contract. Preserve reactive behavior: use the existing
signal or a getter when the old value was expected to change while the modal remained open.

Translate `Object.assign(ref.componentInstance, values)` by inspecting every possible key and creating the matching
input bindings. Inspect callers when a wrapper accepts an arbitrary data object.

Method calls and nested mutation do not have a mechanical binding equivalent. Replace them with explicit inputs,
outputs, or application work performed before opening the modal. Use an output for interaction while the modal stays
open; return the final result through `close(result)` rather than a content output.

### Control from component content

Use `injectDfModalApi()` when content only needs `isOpen()`, `close()`, or `dismiss()`:

```ts
export class SaveModalComponent {
  private readonly modal = injectDfModalApi();

  protected save(result: SaveResult): void {
    this.modal.close(result);
  }
}
```

Use `injectDfModalRef<TResult>()` only when component content created by `DfModalService` needs its typed opening
reference. Do not introduce a constructor-injectable public token and do not expose the rendered component instance.

### Dismissal reasons and policy

Closing completes the task and may return business data. Dismissing cancels the task and records why it ended.

| Intent                                      | New representation |
| ------------------------------------------- | ------------------ |
| Backdrop activation                         | `backdrop`         |
| Escape key                                  | `escape`           |
| Standard header close button                | `close-button`     |
| Explicit cancel action                      | `cancel`           |
| Application code dismissing without a cause | `programmatic`     |

`disableUserDismissal: true` blocks every user-originated dismissal and hides the standard close button. A synchronous
predicate can block selected reasons. Programmatic `dismiss()` and successful `close()` bypass this policy.

The new API intentionally does not support headerless modals, custom render containers, custom window/dialog/backdrop
class hooks, fullscreen modals, asynchronous `beforeDismiss`, or a public component instance. It always renders a
backdrop, and `DfModalBody` scrolls when needed. Do not recreate these removed APIs during migration.

## Deterministic Schematic Changes

The schematic performs these changes when the syntax is local and unambiguous.

Template changes:

- a canonical `.modal-header` containing exactly one heading and one ordinary close button becomes
  `<df-modal-header>`; the old heading wrapper and close button are removed because the new header owns both;
- `.modal-body` becomes `<df-modal-body>` and `.modal-footer` becomes `<df-modal-actions>` when the same modal has a
  supported or already-new header;
- a direct footer child with `me-auto` or `mr-auto` is wrapped in `<df-modal-secondary-actions>`;
- pure `close(value)` and supported dismiss button handlers become `dfModalClose` and `dfModalDismiss`;
- `ngbAutofocus` becomes native `autofocus`.

TypeScript and import changes:

- `NgbModal` becomes `DfModalService`;
- `NgbModalRef` becomes `DfModalRef<unknown>` when no result type is known;
- `NgbModalOptions` and `NgbModalUpdatableOptions` become `DfModalOpenOptions`, including indexed `['size']` access
  becoming `['width']`;
- simple `NgbModal` and `NgbActiveModal` constructor parameter properties become field initializers using `inject()`
  and `injectDfModalApi()` respectively;
- existing `inject(NgbActiveModal)` calls become `injectDfModalApi()`;
- `ModalDismissReasons.ESC` and `.BACKDROP_CLICK` become `escape` and `backdrop`;
- `result.finally(...)` becomes `outcome.finally(...)`; other completion handling keeps a TODO for an explicit outcome
  branch;
- standalone component or declaring NgModule imports are updated through the shared component-migration import logic.

Option changes:

| Legacy option                            | Deterministic result                                        |
| ---------------------------------------- | ----------------------------------------------------------- |
| `animation`                              | `animated`                                                  |
| `size`                                   | `width`; dynamic or unsupported values retain `modal.width` |
| `centered`, `role`                       | Preserved                                                   |
| `injector`                               | Preserved; verify the opened content is a component         |
| `backdrop: 'static'`                     | Blocks `backdrop` through `disableUserDismissal`            |
| `keyboard: false`                        | Blocks `escape` through `disableUserDismissal`              |
| Both blocking options                    | `disableUserDismissal: true`                                |
| `backdrop: true`, `keyboard: true`       | Removed because they match the new default                  |
| `scrollable: true`, `fullscreen: false`  | Removed because they are redundant in the new model         |
| Unsupported or behavior-sensitive values | Preserved with a focused TODO                               |

Do not repeat these transformations unless the schematic missed a local occurrence.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. `[human]` does not forbid AI-assisted edits around the
comment when the intent is clear; it means the final concern must remain visible for human verification.

### `modal.review`

The modal structure was migrated automatically. Verify its heading, close behavior, action order, focus, scrolling,
and visual appearance. Remove this TODO only after the migrated structure has been checked.

### `modal.style`

The stylesheet references legacy Bootstrap or ng-bootstrap modal selectors. Modal windows created by the service are
appended to `document.body`, and generated dialog internals may be outside the component-scoped selector that styled
the legacy modal.

Human review only. AI must not investigate or change this TODO or any stylesheet. Prefer supported modal inputs and
content layout; generated internal classes are not general-purpose custom styling hooks.

| Legacy selector or attribute          | New structure or API               | Guidance                                                                                       |
| ------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `.modal`, `ngb-modal-window`          | Native `dialog.df-modal`           | Service-created content is appended to `body`; do not blindly retarget component-scoped rules. |
| `.modal-dialog`                       | No public wrapper equivalent       | Use `width`, `centered`, and content layout.                                                   |
| `.modal-content`                      | Internal `.df-modal-surface`       | Do not depend on the internal surface as a custom class hook.                                  |
| `.modal-header`                       | `df-modal-header`                  | Prefer the component host or supported content composition.                                    |
| `.modal-title`                        | Internal `.df-modal-title`         | Typography is owned by `DfModalHeader`; avoid overriding it.                                   |
| `.modal-body`                         | `df-modal-body`                    | The body owns scrolling and content spacing.                                                   |
| `.modal-footer`                       | `df-modal-actions`                 | Use `df-modal-secondary-actions` for start-aligned actions.                                    |
| `.modal-sm`, `.modal-lg`, `.modal-xl` | `width` presets                    | Prefer the `width` option rather than a selector.                                              |
| `.modal-dialog-centered`              | `centered`                         | Prefer the modal option.                                                                       |
| `.modal-dialog-scrollable`            | Default `DfModalBody` behavior     | Remove rules that recreate dialog-level scrolling.                                             |
| `.modal-fullscreen*`                  | No replacement                     | Redesign as a page or use a supported width.                                                   |
| `.modal-backdrop`                     | Native dialog backdrop             | Backdrop appearance is standardized and has no application class hook.                         |
| `.modal-open`                         | Native top-layer behavior          | Remove body-state styling or redesign the application behavior that depended on it.            |
| `.modal-static`                       | No replacement                     | Remove styling for ng-bootstrap's transient static-backdrop feedback state.                    |
| `[ngbAutofocus]`                      | Native `[autofocus]` / `autofocus` | Verify the intended first focus target.                                                        |

### `modal.custom-header`

The old header has custom elements, wrappers, classes, actions, or close behavior and was not migrated structurally.

Identify the actual title and rebuild it with `DfModalHeader`. The projected content of `DfModalHeader` is the heading,
so do not move help components or buttons inside it. Move secondary controls to `DfModalBody` or `DfModalActions`, or
redesign the interaction when preserving the old header position is important.

Replace custom close-button behavior deliberately. The standard header button dismisses with `close-button`; side
effects previously combined with the click handler may need an explicit action or an application output. Do not add a
custom-header slot or custom modal class hook. Keep the `[human]` TODO for final review.

### `modal.header-required`

The legacy modal has no detectable header. Add `DfModalHeader` with a meaningful, action-oriented title so the native
dialog has an accessible name. Headerless modals are not a supported target. Keep the `[human]` TODO for final review.

### `modal.close-label`

The removed legacy close button had an explicit accessible label or title. If the default localized `Close` label is
not sufficient, configure `ariaCloseButtonLabel` with `provideDfModalConfig()`, or bind it directly on a declarative
`DfModal`. `DfModalService.open()` does not currently provide a per-opening close-label option. Keep the concern for
human review if a service-created modal requires a unique label. Do not recreate the old close button solely to
preserve its label.

### `modal.action-handler`

The click handler combines close or dismiss with other application work. Preserve ordering, error behavior, and the
distinction between successful completion and dismissal. Keep the handler and migrate its modal call to the template
context or `injectDfModalApi()`; use an action directive only if the handler can be simplified to a pure modal action.

### `modal.dismiss-reason`

Map UI cancellation to `cancel`, backdrop/Escape/header dismissal to their standardized reasons, and application code
to `programmatic`. If the value represents business data rather than why the user dismissed the UI, return it through
`close(result)` and handle a closed outcome.

When changing a shared dismissal helper, inspect all callers because different callers may require different reasons.
`dismissAll()` always uses `programmatic` and takes no argument; update consumers that compared its old custom value.

### `modal.component-instance`

Replace every input assignment and output subscription with the corresponding `inputBinding()` and `outputBinding()`
entry in `open({ bindings })`. Confirm that each binding name is a public Angular input or output on the content
component.

For `Object.assign`, data maps, or wrapper APIs, inspect the complete value shape and every caller. Convert method calls
and nested mutation into explicit component inputs/outputs or application work outside the modal. Preserve signal-backed
live updates rather than taking a one-time snapshot. Do not expose `componentInstance` in the new API.

### `modal.outcome`

Replace legacy `result` resolve/reject handling and separate `closed`/`dismissed` subscriptions with `ref.outcome` and a
branch on `outcome.status`. Preserve any genuine error handling inside the old resolved callback separately.

When the TODO is inside an application modal wrapper, search its production callers for `.result`, rejected-promise
handling, or assumptions about the wrapper's return type. Update those callers rather than preserving rejection-based
dismissal or adding separate outcome promises.

### `modal.lifecycle`

Legacy `NgbModalRef.shown` emits only when the enter transition finishes. Replace a simple
`ref.shown.subscribe(() => this.onShown())` with a check of the new promise's result.

```ts
if (await ref.shown) {
  this.onShown();
}
```

The promise resolves to `false` if the modal closes or is destroyed before it finishes opening. Keep any unrelated
work that should run immediately outside the awaited callback. For a declarative modal, use
`<df-modal (shown)="onShown()">` to handle each completed opening.

For legacy `hidden` subscriptions, use the non-rejecting `ref.hidden` promise to wait for the exit transition, native
dialog closure and cleanup. Review subscriptions and operators manually. The outcome resolves before the visual exit
transition finishes. Await both when a result-dependent action needs to move focus outside the modal.

### `modal.update`

Replace imperative `ref.update()` calls with signals passed in the relevant `DfModalOpenOptions` fields. The modal
follows those signals while it remains open. Preserve live-update behavior; do not freeze a reactive value merely to
remove the TODO.

### `modal.options`

An indirect options expression could not be inspected at the call site. Locate its declaration and compare every
property with the deterministic option table above. Search all callers when the expression belongs to a wrapper or
shared options factory because different consumers may supply different legacy values.

Keep supported options, remove redundant defaults, and resolve every unsupported field explicitly. Do not cast the
object to `DfModalOpenOptions` merely to suppress type errors.

### `modal.width`

Verify dynamic or custom legacy sizes resolve to `sm`, `md`, `lg`, or `xl`. Inspect wrapper callers and normalize
legacy application values such as `l`, Bootstrap class fragments, or arbitrary strings. Do not recreate arbitrary
modal class names as a width hook.

### `modal.dismissal-policy`

Express dynamic Escape or backdrop blocking through `disableUserDismissal`, ideally with a signal-backed synchronous
predicate. Confirm whether the old expression meant “enabled” or “blocked”; the new predicate returns `true` for a
reason that must be blocked.

### `modal.dynamic-structure`

A legacy header, body, or footer is selected through a dynamic class binding, often because one component serves both
inline and modal layouts. Split or express the conditional composition explicitly so every modal branch uses
`DfModalHeader`, `DfModalBody`, and `DfModalActions`. Do not leave a partially migrated modal group.

### `modal.before-dismiss`

There is no asynchronous `beforeDismiss`. Rebuild asynchronous confirmation as explicit modal content or a separate
confirmation flow. Use `disableUserDismissal` only for synchronous dismissal policy. Keep the `[human]` TODO.

### `modal.backdrop`

The new modal always renders a backdrop. Redesign `backdrop: false` or dynamic backdrop behavior rather than adding an
API or styling escape hatch. Keep the `[human]` TODO.

### `modal.scrolling`

`DfModalBody` scrolls when needed while the header and actions remain visible. Verify layouts that explicitly used
`scrollable: false`, remove nested scrolling regions, and keep the `[human]` TODO for final visual review.

### `modal.container`

Custom render containers are unsupported. Native modal dialogs use the top layer, and DF overlays opened from modal
content use the nearest open dialog. Move any remaining layout or ownership requirement to the application shell. Keep
the `[human]` TODO.

### `modal.custom-class`

Custom `windowClass`, `modalDialogClass`, and `backdropClass` hooks are unsupported. Find the referenced stylesheet and
identify the intent before removing the option. Use `width`, `type`, `centered`, and content layout where they express
the same intent; otherwise redesign the use case. Do not add a generic class hook. Keep the `[human]` TODO.

### `modal.fullscreen`

Fullscreen modal flows should become pages or use a supported modal width. On small viewports the new modal already
adapts to a bottom sheet and uses the available width. Keep the `[human]` TODO.

### `modal.accessibility`

`DfModalHeader` supplies the modal's accessible name through its heading. Verify the migrated heading is meaningful.
There is no direct `ariaLabelledBy` or `ariaDescribedBy` open option; put descriptive content in `DfModalBody` and use
semantic relationships within the content where necessary. Keep the `[human]` TODO.

### `modal.focus`

Verify native `autofocus` and the new modal's native dialog focus management, including focus restoration to the
opening element. Remove obsolete `autoFocus` and `restoreFocus` options only after behavior is confirmed. Keep the
`[human]` TODO for final review.

### `modal.active-instances`

The service does not expose the active modal collection. Use the `hasOpenModals` signal for the common boolean case. If
the application inspected individual instances, keep application-owned `DfModalRef` values only for the specific flow
that needs them; do not recreate a global public instance registry.

### `modal.constructor-injection`

The constructor could not be rewritten mechanically, commonly because it uses decorators, inheritance, a non-property
parameter, or constructor-body forwarding. Replace `NgbModal` with `inject(DfModalService)` and modal-content
`NgbActiveModal` with `injectDfModalApi()` after reviewing all parameter references. Remove forwarding constructors
only when the class hierarchy no longer needs them.

### `modal.active-modal`

Some `NgbActiveModal` usage remains, commonly a test provider, optional injection, inherited constructor, or direct
token access. Component content should use `injectDfModalApi()` or, when it needs the typed service-created reference,
`injectDfModalRef<TResult>()`.

Rewrite tests around the content behavior or open the component through `DfModalService`; do not provide or expose DF's
private modal token solely to preserve a legacy test setup.

### `modal.config`

`NgbModalConfig` has no one-to-one replacement. Follow the configuration migration section below and keep the
`[human]` TODO until the global defaults and affected openings have been audited.

### `modal.indirect-component-imports`

The component metadata uses a non-literal imports value. Add every required `DfModal*` standalone dependency to the
actual shared imports value after checking its ownership. Preserve the TODO when the value is computed or changing it
could affect unrelated components.

### `modal.legacy-import`

A legacy modal module import remains because an unsupported template, indirect scope, or unresolved legacy API still
needs review. Remove `NgbModalModule` only after confirming that no remaining source in that scope depends on
`NgbModal`, `NgbActiveModal`, or legacy modal behavior.

## Configuration Migration

`provideDfModalConfig()` supports global `animated` and `ariaCloseButtonLabel` defaults:

```ts
providers: [provideDfModalConfig({ animated: false, ariaCloseButtonLabel: 'Close dialog' })];
```

This is only a partial replacement for `NgbModalConfig`.

| Legacy configuration                                       | Migration                                                                    |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `animation`                                                | Global `animated` through `provideDfModalConfig()`, or local `open()` option |
| `centered`, `injector`, `role`                             | Local `open()` option                                                        |
| `size`                                                     | Local `width` after normalizing to `sm`, `md`, `lg`, or `xl`                 |
| `backdrop: 'static'`, `keyboard: false`                    | Local `disableUserDismissal`                                                 |
| `ariaLabelledBy`, `ariaDescribedBy`                        | Use `DfModalHeader` and semantic modal content                               |
| `scrollable`                                               | `DfModalBody` scrolls by default                                             |
| `beforeDismiss`, `container`, custom classes, `fullscreen` | No direct replacement; follow the focused TODO guidance                      |

`NgbModalConfig` did not configure the close button's label, but legacy templates may contain application-owned close
labels. `provideDfModalConfig({ ariaCloseButtonLabel })` sets the label for DF modals in its injector scope, and a
declarative `DfModal` can bind the corresponding input. `DfModalService.open()` has no per-opening close-label option.

Do not move every legacy default into global DF configuration. Prefer local options when the value belongs to a
particular flow, and use signals when it must update while the modal is open. Audit wrapper services and openings that
previously inherited `NgbModalConfig` before removing the `[human]` TODO.

## Validation

After AI-assisted modal migration:

1. Review every `TODO(df-migration modal.*)` and preserve all `[human]` TODOs for final human verification.
2. Confirm no unexpected `NgbModal`, `NgbActiveModal`, `NgbModalRef`, `NgbModalOptions`,
   `NgbModalUpdatableOptions`, `NgbModalConfig`, `NgbModalModule`, or `ModalDismissReasons` usages remain in production
   code.
3. Search affected modal references and wrappers for remaining `.result`, `.componentInstance`, `closed`/`dismissed`
   subscriptions, `update()`, `activeInstances`, and custom `dismissAll()` arguments.
4. Confirm every migrated modal has a meaningful `DfModalHeader` and uses `DfModalBody`, `DfModalActions`, and
   `DfModalSecondaryActions` appropriately.
5. Confirm every runtime binding name is a real public Angular input or output, and verify that values intended to
   update while open remain reactive.
6. Confirm all dismissal paths use `backdrop`, `escape`, `close-button`, `cancel`, or `programmatic`, and that business
   results use `close(result)`.
7. Check custom header, width, scrolling, dismissal policy, accessibility, and focus behavior with the narrowest useful
   visual or e2e coverage available.
8. Run the narrowest useful typecheck or build for the affected project. Treat invalid retained legacy options and
   imports as unresolved migration work rather than casting them away.
9. Ask the user before running broad or expensive validation commands if the correct project command is unclear.
