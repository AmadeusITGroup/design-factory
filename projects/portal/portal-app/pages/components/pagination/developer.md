---
order: 2
---

# Basic Usage

A pagination component lets users navigate through paginated content, whether it is table data or routes with dynamic data.

<df-demo-pagination-basic />

## Flavors and Variants

Design Factory provides two flavors, each coming with two variants, for a total of four components.

The [**default** or **parent-controlled** pagination flavor](/components/pagination/developer#default--parent-controlled) allows users to select a page without changing the URL.  
It implements the ARIA `navigation` role but uses **buttons** to navigate. The parent needs to bind the `page` both ways.

The [**routed** pagination](/components/pagination/developer#routed-pagination) flavor synchronizes its state with Angular's router.  
It implements the ARIA `navigation` role but uses **links** to navigate. There is no `page` input; the pagination updates the active page using the router.  
To update the paginated content, the parent can either listen to the router state (using [withComponentInputBinding](https://angular.dev/api/router/withComponentInputBinding), [data resolvers](https://angular.dev/guide/routing/data-resolvers), or [ActivatedRoute](https://angular.dev/api/router/ActivatedRoute)) or listen to `pageChange` events.

# Default / Parent Controlled

## Numbered Buttons Variant

Use `DfPagination` when selecting a page updates content without changing the URL. Bind `page` in both directions to a
writable signal, provide the total item count with `collectionSize`, and provide an accessible name with `aria-label`.

<df-demo-pagination-basic-wrapped layout="compact" />

When more than seven page positions are available, `DfPagination` keeps the relevant page range visible and replaces
omitted ranges with non-interactive ellipses. Add `boundaryLinks` to display first-page and last-page controls alongside
the previous-page and next-page controls.

<df-demo-pagination-ellipses-wrapped layout="compact" />

## Input Variant

Use `DfPaginationInput` when users need to jump directly to one of many pages. It uses the same `page` model and
collection inputs as the numbered variant.

<df-demo-pagination-input-wrapped layout="compact" />

The component commits the typed value and emits `pageChange` only when the input loses focus or the user presses Enter.
It restores invalid text and constrains valid numbers to the available page range.

# Routed Pagination

## Numbered Links Variant

Use `DfPaginationRouted` when each page must have a shareable URL. Define `pageRoute` to return the route and query
parameters for every page.  
There is no `page` input; the pagination updates the active page using the router.  
To update the paginated content, the parent can either listen to the router state (using [withComponentInputBinding](https://angular.dev/api/router/withComponentInputBinding), [data resolvers](https://angular.dev/guide/routing/data-resolvers), or [ActivatedRoute](https://angular.dev/api/router/ActivatedRoute)) or listen to `pageChange` events.

The following example binds the `page` query parameter to an input with `withComponentInputBinding()`,
then uses that input to request the corresponding [DummyJSON user](https://dummyjson.com/) result page through `httpResource`.

<df-demo-pagination-routed-wrapped layout="compact" url="/demos/pagination-routed" height="620" />

## Input Variant

Use `DfPaginationRoutedInput` when routed content has enough pages that direct page entry is more practical than numbered
links. It combines the input variant's blur and Enter commit behavior with route synchronization.  
Open the following example with the button **Open in a new tab** to observe the URL synchronization.

<df-demo-pagination-routed-input-wrapped layout="compact" url="/demos/pagination-routed-input?page=1" height="500" />

# States and Sizes

All pagination variants support `sm`, `md`, and `lg` sizes through the `size` input. The default is `md`. Use one size
consistently within the surrounding interface. Set `disabled` on any variant to prevent interaction and expose its
disabled state.

`DfPaginationInput` and `DfPaginationRoutedInput` also support `readonly`. This prevents page entry and makes their
navigation controls unavailable without marking the whole pagination component as disabled.

<df-demo-pagination-states-sizes-wrapped layout="compact" url="/demos/pagination-states-sizes?page=5" height="360" />
