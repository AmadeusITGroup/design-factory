# Scrollspy

Signal-based scrollspy built on `IntersectionObserver`: a directive for the scrollable container and
its fragments, plus components for the navigation menu.

## API

### Exports

```ts
import {
  DfScrollSpy,
  DfScrollSpyFragment,
  DfScrollSpyItem,
  DfScrollSpyMenu,
  DfScrollSpyService,
  DfScrollSpyOptions,
  DfScrollSpyProcessChanges
} from '@design-factory/angular/scrollspy';
```

### Usage

```html
<!-- Menu: `scrollSpy` takes the container's exported reference -->
<df-scrollspy-menu [scrollSpy]="spy" aria-label="On this page">
  <df-scrollspy-item fragment="intro">Introduction</df-scrollspy-item>
  <df-scrollspy-item fragment="usage">Usage</df-scrollspy-item>
  <df-scrollspy-item fragment="usage-basic" nested>Basic</df-scrollspy-item>
</df-scrollspy-menu>

<!-- Scrollable container -->
<div dfScrollSpy #spy="dfScrollSpy" rootMargin="16px" [(active)]="active">
  <h2 dfScrollSpyFragment="intro">Introduction</h2>
  <p>…</p>
  <h2 dfScrollSpyFragment="usage">Usage</h2>
  <p>…</p>
  <h3 dfScrollSpyFragment="usage-basic">Basic</h3>
  <p>…</p>
</div>
```

Only the item that owns the active fragment is highlighted. A top level entry stays in its default state
while one of the entries nested below it is active — `nested` controls indentation, not activation. A
single level of nesting is supported.

### `DfScrollSpy`

Directive for the scrollable container. Provides its own `DfScrollSpyService` instance and owns the
`IntersectionObserver`. Exported as `dfScrollSpy`.

| Input            | Type                        | Description                                                                                   |
| ---------------- | --------------------------- | --------------------------------------------------------------------------------------------- |
| `active`         | `model<string>`             | Two-way bound active fragment id (`''` when none). Setting it requests a programmatic scroll. |
| `rootMargin`     | `string`                    | `IntersectionObserver` root margin.                                                           |
| `threshold`      | `number \| number[]`        | `IntersectionObserver` threshold.                                                             |
| `scrollBehavior` | `'auto' \| 'smooth'`        | Scroll behavior for `scrollTo()`. Defaults to `'smooth'`.                                     |
| `processChanges` | `DfScrollSpyProcessChanges` | Overrides how the active fragment is resolved.                                                |

**Method:** `scrollTo(fragment: string | HTMLElement, options?: ScrollOptions): void`

**Host:** sets `tabindex="0"` and forces `overflow-y: auto` on the element.

### `DfScrollSpyFragment`

Directive for each observed section inside the container.

| Input                 | Type                | Description                                           |
| --------------------- | ------------------- | ----------------------------------------------------- |
| `dfScrollSpyFragment` | `string` (required) | Unique fragment id. Also bound to the element's `id`. |

### `DfScrollSpyMenu`

Component `<df-scrollspy-menu>`. Renders a navigation landmark and projects `df-scrollspy-item`
children.

| Input        | Type          | Description                                           |
| ------------ | ------------- | ----------------------------------------------------- |
| `aria-label` | `string`      | Accessible name for the navigation landmark.          |
| `scrollSpy`  | `DfScrollSpy` | The container whose active fragment drives this menu. |

**Members:** `active(): Signal<string>`, `scrollTo(fragment, options?): void`

If the input is omitted, the menu falls back to an injected `DfScrollSpyService`. Since that service
is auto-provided at root, a menu placed outside any `dfScrollSpy` container without this binding
resolves a service that was never started — nothing highlights, and no error is raised.

### `DfScrollSpyItem`

Component `<df-scrollspy-item>`. Renders an `<a routerLink="." [fragment]>` around its projected
content, so each entry is a real, shareable link that keeps the URL in sync. Items must be direct
children of a `<df-scrollspy-menu>`. **Requires `@angular/router`.**

| Input         | Type                   | Description                                                       |
| ------------- | ---------------------- | ----------------------------------------------------------------- |
| `fragment`    | `string`               | The id of the fragment this item targets.                         |
| `nested`      | `boolean`              | Indents the entry as a sub-level one; does not affect activation. |
| `status`      | `'error' \| 'warning'` | Shows a status icon at the end of the entry.                      |
| `statusLabel` | `string`               | Overrides the text announced for the current `status`.            |

**Members:** `isActive(): Signal<boolean>`, `scrollTo(options?): void`

Classes on the rendered anchor: `.df-scrollspy-item` always, `.df-scrollspy-nested-item` when
`nested` is set, and `.df-active` plus `aria-current="location"` while its fragment is the active one.

When `status` is set, a `<df-icon>` is appended inside the anchor and keeps its semantic color in every
state:

| `status`  | Icon                               | Color token                                |
| --------- | ---------------------------------- | ------------------------------------------ |
| `error`   | `fa-solid fa-minus-circle`         | `--df-color-danger-alt-default-foreground` |
| `warning` | `fa-solid fa-exclamation-triangle` | `--df-color-icon-warning-foreground`       |

The icon is `aria-hidden`, so the status is announced through a visually hidden
`.df-scrollspy-item-status-label` text that becomes part of the item's accessible name — an item reads
as _"Payment Warning"_ rather than as a plain link. The default text is localizable through
`$localize`:

| `status`  | Message id                    | Source text |
| --------- | ----------------------------- | ----------- |
| `error`   | `df.scrollspy.status.error`   | `Error`     |
| `warning` | `df.scrollspy.status.warning` | `Warning`   |

Use `statusLabel` when an entry needs a more precise wording than the generic default:

```html
<df-scrollspy-item fragment="payment" status="error" statusLabel="2 invalid fields">Payment</df-scrollspy-item>
```

### Configuration

`provideDfScrollSpyConfig` sets the announced status text for every item in the injector hierarchy —
use it when an application needs its own wording, and `statusLabel` only where a single entry differs.

```ts
providers: [
  provideDfScrollSpyConfig({
    errorStatusLabel: 'Contient des erreurs',
    warningStatusLabel: 'À vérifier'
  })
];
```

Precedence for the announced text: the `statusLabel` input, then the config, then the `$localize`
default. Scroll spy behavior itself is not configurable through DI — pass `scrollBehavior`,
`rootMargin`, `threshold` and `processChanges` as `dfScrollSpy` inputs.

### Service

`DfScrollSpyService` is provided by `DfScrollSpy`, and can also be used directly.

| Member                         | Description                                                                |
| ------------------------------ | -------------------------------------------------------------------------- |
| `active`                       | `Signal<string>` — current active fragment id, `''` when none.             |
| `start(options?)`              | Create the observer and observe registered fragments. No-op on the server. |
| `stop()`                       | Disconnect and reset the active fragment.                                  |
| `scrollTo(fragment, options?)` | Scroll to a fragment; no-op before `start()`.                              |
| `observe(fragment)`            | Observe a fragment (buffered if called before `start()`).                  |
| `unobserve(fragment)`          | Stop observing a fragment.                                                 |
