---
order: 2
---

# Progress bar

Set `value` and `max` to show determinate progress (`max` defaults to `100`), and project a title with an optional `df-progress-bar-description`.
Interpolate a percentage in the title when needed; for a bar without a visible title, provide `aria-label` and use `aria-valuetext` for a meaningful accessible value.

```angular-html
<df-progress-bar [value]="3" [max]="8">
  Uploading files
  <df-progress-bar-description>3 of 8 files</df-progress-bar-description>
</df-progress-bar>
```

\
<df-demo-progressindicator-progress-bar-wrapped layout="compact"></df-demo-progressindicator-progress-bar-wrapped>

# Progress bar indeterminate

Omit `value` to show indeterminate progress.
As with a determinate bar, project a title and an optional `df-progress-bar-description`, or use `aria-label` without a visible title.

```angular-html
<df-progress-bar>
  Preparing files
  <df-progress-bar-description>This may take a few minutes</df-progress-bar-description>
</df-progress-bar>
```

\
<df-demo-progressindicator-progress-bar-indeterminate-wrapped layout="compact"></df-demo-progressindicator-progress-bar-indeterminate-wrapped>

# Button spinner

Insert a `df-button-spinner` with `@if` while the action runs. The button stays focusable and its activation is not blocked: ignore it in the application while loading.
Use `replaceLabel` on a button without icon so the spinner replaces the label and the button keeps its size; on a button with an icon, replace only the icon.
On an icon-only button, `[dfIconButtonLoading]` replaces the icon and keeps its accessible name.

```angular-html
<button dfButton (click)="!saving && save()">
  Save changes
  @if (saving) {
    <df-button-spinner replaceLabel />
  }
</button>
```

\
<df-demo-progressindicator-button-spinner-wrapped layout="compact"></df-demo-progressindicator-button-spinner-wrapped>
