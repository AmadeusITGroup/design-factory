# Card migration guide

Run `ng generate @design-factory/angular:migrate-card --project <project>` to migrate supported Card markup.
Use `--scan` to count legacy card hosts and containers without changing files.

## Classification

| Category    | Schematic behavior                                       | AI behavior                                                                    |
| ----------- | -------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Schematic   | Convert mechanical structure and add `card.review`       | Verify the conversion and resolve the review TODO                              |
| TODO and AI | Add a targeted TODO; preserve the complete Card subtree  | Inspect full templates and component source, then migrate when intent is clear |
| Human only  | Add a `[human]` TODO; preserve the complete Card subtree | Leave the marker and the entire associated subtree unchanged                   |

Human-only decisions take priority over AI tasks. A card group or nested-card subtree is processed atomically:
an unsupported descendant prevents partial conversion of its parent. Unrelated sibling cards can still migrate.
Do not use scanner snippets as complete templates: exported content may be truncated.

The human-only Card rule is stricter than the shared AI prompt's permission to improve code around human markers.
Do not edit inside a Card subtree marked `[human]`, even when part of it looks mechanical.

## Legacy API and new API

Legacy cards use CSS classes from `@design-factory/design-factory` and, for selection, `DfAdvancedCardModule` or
`DfManageCardSelectionDirective` with `[dfManageCardSelected]`.

Import standalone parts from `@design-factory/angular/card`.

| Legacy                                       | Deterministic mapping                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `div.card`                                   | `df-card` / `DfCard`                                                                       |
| `div.card-body`                              | `df-card-body` / `DfCardBody`                                                              |
| `div.card.card-body`                         | `df-card` holding a `df-card-body` that keeps the original content                         |
| `.card-title`                                | Wrap the original element in `df-card-header` / `DfCardHeader`; keep its heading semantics |
| `.card-subtitle` right after the title       | Wrap it in `df-card-subtitle` / `DfCardSubtitle` inside the same header                    |
| Title leading a `.card-body`                 | Lift the header out of the body so it sits before it, as a sibling                         |
| Bare `.card-body` holding only the title     | Replace the body with the header instead of leaving an empty `df-card-body`                |
| `div.card-header` holding text or headings   | `df-card-header` in place, keeping its classes; adds `card.header-background`              |
| `.card-text`                                 | Keep the original content and remove the legacy class                                      |
| `img.card-img`, `img.card-img-top` in a card | Keep the image and its attributes; add `dfCardMedia` / `DfCardMedia`                       |
| `.card.border-0`                             | `borderless`                                                                               |
| Simple `div.card-group`, incl. `*ngFor`      | `df-card-group` / `DfCardGroup`                                                            |
| Simple `button.card`                         | Keep the native button and add `dfCardButton` / `DfCardButton`                             |
| Simple `a.card`                              | Keep the native anchor and add `dfCardLink` / `DfCardLink`                                 |

The Angular card is made of sibling sections: `dfCardMedia`, `df-card-header`, `df-card-body` and `df-card-actions`
are direct children of the card. Static cards preserve content order and independent interactive descendants.
Unrelated classes, ARIA attributes, IDs, events and test selectors remain in place. Class bindings that only toggle
unrelated literal classes (`[class.active]`, `[ngClass]="{ dense: compact }"`, `cond ? 'a' : 'b'`) stay on the new host,
as do `bg-white` and `bg-transparent`. `formGroup`, `formGroupName`, `formArrayName`, `ngbScrollSpyFragment`, `qa-id`
and `name` keep working on an Angular host, so they do not block the conversion. Custom CSS depending on old
classes or native tag selectors still needs human review.

Clickable cards keep their native `button` or `a`, so router directives, form attributes, `type`, key handlers and
`$event.currentTarget` keep working. The conversion requires phrasing content (a `div.card-body` holding phrasing
content is allowed) and no independent nested controls. It removes `btn` and `btn-outline-primary`. `DfCardButton`
defaults the native type to `button`, so the schematic drops a redundant `type="button"` and adds `type="submit"` to an
untyped button inside a `form` of the same template. An untyped button submitting a form from a parent template is
not detected. A template reference on the host now resolves to the component instance, so that case is left to AI.

Choice cards are AI-assisted. Use `DfCardCheckbox [(checked)]` for independent boolean choices, or
`DfCardRadioGroup [(value)]` with `DfCardRadio value` for a shared choice. Preserve form binding behavior and disabled
state. Native inputs must not remain nested in Angular choice cards. A visible indicator requires `DfCardHeader`.
The header supplies the choice name; without it, supply an existing supported accessible name, never a guessed label.
`DfCardCaption` supplies an optional description. A choice group does not lay out its cards: to keep a legacy
joined layout, put a `df-card-group` inside the choice group, around the choice cards.

## Schematic review

### `card.review`

The subtree was migrated mechanically. Check spacing, images, preserved heading levels, custom class dependencies and
accessible names before removing the TODO.

### `card.header-background`

A legacy `.card-header` became `df-card-header`. The legacy header was a grey band with a divider below it; the Angular
header has no band and renders on the white card background. This is an intended design change, reported for the
human reviewer. AI must not restore the band with custom CSS; leave the TODO for a human to acknowledge.

## TODO and AI

These TODOs preserve markup until the second pass. If intent remains ambiguous, leave them unresolved.

### `card.selection`

