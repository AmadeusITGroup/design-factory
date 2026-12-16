---
order: 2
---

# Basic usage

A Modal consists of a header, a scrollable body, and actions. Always include `<df-modal-header>`. It shows the heading
and gives the native dialog its accessible name. An `<ng-template>` creates the content dynamically only when the Modal
opens.

Behind the scenes, `DfModal` is built on the native HTML `<dialog>` element.

```angular-html
<df-modal>
  <ng-template>
    <df-modal-header>Save changes?</df-modal-header>
    <df-modal-body>Modal content</df-modal-body>
    <df-modal-actions>
      <button dfButton dfModalClose autofocus>Save changes</button>
    </df-modal-actions>
  </ng-template>
</df-modal>
```

<df-demo-modal-basic class="d-block my-4"></df-demo-modal-basic>

Use `<df-modal-secondary-actions>` inside `<df-modal-actions>` to separate secondary actions from the primary actions
on the right. Use native `autofocus` to choose which element receives focus first.

# Creation methods

In most cases, use `DfModalService` with a component. Choose another method when the current component or template
should own the content:

| Approach                                            | Use it when                                                                          |
| --------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **`DfModalService` with a component (recommended)** | The content is reusable, can be tested on its own, or has its own dependencies.      |
| `DfModalService` with an `ng-template`              | You want to use template content without declaring `<df-modal>`.                     |
| Declarative `<df-modal>`                            | The current component owns the Modal and binds its options and events in a template. |

<df-md-alert type="warning" title="Understand the lifecycle">

A declarative `<df-modal>` belongs to its parent component and is destroyed with it. Its content is created for each
opening and destroyed when the Modal is closed or dismissed.

`DfModalService` creates an independent Modal. The Modal and its content are destroyed automatically when it is closed
or dismissed.

</df-md-alert>

## Component content

Pass a component type when the Modal content needs its own class, dependencies, and tests. This example passes a
signal-based heading through an Angular input binding and a signal-based warning type through the Modal options. Both
values update while the Modal is open.

```angular-ts
const modalRef = this.modalService.open<SaveResult>(SaveModalContent, {
  bindings: [inputBinding('heading', this.heading)],
  type: this.type
});

const outcome = await modalRef.outcome;
```

<df-demo-modal-component-wrapped layout="compact" />

## Template content

Pass a `TemplateRef` and any Modal options to `DfModalService.open()`. Use the returned reference to get the outcome.
Options based on signals update while the Modal is open. The template can still use its component's properties and
methods. It also receives named `close` and `dismiss` functions for custom actions.

```angular-ts
const modalRef = this.modalService.open<SaveResult>(content, {
  type: this.type
});

const outcome = await modalRef.outcome;
```

<df-demo-modal-template-wrapped layout="compact" />

## Declarative

Place the Modal content in an `<ng-template>` directly inside `<df-modal>`. Add a template reference to `<df-modal>`
and call `open()` on it. Use the `closed` and `dismissed` outputs to handle the outcome. Calling `open()` while the same
Modal is already open returns its current reference instead of opening it again.

```angular-html
<df-modal #modal [type]="type()" (closed)="onClosed($event)" (dismissed)="onDismissed($event)">
  <ng-template>
    <!-- Modal content -->
  </ng-template>
</df-modal>
```

<df-demo-modal-declarative-wrapped layout="compact" />

# Closing, dismissing, outcome

Closing and dismissing have different meanings:

- `close(result)` completes the task and can return a result.
- `dismiss(reason)` cancels the task and includes the reason it was dismissed.

Use `dfModalClose` and `dfModalDismiss` for Modal action buttons. Without a bound value, `dfModalClose` returns
`undefined`. Bind a value when the caller needs a result. `dfModalDismiss` uses the `cancel` reason.

The available dismissal reasons are:

- `backdrop`: the user clicks the backdrop outside the Modal.
- `escape`: the user presses Escape.
- `close-button`: the user clicks the standard close button in `<df-modal-header>`.
- `cancel`: an action with `dfModalDismiss` dismisses the Modal.
- `programmatic`: application code calls `dismiss()` without another reason.

Every call to `open<TResult>()` returns a typed `DfModalRef<TResult>`. Its `outcome` promise never rejects. It resolves
with either `{ status: 'closed', result }` or `{ status: 'dismissed', reason }`. Check `status` when the caller needs to
handle both cases. Declarative Modals also provide `closed` and `dismissed` outputs for handling events in the template.

```angular-ts
const modalRef = this.modalService.open<SaveResult>(ModalOutcomeContent);
const outcome = await modalRef.outcome;

if (outcome.status === 'closed') {
  this.save(outcome.result);
} else {
  this.trackDismissal(outcome.reason);
}
```

Use `if (await ref.shown)` for work that needs the Modal to be fully visible. The promise resolves to `true` after
the opening animation finishes or `false` if the Modal closes or is destroyed before then.

`outcome` provides the result before the Modal finishes closing. When you also need to wait until the Modal is fully
hidden, for example before focusing a specific element, await the reference's `hidden` promise. It resolves after the
exit transition and native dialog closure; for service-created Modals, the dialog element has also been removed from
the DOM:

