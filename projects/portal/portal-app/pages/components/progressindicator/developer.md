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

Pass a trusted SVG to `[icon]` to use custom artwork. Add `df-loader-icon-background` and `df-loader-icon-foreground` to
SVG shapes for the loader colors and the foreground fade. Set app-wide defaults with `provideDfLoaderConfig({ ariaLabel, icon })`
in the application providers.

\
<df-demo-progressindicator-loader-wrapped layout="compact"></df-demo-progressindicator-loader-wrapped>

# Page loader

Use `DfPageLoader` while an operation needs to block interaction with the whole page. The `ariaLabel` option gives
the overlay an accessible name. Close the returned ref when the operation finishes.

```angular-ts
import { inject } from '@angular/core';
import { DfPageLoader } from '@design-factory/angular/progressindicator/loader';

// In your component:
private readonly pageLoader = inject(DfPageLoader);

async loadBooking() {
  const ref = this.pageLoader.open({ ariaLabel: 'Loading booking' });
  try {
    await this.fetchBooking();
  } finally {
    ref.close();
  }
}
```

\
<df-demo-progressindicator-page-loader-wrapped layout="compact"></df-demo-progressindicator-page-loader-wrapped>