Raised for `[dfManageCardSelected]`, a static or bound `df-card-selected` class and `label.card` hosts.
Read the complete selection logic, native radio/checkbox form bindings and grouping. Select the matching Angular choice
API and preserve events, selected values and accessible names. Selection can also be visual-only; do not invent form
behavior. Keep legacy imports while unresolved uses remain.

### `card.dynamic-classes`

A class binding can add or remove a Card class (`card`, its parts, `border-0`, `bg-*`, `btn*`, `df-card-selected`), or
its value is not a literal: a variable, a method call or an interpolation.
Resolve `[class]`, `[ngClass]`, interpolated classes and individual class bindings using component source.
Map clear border state to `borderless`, preserve unrelated class logic, and leave ambiguous expressions unresolved.

### `card.interactive-container`

Inspect click and keyboard handlers, role, focusability and delegated interaction. Decide whether the existing behavior
describes an action, a choice or a static container. Do not infer a choice from selected-looking CSS alone.

### `card.button-content`

Convert block or projected button content to valid phrasing content when semantics are clear.
Do not discard heading meaning or place independent controls inside the new native button.

### `card.actions`

Use `DfCardActions` (`df-card-actions`) for independent links or buttons in a static card, as the last section after
the body. Preserve content order, destinations and handlers. Do not put actions inside clickable or choice cards.

### `card.header-content`

A legacy `.card-header` holds controls or block content, or does not sit directly in its card. Put the title in
`df-card-header` as a direct child of the card and independent controls in `df-card-actions`, keeping their order and
behavior. The Angular header has no grey band: keep the `card.header-background` note for the human reviewer.

### `card.part-host`

The body or media uses a nonstandard host, a title or subtitle has a structural directive, or a part sits where the
sibling-section layout cannot be derived: a title after other body content, a subtitle not directly after a title,
two titles in one card, an image inside the body, or a body holding only the title but carrying its own classes,
attributes or bindings. Header and media must become direct children of the card.
Preserve native semantics and conditional rendering; a new wrapper outside `*ngIf` would remain visible when its
content is absent. Moving a title ahead of earlier content changes reading order, so confirm it first.

### `card.host-contract`

Inspect native property bindings, template references, attached directives and event targets on a `div` that becomes
`df-card`, `df-card-header` or `df-card-body`. `ngbCollapse` is flagged on purpose: the Angular body's `display: flex`
can override Bootstrap's collapsed `display: none`. On a clickable card only a template reference is flagged: it now resolves to the
`DfCardButton` or `DfCardLink` instance, not the native element.

### `card.combined-structure`

A single element carries multiple structural classes that the schematic cannot split (`card card-body` is split
automatically). Split it only after checking spacing, projection and semantics.

### `card.expandable`

A `.df-accordion-card` is a hand-built accordion. Migrate it to `df-accordion` when possible: each `.card` becomes a
`df-accordion-item`, or `df-accordion-item-interactive` when the header holds controls besides the toggle. The header
title goes in `dfAccordionItemTitle`, other header controls in `dfAccordionItemInteractiveSection` and the collapsed
content in `dfAccordionItemBody`. Drop the toggle button and its icon classes; the accordion renders its own. Map the
collapse state to `[expanded]` and `(expandedChange)`, set `[closeOthers]="false"` so items stay independent, and
`[itemDestroyOnHide]="false"` because `ngbCollapse` kept the body in the DOM. Use `arrowPosition="end"` when the toggle
sat after the title. Leave the TODO when the toggle runs extra logic or the state cannot be bound.

### `card.indirect-component-imports`

The shared import pass could not safely update the Angular scope. Inspect the indirect import expression and add the
required standalone Card parts. Shared or computed scopes must remain unresolved when their ownership is unclear.

## Human only

Leave these markers and their associated Card subtrees unchanged during AI migration.

### `card.unsupported-layout`

`.card-deck` has no supported direct equivalent.

### `card.unsupported-presentation`

`.card-header-end`, footers, bottom images, overlays and background variants other than `bg-white` and
`bg-transparent` need a design decision. That includes a colored `.card-header`, such as `bg-primary`.

### `card.custom-host`

An `article` or custom-component host may own semantics, inputs, outputs or selection behavior that must not be replaced.

### `card.nested-interactions`

A button card contains independent links, buttons or other interactive controls. A human must choose the resulting
interaction structure instead of moving or deleting controls mechanically.

### `card.group-layout`

The group contains non-card wrappers or selection behavior. Confirm the desired layout before using `DfCardGroup`.
A joined group of choice cards is supported: `DfCardCheckboxGroup` or `DfCardRadioGroup` around a `DfCardGroup` that
holds the `df-card-checkbox` or `df-card-radio` cards.

### `card.unsupported-button-style`

The card has button styling beyond the supported primary outline pattern. Choose the appearance explicitly.

### `card.style`

The style pass only marks legacy selectors; it never renames selectors or changes declarations.
AI must not investigate or modify these TODOs or any stylesheets.
For manual review, `.card` becomes `.df-card`, `.card-body` becomes `.df-card-body`, `.card-title` maps to
`df-card-header`, image classes map to `.df-card-media`, and `.card-group` becomes `.df-card-group`.
There is no universal mapping for selected-state classes, top bands, decks or expandable cards.

## Imports and validation

The schematic adds only the standalone parts required by actual conversions, in component or declaring NgModule scopes.
It preserves legacy selection imports because selection is left for the AI pass. Remove legacy imports only after
checking all remaining usages and source references.

After the AI pass, check rendered structure, form state, disabled behavior, keyboard navigation, accessible names and
custom CSS dependencies. Use the client's narrowest existing typecheck and component tests.
