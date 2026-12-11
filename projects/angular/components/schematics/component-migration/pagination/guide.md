# Pagination Migration Guide

Use this guide with the application's current diff after running `migrate-pagination`. The schematic handles
deterministic changes and leaves `TODO(df-migration ...)` comments for the second pass.

## Legacy and New API

Legacy pagination uses `NgbPagination`, `NgbPaginationModule`, and `ngbPagination*` template directives from
`@ng-bootstrap/ng-bootstrap` or `@ng-bootstrap/ng-bootstrap/pagination`.

Import the new standalone components from `@design-factory/angular/pagination`:

| Component           | Selector              | Purpose                                 |
| ------------------- | --------------------- | --------------------------------------- |
| `DfPagination`      | `df-pagination`       | Numbered buttons for in-place selection |
| `DfPaginationInput` | `df-pagination-input` | Direct page-number entry                |

This migration targets only these two components. It does not introduce routed variants or infer application routing.

```html
<df-pagination
  aria-label="Search result pages"
  [collectionSize]="total"
  [pageSize]="pageSize"
  [(page)]="page"
  (pageChange)="loadPage($event)"
  [boundaryLinks]="true"
  [disabled]="loading"
  size="sm"
/>
```

`collectionSize` and `aria-label` are required. The defaults are `page = 1`, `pageSize = 10`,
`boundaryLinks = false`, `disabled = false`, and `size = 'md'`. `page` is a number input signal, not a writable model;
the separate `pageChange` output supports two-way template binding to application state.

## Deterministic Changes

- Rename empty `ngb-pagination` elements to `df-pagination`, retaining compatible inputs, outputs, structural
  directives, host metadata, unrelated classes, and comments.
- Convert numeric static `page` attributes to number bindings.
- Convert `[attr.aria-label]` to `[aria-label]`, so it satisfies the required component input.
- Add `aria-label="Pagination"` when missing and mark its contextual naming/localization for human review.
- Preserve `collectionSize`, which was already required by `ngb-pagination`; do not add a default when it is omitted.
- Remove `maxSize`, `rotate`, `ellipses`, and `directionLinks`, recording their original source in a review TODO.
  DF exposes none of those inputs. It always displays previous/next controls, and numbered variants use a fixed
  seven-position range with ellipses.
- Remove static `with-boundary-links` and `df-custom-pages` host classes, their individual class bindings, and
  their tokens in literal `[ngClass]` maps, preserving unrelated entries. Remove the binding if its map becomes empty.
  Do not rewrite arbitrary `[class]` or nonliteral `[ngClass]` expressions.
- Replace `#pagination="ngbPagination"` with `#pagination`.
- Convert recognized `ngbPaginationPages` input templates to `df-pagination-input`. Preserve prefix/suffix labels,
  translation pipes and supported translation directives, the internal input ID, and applicable disabled/readonly
  bindings. Native static disabled/readonly attributes set the corresponding boolean inputs to true regardless of their text value.
  Internal `[attr.disabled]`/`[attr.readonly]` bindings become component inputs testing whether the value is non-null,
  preserving native attribute-presence semantics. Generated component helpers adapt dynamic suffix labels and replace
  template-context page counts.
- Add the matching `DfPagination`/`DfPaginationInput` to standalone component or declaring NgModule imports. Remove legacy pagination imports only
  when no remaining template, scope, shared import array, export, or TypeScript reference needs them.
- Migrate resolved `NgbPagination` query tokens and types to the matching DF variant and rename instance
  `selectPage(page)` calls to `select(page)`, including explicit query `read` tokens.
  Unique migrated template references receive the same method rename in bindings, `@let` declarations, and control-flow expressions.
  Ambiguous queries, shared values, exports, and other instance member usage remain second-pass concerns.

Single-input page templates can migrate even without explicit labels, inside conditional wrappers, or with Angular
`i18n` labels. Static prefix localization becomes `i18n-inputPrefixLabel`. Review TODOs record conditional variant
selection and suffix localization that still require application-specific adaptation; these do not prevent conversion.

Unrecognized custom templates remain `ngb-pagination`, with legacy imports intact. Non-input projected content,
conflicting host/input IDs, custom form bindings (including static `formControlName` and signal-form `formField`),
unsupported wrapper/label bindings or directives, and ambiguous structures are not silently deleted.

## TODO Codes

Verify every TODO before removing it. Preserve `[human]` TODOs until a human has reviewed their concern.
Do not change the DF component implementation to resolve application migration issues.

