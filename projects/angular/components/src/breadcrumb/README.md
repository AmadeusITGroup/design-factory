# Breadcrumb

## API

Import the standalone exports from `@design-factory/angular/breadcrumb`.

### `df-breadcrumb`

```html
<df-breadcrumb aria-label="string">
  <!-- df-breadcrumb-item elements -->
</df-breadcrumb>
```

### `df-breadcrumb-item`

```html
<df-breadcrumb-item><a dfBreadcrumbLink [routerLink]="'string' | any[]">Label text</a></df-breadcrumb-item>

<!-- current-page item (last df-breadcrumb-item sibling, detected automatically) -->
<df-breadcrumb-item>Current page</df-breadcrumb-item>
```

```html
<!-- minimal usage -->
<df-breadcrumb aria-label="Breadcrumb">
  <df-breadcrumb-item><a dfBreadcrumbLink routerLink="/level1">Level 1</a></df-breadcrumb-item>
  <df-breadcrumb-item><a dfBreadcrumbLink routerLink="/level2">Level 2</a></df-breadcrumb-item>
  <df-breadcrumb-item>Current page</df-breadcrumb-item>
</df-breadcrumb>
```

```ts
// standalone imports
imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink];
```

### `dfBreadcrumbLink`

Required directive on every projected `<a>` element inside a `df-breadcrumb-item`. It automatically renders the
decorative mobile back-arrow when appropriate — no configuration is needed on the anchor itself:

```html
<a dfBreadcrumbLink [routerLink]="'string' | any[]">Label text</a>
```

## Notes

### Keyboard

- **Tab / Shift+Tab** — moves focus to/from each link item in DOM order.
- No arrow-key interaction. The current-page item (the last `df-breadcrumb-item`) is typically
  projected without an `<a>` and so is not focusable; if it does contain an `<a>`, that anchor
  remains focusable like any other.

### A11y attributes

Applied internally by the component:

- `role="navigation"` on the `<df-breadcrumb>` host.
- `aria-label` forwarded from the required `aria-label` input to the host.
- `aria-current="page"` on the `<li>` of the last `df-breadcrumb-item` sibling (current page), detected by
  position rather than by the presence/absence of a projected `<a>`.
- Separators are rendered as decorative `<df-icon>` elements (`aria-hidden="true"`) after each item's content
  except the last (current page) item — they are part of the DOM but are not announced by screen readers.
- A decorative back-arrow `<df-icon>` (`aria-hidden="true"`) is rendered by `DfBreadcrumbLink` before its own
  content only when both are auto-detected: the anchor's `df-breadcrumb-item` is the second-to-last sibling (with
  more than 2 total items, i.e. the truncation rule below actually hides an ancestor item), and the viewport is at
  the mobile breakpoint (≤ 576 px). Requires the `dfBreadcrumbLink` directive on the anchor.

- `aria-label` is required on `<df-breadcrumb>`. Omitting it leaves the navigation landmark without an accessible
  name, which fails the axe `landmark-unique` / `region` rules.
- A `<df-breadcrumb-item>` that is the last sibling is treated as the current page: `aria-current="page"` is
  detected and set automatically on the item host, based on its DOM position (not on whether it contains a
  projected `<a>`).
- `<df-breadcrumb>` renders an inner `<div role="list">` wrapper, and each `<df-breadcrumb-item>` host carries
  `role="listitem"` directly (no separate `<li>` element) — this avoids nesting a custom element between `<ol>` and
  `<li>`, which would otherwise be invalid HTML.
- The separator character is rendered as a decorative `<df-icon>` element (`aria-hidden="true"`) after each item's
  content except the last (current page) item — it is part of the DOM, but not announced by screen readers. Do not
  add separator characters in projected content.