```angular-ts
const ref = this.modalService.open<SaveResult>(ModalOutcomeContent);
const outcome = await ref.outcome;

if (outcome.status === 'closed') {
  this.save(outcome.result);
}

await ref.hidden;
// The Modal is fully hidden; you can now move focus.
this.nextAction().nativeElement.focus();
```

<df-demo-modal-outcome-wrapped layout="compact" />

For a declarative Modal, `shown` and `hidden` fire after their respective transitions finish.

```angular-html
<df-modal (shown)="onShown()" (closed)="onClosed($event)" (dismissed)="onDismissed($event)" (hidden)="onHidden()">
  <ng-template>...</ng-template>
</df-modal>
```

# Dismissal control

By default, the backdrop, Escape key, standard close button, and `dfModalDismiss` can dismiss a Modal.

Set `disableUserDismissal` to `true` when the user must finish the task with an action. This blocks every way
the user can dismiss the Modal and hides the standard close button. You can still call `close(result)` or `dismiss()`
from your code.

To block only some dismissal methods, pass a synchronous function to `disableUserDismissal`. The function receives a
dismissal reason and returns `true` to block it. Blocking `close-button` also hides the standard close button. Calls to
`dismiss()` from your code do not run this function.

The following demo opens three component-based Modals to show default behavior, required completion, and selective
dismissal.

<df-demo-modal-dismissal-wrapped layout="compact" />

# Control from content

Choose the simplest API for the content:

- Use `dfModalClose` and `dfModalDismiss` for Modal action buttons. This is the recommended default.
- Use `injectDfModalApi()` when a reusable nested component needs to control the Modal from TypeScript.
- Use `injectDfModalRef<TResult>()` when service-created component content needs a typed reference.

Content inside a Modal can call `injectDfModalApi()` to access `isOpen()`, `close()`, and `dismiss()`:

```angular-ts
export class SaveAction {
  private readonly modal = injectDfModalApi();

  protected async save(): Promise<void> {
    const result = await this.persist();
    this.modal.close(result);
  }
}
```

`injectDfModalRef<TResult>()` is available only in component content opened by `DfModalService`. Use it when `close()`
needs a typed result or the content needs the `hidden` promise. For a declarative Modal, use its `DfModal` instance and
the reference returned by `open()`.

# Component bindings

For component content opened by the service, use Angular
[runtime bindings](https://angular.dev/guide/components/programmatic-rendering#binding-inputs-outputs-and-setting-host-directives-at-creation)
instead of changing the component instance after the Modal opens. `inputBinding()`, `outputBinding()`, and
`twoWayBinding()` are Angular features, not Modal APIs. Bindings based on signals update while the Modal is open.

<!-- prettier-ignore -->
```angular-ts
this.modalService.open(SaveModalContent, {
  bindings: [
    inputBinding('heading', this.heading),
    outputBinding('hostActionRequested', () => this.handleHostAction())
  ],
  injector: this.injector
});
```

Use output bindings when the Modal content needs to notify its host or ask it to perform an action while the Modal stays
open. Do not add an output for the final result. Pass it to `close(result)` and read it from the Modal outcome. Use
`twoWayBinding()` when the caller and content both edit the same value.

Use the `injector` option when the content component needs a specific parent injector. This option does not change the
injector used to create the Modal itself.

# Presentation

## Type, width, position

- `type` selects the default, informative, warning, or error style.
- `role` defaults to `alertdialog` for warning Modals and `dialog` for other types. Change it only when the Modal has a
  different purpose.
- `width` sets the maximum width to `sm`, `md`, `lg`, or `xl`. The default is `md`.
- `centered` vertically centers short content.
- `animated` controls the opening and closing transition.

This example uses the informative style at a large width and centers it vertically:

<df-demo-modal-presentation-wrapped layout="compact" />

See the [Modal guidelines](/components/modal/guidelines#main-variants-dodont) for guidance on choosing a type.

# Mobile behavior

`<df-modal-body>` scrolls when its content is too long. The header and actions stay visible. On a small viewport, the
Modal becomes a bottom sheet and uses the available width, regardless of the width set for larger screens.

<df-demo-modal-mobile-wrapped
layout="compact"
url="demos/modal-mobile"
height="640"
viewportwidth="390"
/>

# Dialog and focus

`DfModal` renders a native `<dialog>` and opens it with `showModal()`. The browser places it in the top layer above other
page content, blocks interaction with the content behind it, and shows its backdrop. The component prevents page
scrolling until the last open Modal closes, so the application does not need another backdrop or focus trap.

Initial focus follows native `<dialog>` behavior:

1. The browser honors an element with native `autofocus`.
2. Otherwise, it follows the dialog's native focus order and moves to the first focusable element inside the dialog, or
   to the dialog itself.

Focus normally returns to the element that opened the Modal when the native dialog closes. If that element is removed
or the workflow needs a different destination, await `ref.hidden` before moving focus there. An open Modal prevents
focus from moving to the page behind it, including while its exit transition is running.

Components that open an overlay, such as dropdowns,
tooltips, and popovers, use the nearest open dialog as their container. This keeps the overlay in the native top layer.

See the Modal accessibility guidance for
[keyboard navigation](/components/modal/accessibility#keyboard-navigation) and
[reading order](/components/modal/accessibility#reading-order).
