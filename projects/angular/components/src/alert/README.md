# Alert

## API

Import the standalone exports from `@design-factory/angular/alert`.

```html
<df-alert
  [animated]="true"
  [appearance]="'default'"
  [size]="'sm'"
  [expandable]="true"
  [expanded]="true"
  dismissible
  [type]="'warning'"
  (closed)="onClosed()"
  (expandedChange)="onExpandedChange($event)"
>
  <df-alert-title>Alert content</df-alert-title>
  <df-alert-details>Collapsible content</df-alert-details>
</df-alert>
```

```html
<!-- minimal alert -->
<df-alert>Alert content</df-alert>
```

```ts
// types
type DfAlertAppearance = 'default' | 'banner';
type DfAlertSize = 'sm' | 'md' | 'lg';
type DfAlertType = 'success' | 'info' | 'warning' | 'danger' | 'tip';

// standalone imports
imports: [DfAlert, DfAlertTitle, DfAlertDetails];

// programmatic API
await this.alert.close(); // Promise<void>

// configurable via DI (animation and i18n labels only)
provideDfAlertConfig({
  animated: true,
  ariaCloseButtonLabel: 'Close',
  expandLabel: 'See more',
  collapseLabel: 'See less'
});
```

## Notes

- Treat dismissal as parent-owned state. `df-alert` emits `(closed)` after the closing transition finishes, and the
  parent component should decide whether the alert remains rendered.
- Use `<df-alert-title>` and `<df-alert-details>` when the title and details need different styling.
- Content projected directly into `<df-alert>` is treated as the title when no explicit `<df-alert-title>` is present.
- Details are always visible by default. Set `[expandable]="true"` only when the toggle should be rendered.
- Alerts are not dismissible by default. Add `dismissible` when the user should be able to close the alert.
- The component does not set outer spacing. Apply spacing on the surrounding layout or on the `<df-alert>` host, for
  example `class="mb-5"` when Bootstrap spacing utilities are available.
