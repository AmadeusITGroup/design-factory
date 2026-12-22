# Button spinner

## API

```html
<!-- Loading does not block activation: check the loading state in the handler -->

<!-- Button without icon: the spinner replaces the label -->
<button dfButton (click)="!saving && save()">
  Save changes @if (saving) {
  <df-button-spinner replaceLabel />
  }
</button>

<!-- Button with icon: the spinner replaces the icon, the label stays -->
<button dfButton (click)="!saving && save()">
  @if (saving) {
  <df-button-spinner />
  } @else {
  <df-icon class="fa-light fa-floppy-disk" />
  } Save
</button>

<!-- Icon-only button: the directive replaces the icon -->
<button
  dfIconButton
  class="fa-light fa-trash"
  aria-label="Delete"
  [dfIconButtonLoading]="deleting"
  (click)="!deleting && delete()"
></button>
```

```ts
import { DfIcon } from '@design-factory/angular/icon';
import { DfButtonSpinner, DfIconButtonLoading } from '@design-factory/angular/progressindicator/button';

// standalone imports
imports: [DfButton, DfIconButton, DfIcon, DfButtonSpinner, DfIconButtonLoading];
```

| API                     | Input          | Values  | Default |
| ----------------------- | -------------- | ------- | ------- |
| `df-button-spinner`     | `replaceLabel` | Boolean | `false` |
| `[dfIconButtonLoading]` | -              | Boolean | `false` |

## Notes

- The spinner is decorative (`aria-hidden="true"`) and has no text.
- The loading state is not announced: when screen reader users need feedback, the application must announce it, for
  example with a status message in a live region.
- Loading does not block activation: the application must ignore clicks, navigation or form submission while loading.
- Use a verb in progress (e.g. `Deleting`) in the label for sensitive or long actions.
- With `prefers-reduced-motion: reduce`, the animation slows down rather than stopping.

## ADR

- `DfButton` and `DfIconButton` are unchanged: the application inserts the spinner in a `dfButton` with `@if`.
- `df-button-spinner` is a 234° arc in `currentColor`, sized `1em` like a button icon: 14/16/18px for sm/md/lg buttons
  and icon buttons, 18/20/24px for icon-only links.
- `replaceLabel` keeps the rest of the content in the layout and the accessibility tree but hides it, so the button keeps
  its size and accessible name.
- `dfIconButton` does not project content: with `dfIconButtonLoading`, its host icon is hidden and the same arc is drawn
  with CSS.
- Nothing sets `disabled` or `aria-disabled`, so the button stays focusable with its enabled colors. `aria-busy` is not
  set either: it describes content being updated, not a running action, and is mostly not announced on a button.

## Migration

### Old API

```html
<button class="btn btn-primary" type="button">
  Sign in
  <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
  <span class="visually-hidden">Loading...</span>
</button>
```

### Old CSS

```text
.spinner-border-sm (inside .btn)
.df-spinner-border-dark
.df-spinner-primary
```

### Migration Notes

- Migrate the button to `dfButton` / `dfIconButton`.
- Replace the `spinner-border spinner-border-sm` element with `<df-button-spinner />`, displayed with `@if`; add
  `replaceLabel` to hide the label instead of showing the spinner next to it.
- `df-spinner-border-dark` and `df-spinner-primary` have no equivalent: the spinner follows the button text color.
- Remove the visually hidden `Loading...` text.
- For icon-only buttons, remove the spinner and use `[dfIconButtonLoading]` on the `dfIconButton`.
- Remove `[disabled]` set only during loading to keep the button focusable, and ignore activation in the application
  while loading.
