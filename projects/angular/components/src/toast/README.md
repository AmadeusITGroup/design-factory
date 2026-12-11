# Toast

## API

Import the standalone exports from `@design-factory/angular/toast`.

```html
<df-toast
  [(visible)]="visible"
  animated
  autoHide
  [delay]="5000"
  closable
  [type]="'success'"
  [ariaLive]="'polite'"
  [ariaCloseButtonLabel]="'Close'"
  (shown)="onShown()"
  (closed)="onClosed()"
>
  Changes saved
  <button dfToastAction (click)="undo()"><df-icon class="fa-light fa-undo" />Undo</button>
</df-toast>
```

```html
<!-- minimal toast -->
<df-toast>Changes saved</df-toast>
```

```ts
// types
type DfToastType = 'success' | 'info' | 'warning' | 'danger';
type DfToastAriaLive = 'polite' | 'assertive';

// standalone imports
imports: [DfToast, DfToastAction];

// programmatic API
await this.toast.open(); // Promise<void>
await this.toast.close(false); // Promise<void>, without transition

// configurable via DI
provideDfToastConfig({
  animated: true,
  ariaCloseButtonLabel: 'Close'
});
```

## Notes

- The toast is a standalone component: it renders where it is placed and does not position or stack itself. Queueing
  and placement belong to the surrounding layout.
- `closed` is emitted after the closing transition finishes. The parent decides whether the toast stays rendered.
- `type` selects the icon and the announcement urgency: `success` and `info` are announced politely (`role="status"`),
  `warning` and `danger` assertively (`role="alert"`). Set `ariaLive` only to override that urgency.
- Auto-hide pauses while the pointer is over the toast or focus is inside it, and resumes with the remaining time.
  Reopening the toast restarts the full `delay`.
- Toasts are not closable by default. Add `closable` to render the close button.
- Mark action buttons with `dfToastAction`. It applies the toast action style and places the button before the close
  button. It is only supported on `<button>` elements. Actions do not close the toast; call `close()` when needed.
- The component does not set outer spacing. Apply spacing on the surrounding layout.
