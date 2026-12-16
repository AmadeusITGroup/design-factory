# Modal

## API

### Declarative modal

```html
<button dfButton (click)="openModal()">Open modal</button>

<df-modal
  #modal
  [role]="role"
  [type]="'warning'"
  [animated]="true"
  [centered]="false"
  [width]="'md'"
  ariaCloseButtonLabel="Close modal"
  [hideCloseButton]="false"
  (closed)="onClosed($event)"
  (dismissed)="onDismissed($event)"
  (shown)="onShown()"
  (hidden)="onHidden()"
>
  <ng-template>
    <df-modal-header>Save changes?</df-modal-header>

    <df-modal-body>
      <p>Your changes will be available immediately.</p>
    </df-modal-body>

    <df-modal-actions>
      <df-modal-secondary-actions>
        <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      </df-modal-secondary-actions>
      <button dfButton [dfModalClose]="{ saved: true }" autofocus>Save changes</button>
    </df-modal-actions>
  </ng-template>
</df-modal>
```

The direct `<ng-template>` child is required. Its modal composition is created when `open()` is called and destroyed
after the modal finishes closing.

```ts
import { Component, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions,
  type DfModalDismissReason
} from '@design-factory/angular/modal';

interface SaveResult {
  saved: boolean;
}

@Component({
  imports: [
    DfButton,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalDismiss,
    DfModalHeader,
    DfModalSecondaryActions
  ],
  templateUrl: './example.html'
})
export class ExampleComponent {
  private readonly modal = viewChild.required<DfModal>('modal');

  protected readonly role: 'dialog' | 'alertdialog' | undefined = undefined;

  protected openModal(): void {
    const ref = this.modal().open<SaveResult>();

    void ref.outcome.then((outcome) => {
      if (outcome.status === 'closed') {
        this.save(outcome.result);
      }
    });
  }

  protected onClosed(result: SaveResult): void {}

  protected onDismissed(reason: DfModalDismissReason): void {}

  protected onHidden(): void {}

  private save(_result: SaveResult): void {}
}
```

```ts
// inputs
role: 'dialog' | 'alertdialog' | undefined; // derived from `type` when omitted
type: 'default' | 'info' | 'warning' | 'error' | undefined; // effective default: 'default'
animated: boolean; // default: true
centered: boolean; // default: false
width: 'sm' | 'md' | 'lg' | 'xl' | undefined; // effective default: 'md'; responsive maximum width preset
ariaCloseButtonLabel: string | undefined; // effective default: localized 'Close'
hideCloseButton: boolean; // default: false
disableUserDismissal: DfModalDisableUserDismissal; // default: false

// outputs
closed: any;
dismissed: DfModalDismissReason;
shown: void;
hidden: void;

// programmatic API
const ref = this.modal().open<TResult>(); // DfModalRef<TResult>
this.modal().isOpen(); // boolean
this.modal().close(result?); // successful completion
this.modal().dismiss(reason?); // dismissal; default reason is 'programmatic'
```

Modal action directives inject the containing modal API, so simple action buttons do not need a template reference or
an injected `DfModalRef`. Add `dfButton` when the action should use the standard DF button visuals:

```html
<button dfButton dfModalClose>Close with an undefined result</button>
<button dfButton [dfModalClose]="result">Close with a successful result</button>
<button dfButton dfModalDismiss>Dismiss with the 'cancel' reason</button>
```

Both directives default their native host to `type="button"`. `DfModalClose` bypasses dismissal policy.
`DfModalDismiss` uses the user-initiated `cancel` reason and applies `disableUserDismissal`.

`disableUserDismissal` is a signal input whose value can disable every user dismissal or selectively disable reasons.
The predicate is synchronous and returns `true` when the reason must be blocked:

```html
<!-- Block every user-originated dismissal while retaining programmatic control. -->
<df-modal disableUserDismissal>
  <ng-template>...</ng-template>
</df-modal>
```

```ts
import type { DfModalDisableUserDismissal } from '@design-factory/angular/modal';

protected readonly disableUserDismissal: DfModalDisableUserDismissal =
  (reason) => reason === 'escape';
```

```html
<df-modal [disableUserDismissal]="disableUserDismissal">
  <ng-template>...</ng-template>
</df-modal>
```

### Injectable modal API

Call `injectDfModalApi()` from custom components or directives rendered inside a modal when they need to inspect or
control the containing modal. The API is available to declarative content and to template or component content
created by `DfModalService`:

