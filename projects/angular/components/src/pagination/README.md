# Pagination

Four variants combine in-place page selection or URL-based navigation with numbered controls or direct page-number
entry:

- `DfPagination`: numbered buttons for an in-place collection.
- `DfPaginationInput`: a page-number input with direction and optional boundary buttons.
- `DfPaginationRouted`: numbered router links for content with a URL per page.
- `DfPaginationRoutedInput`: a page-number input with routed direction and optional boundary links.

## API

Import the pagination variant you use from `@design-factory/angular/pagination`.

### `df-pagination`

Use the page-button variant when users should choose from a visible range of pages.

```html
<df-pagination
  aria-label="Search result pages"
  [collectionSize]="100"
  [pageSize]="10"
  [(page)]="page"
  [boundaryLinks]="false"
  [disabled]="false"
  size="md"
  [ariaFirstLabel]="'Go to first page'"
  [ariaPreviousLabel]="'Go to previous page'"
  [ariaNextLabel]="'Go to next page'"
  [ariaLastLabel]="'Go to last page'"
  [ariaPageLabel]="ariaPageLabel"
/>
```

```ts
readonly page = signal(1);
readonly ariaPageLabel = (page: number, pageCount: number) => `Go to page ${page} of ${pageCount}`;
```

### `df-pagination-input`

Use the input variant when users should be able to enter a page number directly. The value is committed on blur or
when the user presses Enter.

```html
<df-pagination-input
  aria-label="Search result pages"
  [collectionSize]="100"
  [pageSize]="10"
  [(page)]="page"
  [boundaryLinks]="true"
  [readonly]="false"
  [disabled]="false"
  size="md"
  [ariaFirstLabel]="'Go to first page'"
  [ariaPreviousLabel]="'Go to previous page'"
  [ariaNextLabel]="'Go to next page'"
  [ariaLastLabel]="'Go to last page'"
  [inputPrefixLabel]="'Page'"
  [inputSuffixLabel]="inputSuffixLabel"
/>
```

```ts
readonly page = signal(1);
readonly inputSuffixLabel = (pageCount: number) => `of ${pageCount}`;
```

### `df-pagination-routed`

Use the routed variant when each page should have its own URL. The required `pageRoute` callback supplies the destination
for numbered-page, direction, and boundary links. Angular Router must be configured in the application.

```html
<df-pagination-routed
  aria-label="Search result pages"
  [collectionSize]="100"
  [pageSize]="10"
  [pageRoute]="pageRoute"
  [boundaryLinks]="true"
  [disabled]="false"
  size="md"
  (pageChange)="loadPage($event)"
/>
```

### `df-pagination-routed-input`

Use the routed input variant when each page has its own URL and users should be able to enter a page number directly.
Typed values are committed and navigated to on blur or when the user presses Enter.

```html
<df-pagination-routed-input
  aria-label="Search result pages"
  [collectionSize]="100"
  [pageSize]="10"
  [pageRoute]="pageRoute"
  [boundaryLinks]="true"
  [readonly]="false"
  [disabled]="false"
  size="md"
  (pageChange)="loadPage($event)"
/>
```

Both routed variants use the same route callback:

```ts
readonly pageRoute = (page: number) => ({
  url: ['/results'],
  queryParams: { page }
});
```

`pageRoute` returns `{ url, queryParams? }`, where `url` accepts an Angular `UrlTree`, a string, or a readonly array of
router commands. Generated links and typed navigation merge the supplied query parameters with the current query
parameters. The active page follows the matching route after successful navigation; `(pageChange)` is available to
observe page changes.

```ts
// standalone imports
imports: [DfPagination, DfPaginationInput, DfPaginationRouted, DfPaginationRoutedInput];

// shared DI configuration for accessible labels
provideDfPaginationConfig({
  ariaFirstLabel: 'Go to first page',
  ariaPreviousLabel: 'Go to previous page',
  ariaNextLabel: 'Go to next page',
  ariaLastLabel: 'Go to last page',
  ariaPageLabel: (page, pageCount) => `Go to page ${page} of ${pageCount}`,
  ariaLiveLabel: (page, pageCount) => `Current page is ${page} of ${pageCount}`
});
```

## Notes

### Defaults and page calculation

- `aria-label` and `collectionSize` are required on all variants. The routed variants also require `pageRoute`.
- The public defaults are `pageSize = 10`, `boundaryLinks = false`, `disabled = false`, and `size = 'md'`.
  `DfPagination` and `DfPaginationInput` also default to `page = 1`; the input variants default to `readonly = false`.
- Page numbers are one-based. The page count is `Math.ceil(collectionSize / pageSize)`, with a minimum of one page even
  when the collection is empty.
- User-selected values are clamped between page `1` and the calculated last page.
- `boundaryLinks` adds first- and last-page controls. Previous- and next-page controls are always rendered. These are
  links in the routed variants and buttons in the in-place variants.
- The numbered variants display up to seven page positions. When more pages exist, they keep the first and last page
  visible and replace omitted ranges with non-interactive ellipses.