- The back-arrow character is rendered the same way: a decorative `<df-icon>` element (`aria-hidden="true"`),
  rendered by the `dfBreadcrumbLink` directive on the projected `<a>`, only for the anchor whose
  `df-breadcrumb-item` is second-to-last in DOM order (the "previous level" item), hidden by
  default and shown only at the ≤ 576 px breakpoint when there are more than 2 total items (i.e., when truncation
  actually hides an ancestor item), mirrored in RTL via a CSS transform.
- Ancestor items are truncated the same way: each `df-breadcrumb-item` sets the native `hidden` attribute on
  itself when the viewport is at the ≤ 576 px breakpoint (`trackWindow('sm')`) and it is not one of the last two
  siblings — no CSS media query is involved.
- `dfBreadcrumbLink` is required on every projected `<a>` inside a `df-breadcrumb-item`. It hosts the anchor
  content via `<ng-content />` and conditionally renders the back-arrow icon before it — both the structural
  position (second-to-last item) and the viewport breakpoint are auto-detected, so no inputs need to be set on
  the directive.

## ADR

- **No items-array API.** Content projection with `df-breadcrumb-item` keeps the API explicit and avoids
  data-mapping boilerplate in consumer code.
- **`role="list"` / `role="listitem"` instead of `<ol>`/`<li>`.** The `<df-breadcrumb>` host already carries
  `role="navigation"`, and an element can only have a single ARIA role, so list semantics can't be reattached to the
  host directly. Rendering a native `<ol>` inside the host and a native `<li>` inside each `df-breadcrumb-item` would
  produce `<ol> > df-breadcrumb-item > <li>`, which is invalid HTML (`<ol>`'s content model only permits `<li>` as a
  direct child). Instead, `<df-breadcrumb>` renders an inner `<div role="list">` wrapper, and each
  `df-breadcrumb-item` host itself carries `role="listitem"` — no separate `<li>` element — keeping the same
  navigation > list > listitem accessibility tree while producing valid HTML.
- **Links only — no buttons.** Navigation is driven by content projection: consumers author their own `<a>` element
  (`[routerLink]`, `href`, `(click)`, or any other attribute/directive) directly inside `df-breadcrumb-item`. Buttons
  and other non-link interactive elements are not treated as navigable items.
- **Current page is detected by position, not by omitting `<a>`.** The last `df-breadcrumb-item` sibling is always
  treated as the current page — `aria-current="page"` is applied and no trailing separator is rendered — regardless
  of whether it happens to contain a projected `<a>` (e.g. a self-link). This avoids a silent a11y bug where a
  consumer accidentally leaves an `<a>` on the last item and `aria-current` is never set.
- **Single size.** The component always renders at the default (`md`) size.
- **Truncation and back-arrow visibility are both driven by `trackWindow`, not CSS media queries.** On small
  screens (≤ 576 px), all items except the last two are hidden via the `df-hidden` CSS class (set by
  `DfBreadcrumbItem` itself via a host binding, based on its own DOM position and `trackWindow('sm')`), and the decorative back-arrow
  is rendered by the required `dfBreadcrumbLink` directive on the projected `<a>`, based on two auto-detected
  signals: its `df-breadcrumb-item`'s DOM position (second-to-last sibling, matching the same structural rule the
  truncation uses) and the current viewport (mobile breakpoint via `trackWindow('sm')` from
  `@design-factory/angular/breakpoints`), mirrored in RTL via CSS transform — no manual configuration is needed on
  the anchor. This replaces an earlier CSS `::before`-generated-content approach, which coupled the back-arrow
  visual entirely to CSS selectors and a raw SVG mask.
- **`dfBreadcrumbLink` is a required directive on every projected `<a>`.** Making the back-arrow explicit through a
  directive (rather than an automatic CSS `::before` on any anchor) makes the component's responsibility for
  rendering it self-documenting in the template and avoids depending on CSS structural selectors alone.
- **No overflow / `maxItems`.** Out of scope for the initial release.
- **`aria-label` is a required input.** The host element is the `nav` landmark, so an accessible name is always
  mandatory.
