# Popover migration guide

This guide is used by AI-assisted migration after the deterministic `migrate-popover` schematic has run. Review every
generated TODO and preserve the user's intended content, interaction, accessibility, and positioning behavior.

## Choosing the destination

Use `dfTooltip` only for plain text content shown on hover. Rich markup, `TemplateRef` content, titles, click/manual
triggers, popover references, context, and outputs use `<df-popover>`. The schematic uses the TypeScript type checker
where possible; undecidable types produce runtime branches and must be reviewed.

Number and boolean text content is stringified for `dfTooltip`; nullable expressions become `null` when falsy. In
legacy popovers, numeric `0` counts as empty content.

Empty or whitespace-only `popoverTitle` values, including a bound empty string, are treated as no title. Numeric
`0` remains empty under the legacy content rules even though other number and boolean text values are stringified.
Nullable and undecidable titles are rendered only when truthy, so they do not create an empty header.

For `popover.undecided-content`, determine the actual type at each call site and remove the unused branch. Two outputs
are possible:

- a hover usage without title gets both `[dfTooltip]` (used for text) and `[dfPopover]` (used for templates): if the
  value is text, retain `dfTooltip`; if it is a `TemplateRef`, retain the `<df-popover>` branch;
- other usages get a single `<df-popover>` whose body or header renders the value with
  `@if (typeof value === 'object') { <ng-container [ngTemplateOutlet]="…" /> } @else { … }`: keep the
  `ngTemplateOutlet` branch for a `TemplateRef` and the text branch for a string.

In both cases, remove the generated `@let` once it is no longer needed. Keep the null/empty branch disabled where it
represents an empty value. Remove `$any(...)` only after the type is known and strict template checking still succeeds.

## Content and templates

`<df-popover>` receives projected content through `<ng-template>`, optionally split between
`<df-popover-header>` and `<df-popover-body>`. The migration inlines a template only when its scope and references are
safe to move. A `popover.template-outlet` TODO means the original template remains in place and is rendered through
`NgTemplateOutlet`; verify that its variables and context still have the intended values.

A single-expression interpolation with only whitespace around it is classified like a bound expression. Interpolations
with static text or multiple expressions remain text, preserving the original interpolation source.

`popover.context` marks legacy `popoverContext` content or an outlet context that needs review. `popover.open-context`
marks `ref.open(argument)`: `DfPopover.open()` does not accept an argument, so move that context into the template or
replace the programmatic flow.

## Trigger, positioning, and appearance

### `popover.review`

For popover output, this TODO says: "This popover was migrated automatically. Verify behavior and visual appearance."
For tooltip output, it says: "This popover was migrated to a tooltip automatically. Verify behavior and visual
appearance. It now also opens on keyboard focus and long press."

Keep or remove this TODO based on review. If no behavior issue is found, remove it.

- `popover.hover-trigger` **[human]**: `dfPopover` has no hover trigger, so this popover now opens on click. Verify and
  adjust the interaction manually.
- `popover.custom-trigger` **[human]**: unsupported static trigger values now open on click because `dfPopover` only
  supports click. Verify and adjust the interaction manually.
- `popover.dynamic-triggers`: the old trigger expression was removed; choose a supported click/hover or custom behavior.
- Static and bound literal trigger, placement, container, auto-close, class, delay, disable, and animation options are
  treated alike. A bound literal placement array is folded into the equivalent placement list.
- Hover text-only content can become `dfTooltip` even with `container` or `autoClose`; those options are removed
  because the tooltip closes on mouseleave or blur. Undecidable hover content keeps a popover fallback.
- With `triggers="manual"`, a same-element no-argument `p.open()` or `p.toggle()` click handler is simplified to the
  default click trigger. Other manual patterns require review.
- `popover.custom-class` **[human]**: unsupported classes were removed and need review. Only `popover-sm` and `popover-lg` map to
  `size`, including when included in a bound string literal; replace remaining classes with supported styling or remove
  them.
- `popover.container`: only `container="body"` is retained. Rebuild other container behavior if it is required.
- `popover.dynamic-placement`: validate the expression against the placements supported by `dfPopover` or `dfTooltip`.
- `popover.auto-close` **[human]**: verify legacy inside/outside click closing behavior manually.
- `popover.open-close-delay` **[human]**: `openDelay` and `closeDelay` have no direct replacement in `DfPopover` or
  `DfTooltip`.
- Element bindings such as `[positionTarget]="field"` move from the trigger to `<df-popover>`. The trigger keeps focus
  and ARIA attributes. DF also treats clicks inside the position target as inside the popover. Choose a narrow
  target such as the field itself. Using `document.body` prevents clicks elsewhere on the page from closing it.
- `popover.position-target` **[human]** flags a removed CSS selector, an unverified expression or a target on content
  migrated to `dfTooltip`.
  For a popover, replace a selector such as `positionTarget="#field"` with a template reference on the element
  (`<div #field>`) and bind `[positionTarget]="field"` on `<df-popover>`. Tooltips position against their host.
- `popover.positioning` flags removed `popperOptions`. Check whether the layout still needs custom positioning.

## Imports, APIs, configuration, and styles

- Legacy popover selectors flagged with `popover.style` **[human]** can usually be mapped as follows:

  | Legacy selector               | Suggested replacement     |
  | ----------------------------- | ------------------------- |
  | `.popover`                    | `.df-popover`             |
  | `ngb-popover-window`          | `df-popover-window`       |
  | `.popover-header`             | `.df-popover-header`      |
  | `.popover-body`               | `.df-popover-body`        |
  | `.popover-sm` / `.popover-lg` | `size="sm"` / `size="lg"` |
  | `.bs-popover-*`               | `placement`               |
  | `.popover-arrow`              | No replacement            |

- `NgbPopover` types and type-based query locators are retyped to `DfPopover`. Its supported members are `open(animated?)`,
  `close(animated?)`, `toggle(animated?)`, and `isOpen()`. The optional argument controls animation. Move values
  previously passed to `open(context)` into variables available to the template. `popover.programmatic-api` marks
  unsupported members or value uses such as `inject(NgbPopover)` for manual migration. A component with an `NgbPopover`
  type-based query keeps its template usages on the popover output so the query still matches.
- `popover.legacy-import`: keep `NgbPopoverModule` only for remaining legacy uses; remove it when none remain. An
  `NgbPopover` in an NgModule `imports`/`exports` array or a `TestBed.configureTestingModule({ imports: [...] })` array
  is retyped to `DfPopover`.
- An `NgbPopover` exported from an NgModule is replaced by `DfPopover`. Add the related anchor, body, header, or tooltip
  imports to modules that import it when their templates need them.
- `popover.config`: migrate `NgbPopoverConfig` defaults manually; no direct configuration replacement is assumed.
- `popover.style` **[human]**: inspect the legacy selectors listed in the TODO. Map size and placement rules to supported
  inputs where possible; remove stale Bootstrap popover window, arrow, header, and body selectors.

## Empty content

`dfPopoverDisabled` is generated when content can be empty and has no title, or when both content and title can be
empty. A known non-empty side prevents an unnecessary disabled check. Preserve the generated null/empty checks
together with any existing disable expression. Do not add extra empty-content disabling to `dfTooltip`.