### `pagination.review`

Check page selection and two-way binding, disabled and boundary controls, empty collections, layout, and page range.
DF's page count has a minimum of one even for an empty collection. `pageChange` is synchronous, unlike ng-bootstrap's
asynchronous emitter; verify handler ordering when both `[(page)]` and `(pageChange)` are present.
Inspect bound `[class]`/`[ngClass]` expressions for legacy `with-boundary-links` or `df-custom-pages` tokens and
remove only those tokens, preserving unrelated classes and dynamic behavior. A preserved nonnumeric static `page`
value must be resolved before migrating that element.

An imports-property TODO means the component uses an indirect imports expression. Add the required standalone DF
component to the actual shared array/expression after inspecting its consumers. Keep broad `NgbModule` or legacy DF
modules if other legacy components still depend on them.

### `pagination.aria-label`

Replace the generated `"Pagination"` accessible name with a contextual localized label. For a dynamic legacy
`[attr.aria-label]`, keep the converted `[aria-label]` binding non-null because the input requires a string.
`aria-labelledby` alone does not satisfy the required `aria-label` input.

### `pagination.page-range`

The comment records each removed attribute/binding.
`maxSize`, `rotate`, and `ellipses` have no Angular equivalents, and `directionLinks = false` cannot be preserved.
DF's numbered range always includes boundary pages and ellipses as needed. This is not a one-to-one replacement
for ng-bootstrap's default unbounded page range or its configurable rotating window.

This is intentional DF behavior, not a missing API. Do not invent replacement inputs.

### `pagination.input-template`

A recognized page-entry template became `DfPaginationInput`. Built-in numeric validation and blur/Enter selection
replace the old input/filtering code; the original host `(pageChange)` handler remains unchanged.

The internal input `id` becomes the DF component's `id` input, including bound IDs. DF applies it to its internal
input, not its host. Distinct host and input IDs cannot both be transferred automatically.

Translated labels remain Angular expressions, including the application's existing pipes. When needed, the schematic
adds uniquely named protected helpers to each component owning the template: one calculates the page count and one
adapts a page-count-independent suffix string to the callback API. Shared external templates receive helpers in every
owner. A single interpolated label expression becomes a direct string-valued binding without source-formatting whitespace.
Other labels discard surrounding formatting whitespace and collapse literal whitespace to single spaces, preserving
spaces between words and interpolated values. Whitespace inside dynamic expressions or their returned strings is unchanged.
HTML entities in expressions are decoded once, preserving operators and string values without truncation or double escaping.
Generated string literals use single quotes, or double quotes when the text contains apostrophes to avoid introducing
quote escapes into inline TypeScript templates. Empty literal segments are omitted, and a property read matching the
numeric `collectionSize` binding does not need an interpolation null guard.

Review recorded removed handlers for application side effects, extra event/element arguments, and calls made when the
page did not change. Move required effects into application state or `(pageChange)` explicitly. Arbitrary internal-input
attributes are intentionally unsupported; update QA selectors to the retained ID or accessible roles/names.
Confirm empty-collection visibility and translated labels. Remove obsolete application handlers only after checking
all callers; application-owned `selectPage` wrappers are not renamed automatically.

### `pagination.input-labels`

The legacy pagination was preserved because its custom suffix depends on the template page count. In particular,
`{{ 'KEY' | translate: { totalNumberOfPages: pages.length } }}` cannot be moved faithfully into a callback merely by
evaluating the pipe in the outer template and returning that string.

Implement `inputSuffixLabel` as a callback that uses its supplied `pageCount`. Inspect the application's actual
translation pipe/service before moving translation into TypeScript; do not assume a service from the pipe name.
Retain the original translation key, parameters, and language-change behavior. The TODO records the original suffix.
Migrate the prefix expression directly to `inputPrefixLabel`, then remove the preserved template/imports only after
the suffix callback is correct. Do not replace the callback's page count with an independently calculated snapshot.

### `pagination.custom-template`

The entire legacy pagination was preserved. **Prefer migrating to `df-pagination-input` whenever `ngbPaginationPages`
contains one input.** Inspect the full template and handlers, adapt the remaining concerns, and complete the replacement;
do not leave `ngb-pagination` merely because analytics, localization, or conditions need review.

- Ambiguous page-entry templates require an explicit `DfPaginationInput` replacement.
- When a condition selects a page-entry template only for some page sizes, use `df-pagination-input` in that branch
  and `df-pagination` otherwise. Do not accidentally hide the entire control in the other branch.
