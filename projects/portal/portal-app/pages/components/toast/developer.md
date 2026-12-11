---
order: 2
---

# Basic Usage

Use `<df-toast>` with a `type` to set the semantic meaning of the message. The type selects the icon and the colors, and
it also drives the announcement urgency: `success` and `info` are announced politely, `warning` and `danger`
assertively.

N.B. The toast renders where it is placed and does not position or stack itself, so spacing and placement
belong to the surrounding layout.

```angular-html
<df-toast type="success">This is a success toast</df-toast>
<df-toast type="danger">This is a danger toast</df-toast>
<df-toast type="info">This is an info toast</df-toast>
<df-toast type="warning">This is a warning toast</df-toast>
```

\
<df-demo-toast-basic></df-demo-toast-basic>

# Closable

Add `closable` to render the close button: it is integrated in the toast itself, so
no extra button needs to be added to the content. Its accessible name comes from `ariaCloseButtonLabel`.

A closed toast stays in place and is only hidden. Reopen it with `open()` on the toast reference, or bind `[(visible)]`
when your own code also controls its visibility. `(closed)` is emitted once the closing transition has finished.

```angular-html
<df-toast type="success" closable>Changes saved</df-toast>
```

\
<df-demo-toast-closable-wrapped layout="compact"></df-demo-toast-closable-wrapped>

# With an action button

Use `dfToastAction` on a `<button>` to add an action to the toast to apply the toast action style.
N.B. Action doesn't close the toast by default - you should explicitly call `toast.close()` if this is a desired behaviour.

```angular-html
<df-toast #toast type="info" closable>
  Item deleted
  <button dfToastAction (click)="undo(); toast.close()"><df-icon class="fa-light fa-undo" />Undo</button>
</df-toast>
```

\
<df-demo-toast-action-wrapped layout="compact"></df-demo-toast-action-wrapped>

# Self closing

Use `autoHide` to close the toast automatically after `delay` in milliseconds. The timer pauses while the
pointer is over the toast or the focus is inside it, and resumes with the remaining time.

The toast does not remove itself from the page: listen to `(closed)`, emitted after the closing transition, and remove it
from your own state. In the demo below, toasts are rendered in a fixed container and each one disappears after 3
seconds.

Only use self closing toasts when their content can be accessed in another way, and avoid putting an action in them.

<df-demo-toast-selfclosing-wrapped layout="compact"></df-demo-toast-selfclosing-wrapped>