```ts
import { Directive } from '@angular/core';
import { injectDfModalApi } from '@design-factory/angular/modal';

@Directive({ selector: '[appSaveModal]', host: { '(click)': 'save()' } })
export class SaveModal {
  private readonly modal = injectDfModalApi();

  protected async save(): Promise<void> {
    const result = await this.persist();
    this.modal.close(result);
  }

  private persist(): Promise<{ saved: boolean }> {
    return Promise.resolve({ saved: true });
  }
}
```

`injectDfModalApi()` returns an API that belongs to the modal instance and remains stable across openings. It exposes
`isOpen()`, `close()` and `dismiss()`, but no outcome. The owner opens a declarative modal through `DfModal`; service
callers receive a `DfModalRef<TResult>` from `DfModalService.open()`. Inject `DfModalRef<TResult>` into service-created
component content when it needs the `shown`, `outcome` or `hidden` promise for its specific opening.

### Service with an `ng-template`

The template contains the complete modal composition. Action directives work in service-created template content in
the same way as declarative content, so simple actions do not need the template context.

```html
<button dfButton (click)="openTemplateModal(templateModal)">Open template modal</button>

<ng-template #templateModal>
  <df-modal-header>Save changes?</df-modal-header>

  <df-modal-body>
    <p>Your changes will be available immediately.</p>
  </df-modal-body>

  <df-modal-actions>
    <button dfButton dfModalDismiss appearance="outline">Cancel</button>
    <button dfButton [dfModalClose]="{ saved: true }" autofocus>Save changes</button>
  </df-modal-actions>
</ng-template>
```

Use the implicit `DfModalRef` and named handlers for custom imperative logic.

```html
<ng-template #templateModal let-close="close" let-dismiss="dismiss">
  <button dfButton (click)="dismiss('cancel')">Cancel</button>
  <button dfButton (click)="close({ saved: true })">Save changes</button>
</ng-template>
```

```ts
import { inject, TemplateRef } from '@angular/core';
import { DfModalService, type DfModalOutcome } from '@design-factory/angular/modal';

interface SaveResult {
  saved: boolean;
}

private readonly modalService = inject(DfModalService);

protected async openTemplateModal(content: TemplateRef<unknown>): Promise<void> {
  const ref = this.modalService.open<SaveResult>(content, {
    role: 'dialog',
    type: 'warning',
    animated: true,
    centered: false,
    width: 'lg',
    hideCloseButton: false,
    disableUserDismissal: (reason) => reason === 'backdrop'
  });

  const outcome: DfModalOutcome<SaveResult> = await ref.outcome;
  if (outcome.status === 'closed') {
    this.save(outcome.result);
  }
}
```

### Service with a dynamic component

Action directives also work in service-created component content. Call `injectDfModalApi()` when the component needs
custom imperative control from TypeScript. Use `injectDfModalRef()` when it additionally needs the typed outcome or
visual completion for its specific opening. Pass Angular `bindings` to bind component inputs and outputs instead of
mutating a component instance after opening it. Signal-backed bindings remain reactive while the component exists.

```ts
import { Component, inject, input, inputBinding } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalService
} from '@design-factory/angular/modal';

interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'app-save-modal-content',
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader],
  template: `
    <df-modal-header>{{ heading() }}</df-modal-header>

    <df-modal-body>
      <p>Your changes will be available immediately.</p>
    </df-modal-body>

    <df-modal-actions>
      <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      <button dfButton [dfModalClose]="{ saved: true }" autofocus>
        Save changes
      </button>
    </df-modal-actions>
  `
})
export class SaveModalContent {
  protected readonly heading = input.required<string>();
}

@Component({ ... })
export class ExampleComponent {
  private readonly modalService = inject(DfModalService);

  protected openComponentModal(): void {
    const ref = this.modalService.open<SaveResult>(SaveModalContent, {
      bindings: [inputBinding('heading', () => 'Save changes?')],
      role: 'dialog',
      type: 'warning',
      animated: true,
      centered: false,
      width: 'lg',
      hideCloseButton: false,
      disableUserDismissal: (reason) => reason === 'backdrop'
    });

    void ref.outcome.then((outcome) => {
      if (outcome.status === 'closed') {
        this.save(outcome.result);
      }
    });
  }
}
```

For component content, the options additionally accept an `injector` used as the content component's parent injector.
The option does not change the injector used to create the modal shell itself.

### Service-wide modal management

`DfModalService` can inspect and dismiss every logically open Design Factory modal, including declarative and
service-created openings. `hasOpenModals` is an Angular signal and can be read directly before calling `dismissAll()`.

`dismissAll()` dismisses every modal with the `programmatic` reason and bypasses `disableUserDismissal`.

### Types and configuration