- `size` accepts `'sm'`, `'md'`, or `'lg'` and applies consistently to page, direction, boundary, and input controls.
- `disabled` prevents user interaction and sets `aria-disabled="true"` on the host. Buttons and the input use their
  native disabled state; navigation links expose `aria-disabled="true"` and are removed from the tab order.

### Routed behavior

- The routed variants generate direction and boundary destinations from `pageRoute`.
  `DfPaginationRouted` also generates numbered-page destinations, while `DfPaginationRoutedInput` uses `pageRoute` to
  navigate committed input values.
- Activating a link or committing a changed input value emits `pageChange` and navigates using Angular Router.
  `pageChange` is not a notification that navigation has completed.
- After successful router navigation, the component selects the page whose route matches the current URL. This also
  covers navigation initiated elsewhere in the application. If no page route matches, the selected page is unchanged.
- Generated links and typed navigation preserve unrelated query parameters such as filters.
- Previous and next links use `rel="prev"` and `rel="next"`. In `DfPaginationRouted`, the numbered links immediately
  before and after the selected page use the same relationship values.
- Disabled links expose `aria-disabled="true"`, are removed from the tab order, and cannot navigate. Direction and
  boundary links are also disabled at the corresponding bounds.

### Page input behavior

- The input variants keep typed text separate from the selected page until the input loses focus or the user presses
  Enter.
- A valid page outside the available range is clamped to the first or last page and emits the effective value through
  `pageChange`.
- Empty or invalid text restores the current page without emitting `pageChange`.
- If the entered value resolves to the current page, the displayed value is restored and no redundant page change is
  emitted.
- `readonly` makes the page input read-only and disables first, previous, next, and last controls. Use `disabled` when
  the whole pagination control should also expose a disabled state to assistive technology. For
  `DfPaginationRoutedInput`, read-only links are removed from the tab order and cannot navigate.

### Accessibility and internationalization

- Give each pagination instance a concise, contextual `aria-label`, especially when a page contains more than one
  paginator, for example `"Search result pages"` or `"Booking table pages"`.
- The current numbered-page button or link in the numbered variants has `aria-current="page"`. Ellipses are hidden from
  assistive technology.
- First, previous, next, last, and numbered-page controls have generated accessible labels. The input variants use their
  prefix label as the input's accessible name.
- A visually hidden `aria-live="polite"` region announces the current page and total page count after a change.
- Direction and boundary controls become unavailable at the corresponding first or last page.
- When an activated direction or boundary control becomes unavailable, focus moves to the current numbered-page control
  or, for input variants, to the page input.
- Controls use native buttons, links, or an input, so they follow native Tab, Shift+Tab, activation, and text-entry
  behavior. Pagination does not implement arrow-key navigation between controls.
- The built-in English labels use Angular localization:
  - `@@df.pagination.ariaFirstLabel`
  - `@@df.pagination.ariaPreviousLabel`
  - `@@df.pagination.ariaNextLabel`
  - `@@df.pagination.ariaLastLabel`
  - `@@df.pagination.ariaPageLabel`
  - `@@df.pagination.ariaLiveLabel`
  - `@@df.pagination.input.prefixLabel`
  - `@@df.pagination.input.suffixLabel`
- `provideDfPaginationConfig` configures shared first, previous, next, last, page, and live-region labels. Component
  inputs take precedence over configured values. `ariaPageLabel` applies to `DfPagination` and `DfPaginationRouted`;
  `inputPrefixLabel` and `inputSuffixLabel` are per-instance inputs on `DfPaginationInput` and
  `DfPaginationRoutedInput`.

## ADR

- **Four explicit variants instead of a page template.** `DfPagination` and `DfPaginationRouted` own numbered-page
  controls, while `DfPaginationInput` and `DfPaginationRoutedInput` own page-number entry and commit behavior. Consumers
  do not need to recreate these variants with custom pagination templates and event handlers.
- **The integration owns the selected page.** The in-place variants expose `page` and `pageChange`, so `[(page)]` is the
  primary integration API. The routed variants derive their selected page from the current route and expose
  `(pageChange)` for observing page changes.
- **The collection drives the page count.** Consumers provide an item count through `collectionSize` and an optional
  `pageSize`; the component calculates the number of pages and constrains user selections to that range.
- **The visible page range is intentionally fixed.** The button and navigation variants display at most seven page
  positions and use ellipses when the range is truncated. The headless widget's `maxSize` and `ellipses` options are not
  exposed as Angular inputs.
- **Control semantics match the interaction.** The in-place variants use buttons to update a collection. The routed
  variants use links for direction and boundary navigation; `DfPaginationRouted` also uses links for numbered pages.
- **Navigation destinations stay consumer-owned.** Applications supply route information through `pageRoute`;
  the routed variants create links, navigate typed values, and track the route's active page. No projected page template
  is needed.
- **The host is the named navigation.** The required `aria-label` names the `role="navigation"` host; an internal
  `role="list"` groups the individual controls without requiring consumer-authored list markup.
