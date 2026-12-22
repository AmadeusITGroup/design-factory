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

# Loader

Use `<df-loader>` while a section is loading. Project text for a visible label or use `aria-label` to name an icon-only loader.

```angular-html
<df-loader>Loading flights</df-loader> <df-loader aria-label="Loading booking" />
```

\
<df-demo-progressindicator-loader-wrapped layout="compact"></df-demo-progressindicator-loader-wrapped>

# Loader overlay

Use the `dfLoaderOverlay` directive to cover an element with a loader while its content is being refreshed.
The content stays in place and is inert while the overlay is shown.
Set `dfLoaderOverlayLabel` for a visible label, and `dfLoaderOverlayBackdrop="main"` to use the dark page backdrop instead of the default `alt` one.

```angular-html
<div [dfLoaderOverlay]="loading()" dfLoaderOverlayLabel="Loading seat availability">…</div>
```

\
<df-demo-progressindicator-loader-overlay-wrapped layout="compact"></df-demo-progressindicator-loader-overlay-wrapped>

# Page loader

Use the `open` method of the `DfPageLoader` service while an operation needs to block interaction with the whole page.
Close the returned ref when the operation finishes.
It is recommended to close the loader in a `finally` block to ensure the loader is closed when the operation finishes, even if an exception is thrown.

<df-demo-progressindicator-page-loader-wrapped layout="compact"></df-demo-progressindicator-page-loader-wrapped>