```ts
type DfModalType = 'default' | 'info' | 'warning' | 'error';

type DfModalWidth = 'sm' | 'md' | 'lg' | 'xl';

type DfModalDismissReason = 'backdrop' | 'escape' | 'close-button' | 'cancel' | 'programmatic';

type DfModalDisableUserDismissal = boolean | ((reason: 'backdrop' | 'escape' | 'close-button' | 'cancel') => boolean);

type DfModalOutcome<TResult> =
  { status: 'closed'; result: TResult } | { status: 'dismissed'; reason: DfModalDismissReason };

interface DfModalApi {
  isOpen(): boolean;
  close(result?: unknown): void;
  dismiss(reason?: DfModalDismissReason): void;
}

function injectDfModalApi(): DfModalApi;

interface DfModalRef<TResult = void> {
  readonly shown: Promise<boolean>;
  readonly outcome: Promise<DfModalOutcome<TResult>>;
  readonly hidden: Promise<void>;
  close(result: TResult): void;
  dismiss(reason?: DfModalDismissReason): void;
}

interface DfModalOpenOptions {
  animated?: boolean | Signal<boolean>;
  bindings?: Binding[]; // component content only
  centered?: boolean | Signal<boolean>;
  disableUserDismissal?: DfModalDisableUserDismissal | Signal<DfModalDisableUserDismissal>;
  injector?: Injector; // component content only
  role?: 'dialog' | 'alertdialog' | Signal<'dialog' | 'alertdialog'>;
  hideCloseButton?: boolean | Signal<boolean>;
  type?: DfModalType | Signal<DfModalType>;
  width?: DfModalWidth | Signal<DfModalWidth>;
}
```

Direct option values initialize the modal. Signal option values stay bound and update it reactively while it remains
open.

```ts
// configurable via DI (animation and i18n label only)
provideDfModalConfig({
  animated: true,
  ariaCloseButtonLabel: 'Close dialog'
});

// access the writable configuration signal when needed
const modalConfig = injectDfModalConfig();
```

## Notes

- `<df-modal-header>` renders an `h2`, connects it to the dialog with `aria-labelledby`, adds the icon for the current
  modal type and owns the standard close button.
- `<df-modal-body>` is the scrollable content region. `<df-modal-actions>` contains end-aligned primary actions;
  `<df-modal-secondary-actions>` adds a start-aligned secondary action group.
- Use `dfModalClose` and `dfModalDismiss` on native buttons for simple actions inside declarative or service-created
  content. They inject the containing modal API automatically; add `dfButton` for the standard DF button visuals.
- Call `injectDfModalApi()` for custom imperative logic inside any modal content. It controls the containing modal but
  does not represent one opening or expose its outcome.
- A bare `dfModalClose` closes with `undefined`; bind a value to return a result. `dfModalDismiss` uses `cancel`.
- `hideCloseButton` hides only the standard button rendered by `<df-modal-header>`. The button is also hidden when a
  boolean `disableUserDismissal` blocks all user dismissal, or when its predicate blocks `close-button`.
- `disableUserDismissal` accepts a boolean or a synchronous predicate. A predicate returns `true` to block the given
  backdrop, Escape, standard close-button or custom `cancel` reason. Use `<df-modal disableUserDismissal>` to block all
  user dismissal.
- Calling `dismiss()` without a reason uses `programmatic`. Programmatic dismissal always bypasses
  `disableUserDismissal`, as do `dismissAll()` and successful `close(result)`.
- `DfModalService.hasOpenModals` is an Angular signal that includes declarative and service-created openings. It
  follows logical outcome state, so a modal that is only finishing its closing animation no longer counts as open.
- `DfModalService.dismissAll()` programmatically dismisses every logically open modal in reverse opening order.
- `closed` and `dismissed` are mutually exclusive terminal events. Calling `open()` while the same modal is already
  open returns its active reference.
- The component's `shown` output fires after the enter transition. `ref.shown` resolves to `true` at that point,
  or `false` if the modal closes or is destroyed before the transition finishes.
- The component's `hidden` output fires after the exit transition, native dialog closure and content cleanup.
  `ref.hidden` resolves after this cleanup, including DOM removal for service-created modals.
- Await `ref.outcome` for the result and `ref.hidden` before moving focus outside the modal.
- Destroying an open declarative modal settles its opening as a programmatic dismissal before removing the native
  dialog, so its outcome cannot remain pending after its owner is destroyed.
- The declarative `closed` output is intentionally `any`, so applications can give their event handler a business
  result type. Use the generic `DfModalRef<TResult>` when an end-to-end typed outcome is required.
- The `TResult` passed to `DfModalService.open<TResult>()` types the returned reference and outcome. Angular cannot
  infer that later call-site type for an `ng-template`'s `let-modal` variable, so the template variable itself is not
  strongly typed from `TResult`.