- Transfer static prefix `i18n` metadata to `i18n-inputPrefixLabel`; implement localized suffix callbacks using
  the supplied page count, preserving original message IDs and placeholders.
- Custom form bindings and wrapper/label behavior, such as `[hidden]` or application directives, require manual migration.
- Inspect bespoke current-page summaries, clickable previous/next labels, and conditional end markers separately.
- Direction/number/ellipsis templates have no projection equivalent. DF owns the controls and their icons.

For a page-entry replacement:

```html
<df-pagination-input
  aria-label="Search result pages"
  [collectionSize]="total"
  [pageSize]="pageSize"
  [(page)]="page"
  [boundaryLinks]="true"
  [inputPrefixLabel]="pageLabel"
  [inputSuffixLabel]="pageCountLabel"
/>
```

`inputPrefixLabel` is a string. `inputSuffixLabel` is a `(pageCount: number) => string` callback; preserve the
application's translated suffix by supplying that callback from TypeScript or following the generated label-adapter
pattern. The component commits valid typed
values on blur or Enter, clamps out-of-range pages, restores invalid input, and emits only changed pages.

Do not blindly delete input handlers. Preserve server loading, extra event arguments, application-owned validation,
analytics, empty-collection visibility, and other side effects via application state and `(pageChange)` where possible.
Host QA attributes survive; only the supported input `id` is forwarded to DF's internal input.
Update tests to accessible roles/names or supported DF selectors after verifying their meaning.

Do not introduce routed variants in this migration or drop application-owned routing/query-state synchronization.

Remove legacy template directives and unused imports only after the replacement is complete. Keep surrounding item
counts and page-size controls: they are application-owned, not part of the new pagination component.

### `pagination.programmatic-api`

Review `ViewChild`, `ViewChildren`, template references, tests, instance property reads/writes, and `selectPage()`.
Inputs are signals (`pagination.page()`, `pagination.pageSize()`), not mutable instance fields.
The public `select(page: number)` method replaces `selectPage`. Resolved instance calls are migrated automatically;
application-owned methods named `selectPage` remain unchanged.
Do not emit `pagination.pageChange` as a replacement for selection: emitting an event does not update the page input.

Legacy TypeScript references stay unchanged when their target is preserved or ambiguous. Migrate the query's type/token
together with its template, including its `read` option. Unsupported legacy references within a declaration preserve
the whole declaration and its selection calls for manual review. Mixed numbered/input templates need an explicit query target, such as a string template
reference; do not guess a component type.

### `pagination.config`

Human review of `NgbPaginationConfig` is required, including aliased imports. Move compatible behavioral defaults
(`pageSize`, `boundaryLinks`, `disabled`, `size`) to explicit inputs or an application-owned wrapper.
`provideDfPaginationConfig` supplies accessible control/live-region labels only, not behavioral defaults.
Audit omitted inputs against custom legacy defaults; the schematic cannot infer injected runtime configuration.

### `pagination.style`

Human review only. AI must not investigate or change stylesheets to resolve this TODO.

| Legacy selector                              | New hook or action                          |
| -------------------------------------------- | ------------------------------------------- |
| `ngb-pagination`                             | `df-pagination` or chosen variant host      |
| `.pagination`                                | `.df-pagination-list`                       |
| `.page-item`                                 | `.df-pagination-item`                       |
| `.page-link`                                 | `.df-pagination-link`                       |
| `.pagination-sm`, `.pagination-lg`           | Component `size` input                      |
| `.with-boundary-links`                       | Remove; boundary layout is internal         |
| `.df-custom-pages`, `.ngb-custom-pages-item` | Review with the custom-template replacement |
| `.df-custom-pages-input`                     | `.df-pagination-input`, after DOM review    |
| `.df-pagination-secondary-elements`          | Review application-owned count/size layout  |

The new host is a named navigation with internal list roles, not a Bootstrap `<ul>` of `<li>` anchors.
Do not blindly retarget internal styles, active/disabled selectors, or DOM-dependent tests.

## Validation

1. Check remaining `ngb-pagination`, `NgbPagination*`, and migration TODOs; preserved custom templates are expected.
2. Build/typecheck the affected application using the new DF package.
3. Exercise first/middle/last pages, two-way binding, server loading, disabled controls, empty collections, translated
   labels, typed page validation, and programmatic selection.