- Native `autofocus` marks the preferred initial focus target. Otherwise initial focus moves to the first focusable
  descendant, then the dialog itself.
- Dropdowns and tooltips opened inside a modal use the nearest open dialog as their overlay container, keeping their
  floating content in the native top layer.
- Every modal must use `<df-modal-header>` to provide its accessible name. There is no separate `ariaLabel`,
  `ariaLabelledBy` or `ariaDescribedBy` input for a headerless composition.
- Declarative and service-created content is created for one opening and destroyed after that opening finishes.
- Service options override the corresponding per-opening defaults and accept direct or reactive signal values.
  `provideDfModalConfig()` configures only animation and the close button's localized accessible label; declarative
  component inputs can override either value.
- Core modal tracking is shared by all Design Factory modal widgets loaded from the same core package instance rather
  than being scoped to one `DfModalService` injector.
- `width` selects a Bootstrap-compatible responsive maximum width: `sm` (300px), `md` (500px), `lg` (800px) or `xl`
  (1140px). The larger presets step down at the matching responsive breakpoints, and mobile uses the available width.
- The user-dismissal predicate is synchronous. A blocked request leaves the opening active; the first allowed request
  settles it.

## ADR

- The component is backed by the native HTML `dialog` element and opens it with `showModal()`. Native top-layer
  modality supplies the backdrop and prevents interaction with page content behind the modal.
- Declarative and service-created modals share the same `DfModal` component, core state and dismissal behavior.
- Declarative modal content must be provided as a direct `<ng-template>` child. It is instantiated for each opening
  and destroyed after the visual exit transition finishes.
- Concurrent openings across distinct declarative modals and service-created instances are allowed. Calling `open()`
  repeatedly on the same declarative modal returns its active reference. Core separately tracks logical openings and
  native top-layer order, while the native dialog top layer provides modality and visual stacking.
- Document scrolling is locked while at least one modal remains in the native top layer and restored after the final
  modal finishes closing.
- A modal opening has one non-rejecting `outcome`. Successful completion produces `{ status: 'closed', result }`;
  dismissal produces `{ status: 'dismissed', reason }`. The promise remains pending until either terminal action is
  accepted.
- Core owns the lifecycle promises for both declarative and service openings. Each opening gets a new `shown`
  promise. Reopening during the exit transition reuses the pending `hidden` promise.
- `close(result)` and `dismiss(reason)` are deliberately separate. `close` represents successful completion and is not
  guarded by `disableUserDismissal`; `dismiss` represents cancellation. User-originated reasons apply the policy,
  while the default `programmatic` reason bypasses it.
- A backdrop is always rendered. The API does not support removing it.
- The core resolves the accessible role. Warning modals use `alertdialog` by default; all other types use `dialog`.
  An explicit `role` overrides the derived role.

## Future work

The current component coordinates dismissal and transitions in JavaScript. Revisit these enhancements as
browser support and the public API evolve.

### Native close-request control

- Synchronize the native dialog's `closedby` attribute from the core dialog directive: use `none` when the policy is
  the boolean `true` and `closerequest` otherwise. This would let the browser itself suppress Escape and mobile
  back/dismiss gestures when every user dismissal is disabled.
- Keep `closerequest` rather than `any` while dismissal policy depends on the reason. Native light dismissal does not
  identify whether the close request came from Escape, a backdrop interaction or another platform gesture.
- Retain the JavaScript fallback until `closedby` works across all supported browsers. Use it as
  progressive native enforcement in the meantime.

### Native dialog transitions

- Replace the class/reflow-driven entry transition and JavaScript-delayed `dialog.close()` with native dialog CSS when
  the full transition feature set is portable: `@starting-style`, discrete `display` transitions,
  `transition-behavior: allow-discrete` and `overlay` transitions.
- Use `dialog.requestClose()` after the synchronous user-dismissal policy accepts a request. It runs the same native
  closing algorithm as `dialog.close()` and can trigger the CSS exit transition; successful `close(result)` should
  continue to bypass the dismissal policy.
- `requestClose()` does not wait for CSS transitions. Content cleanup must follow `transitionend`, not the native
  `close` event, and the native `cancel` path must avoid evaluating the user policy twice.
- Verify that supported browsers can keep the dialog in the top layer through its exit transition.
  Without `overlay` transitions, the browser can remove it before the transition finishes.
- When support is sufficient, validate opening, closing, rapid reopening, stacked dialogs, focus restoration,
  reduced-motion behavior and visual snapshots across all supported engines before removing the JavaScript transition
  coordination.
