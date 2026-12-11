# Label and Basic Input Migration Guide

Run `ng generate @design-factory/angular:migrate-input --project=<project>` to migrate labels, basic textual and numeric
inputs, textareas and associated hints together, including supported input groups. Use `--scan` for a read-only inventory or `--all` for every
buildable project.

Use this guide with the working tree and `git diff` after the deterministic pass. Do not remove review TODOs until
the migrated behavior and layout have been verified.

## Legacy API

Legacy inputs and labels are native elements styled with Bootstrap/DF CSS:

```html
<div class="form-group mb-5">
  <label class="form-label" for="username">Username</label>
  <input class="form-control form-control-sm" id="username" formControlName="username" />
</div>
```

Applications also use horizontal grids, native element references, custom validation, input groups, prefixed IDs,
floating labels, and custom control/value-accessor directives. These are not interchangeable with a basic field.

## New API

```ts
import { DfInput, DfNumberInput, DfTextArea } from '@design-factory/angular/input';
import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
```

```html
<df-form-field class="mb-5">
  <df-label>Username</df-label>
  <input dfInput dfSize="sm" id="username" formControlName="username" />
</df-form-field>
```

`DfInput` supports textual native types and `type="number"` with a string model; `DfTextArea` supplies the equivalent
multiline control. Both use a string `value` model. `DfNumberInput` uses `number | null`, with `null` for empty input.
Keep existing Reactive Forms, template-driven
Forms, or Signal Forms bindings; migration does not require adopting Signal Forms. Unlike the checkbox migration,
there is no reason to remove native `name`, `ngModelOptions`, or native input/change/blur handlers.

`DfLabel` renders a native `<label>` inside its host. `id` applies to that inner label. Inside a new or simple existing
`DfFormField`, omit a migrated label's redundant `for` attribute/binding when the field can infer the same control.
Keep the input's ID. Standalone associations and ambiguous field layouts retain their explicit `for`; `[attr.for]`
becomes `[for]` when retained. Inside `DfFormField`, required state and label sizing can also be inferred from the
control. A standalone label associated by a string ID does not infer those states.

## Deterministic Schematic Changes

- Add `dfInput` to eligible native `input.form-control` elements, including an omitted `type`.
- Choose `dfNumberInput` or string-valued `dfInput` for supported `type="number"` controls as described below.
- Add `dfTextArea` to eligible native `textarea.form-control` elements, retaining native rows, columns, wrapping,
  resize styles, forms bindings and events. Map initial text content to `value` as described below.
- Skip the contents of `ngbPaginationPages` templates entirely, including nested controls, labels and groups.
  These belong to the pagination migration: do not count them as input usages or add imports or TODO comments.
- Skip `input[ngbDatepicker]` and any legacy input group containing it. Also skip `dfDatepickerRange` hosts and
  their entire contents, including labels, hints, textareas and nested groups. These belong to a future datepicker
  migration: leave them unchanged without usage counts, imports or TODO comments. Ordinary controls elsewhere in
  a datepicker template remain eligible; this is not a folder-wide exclusion.
- Remove `form-control` and map `form-control-sm` / `form-control-lg` to `dfSize`.
- Preserve native attributes, custom layout classes, names, event handlers, forms bindings, and translation metadata.
- Normalize a native `[readOnly]` property binding to the component's `[readonly]` input.
- Migrate otherwise eligible inputs even when they have template references. Preserve references and their consumers,
  adding `input.native-reference` for AI follow-up when an unqualified reference now resolves to `DfInput`,
  `DfNumberInput` or `DfTextArea`.
- Convert safe native labels with a non-empty string `for` association to `df-label`, remove legacy label classes
  except the retained horizontal-layout classes described below,
  and map `col-form-label-sm` / `col-form-label-lg` to the label's `size`. The target need not be visible in the
  template or use `dfInput`; retain static, interpolated and bound associations.
- Leave labels with `visually-hidden` unchanged, without label TODOs or imports. Their controls can still migrate,
  but do not introduce a form field around a native hidden label.
- Add `mb-3` to migrated labels originally using `form-label` only when this migration does not introduce an enclosing
  `df-form-field`. Do not add that margin when creating a field, but preserve any existing `mb-3`.
- Add `d-inline-block` to migrated labels without `form-label`, including `col-form-label` labels, whether standalone
  or wrapped in a new field. Preserve other custom classes and do not duplicate the added utility classes.
- Keep `col-form-label`, `col-form-label-sm` and `col-form-label-lg` on migrated labels unless this migration creates
  an enclosing `df-form-field`. Retained classes receive an `input.label-layout` human TODO advising a layout change.
  Continue mapping size variants to `size`; preserve the classes even inside an already-existing form field.
- Remove redundant `for`, `[for]`, or `[attr.for]` (and associated `i18n-for` metadata) from migrated labels when a
  new or unambiguous existing form field supplies the matching input association, including supported input groups.
  Keep standalone label associations and explicitly authored new labels unchanged.
- Replace a simple `span.mandatory-indicator` containing only `*` with the label's `required` input.
- Move a single direct, empty information icon using text-only `ngbTooltip` or `dfTooltip` into the label's
  `infoTooltip` input. Preserve tooltip text and translation metadata, remove the custom icon, and add
  `input.info-aria-label` to fill the accessible name. See the information tooltip rules below.
- Replace a plain `div` containing only the matching label followed by one migrated input with `df-form-field`.
  Also support trailing simple, associated help text as described below. Preserve wrapper attributes and layout
  classes other than `form-group` and mapped form-size markers. Keep horizontal grids and more complex containers
  unchanged; the label and input may still migrate independently.
- Migrate supported input groups and their addons as described below. A simple label-then-group container may also
  become a `df-form-field`.
- Carry static `form-sm` / `form-lg` ancestry into component size inputs as described below.
- Add required imports to standalone components or their declaring NgModules.
- Count individual legacy label/control, hint and input-group nodes in scan mode, including review-only candidates.

Existing new groups, checkbox/radio/button labels, labels targeting specialized native input types such as file
inputs, and non-input uses of `form-control` are not rewritten.

## Standalone Labels

Labels can migrate independently of their controls. For example, portal badges/select demos expose their inner
input ID through `ng-select`'s `labelForId`, rather than a native input in the template:

```html
<df-label class="mb-3" for="tags">Tags</df-label> <ng-select labelForId="tags" [items]="items" [multiple]="true" />
```

Keep the string association, all select inputs, model bindings, badge templates and remove actions. Do not introduce
a form field or migrate the select itself. Carry inherited `form-sm` / `form-lg` sizing onto the standalone label.
Likewise, a safe label may migrate even when its native input still needs review. Labels inside an existing
`df-form-field` require a known migrated control in that field because the label also inherits control state.

## Label Information Tooltips

An empty `span` or `i` information icon (`fa-info-circle`, `fa-circle-info`, `fa-info` or `icon-info`) directly inside
a label can become `df-label`'s built-in information tooltip:

```html
<!-- TODO(df-migration input.info-aria-label): Fill the df-label infoAriaLabel input with a meaningful accessible name for the information tooltip icon, and translate it when needed. -->
<df-label
  for="item-select"
  class="d-inline-block"
  required
  infoTooltip="Select where you want to make this app available for administration"
>
  Available to
</df-label>
```

Support static tooltip text, interpolated text, and bound string literals for either `ngbTooltip` or `dfTooltip`.
Rename `i18n-ngbTooltip` / `i18n-dfTooltip` to `i18n-infoTooltip`. Keep the label content, association, sizing and
required-indicator rules; `DfLabel` supplies the new icon so no separate tooltip import is required for it.

Leave template references and other bound expressions for review rather than guessing whether their value is text or
a `TemplateRef`. Also leave multiple, conditional or nested icons, nonempty icons, native references/events and custom
tooltip options/directives unchanged with a label-level reason. `infoTooltip` cannot preserve custom placement,
triggers, disabled state or application callbacks by itself.

## Numeric Inputs

Keep the original `type="number"` explicitly: `DfNumberInput` defaults to `type="text"`. Preserve native `min`, `max`,
`step`, required/readonly/disabled state, names, sizing and events rather than inventing numeric constraints or parsers.

- Use `DfNumberInput` for otherwise eligible numeric inputs without a value binding, including the portal's Age
  example. Also use it with classic `ngModel`, `[formControl]` and `formControlName`: native number inputs already
  use Angular's numeric value accessor with these APIs. Keep the original form binding and null/empty handling.
- Use `DfNumberInput` for explicit number literals, signed number literals or `null` in `[value]`.
- Use `DfInput type="number"` for static `value`, value interpolation or string literals in `[value]`. Keep the exact
  string, including leading zeroes, formatting and large identifiers; do not parse it into a JavaScript number.
- Leave other `[value]` expressions and Signal Forms `[formField]` bindings for review. Their numeric versus string
  type cannot be established from the template alone. Inspect the source model, including initial values, resets
  and nullability; do not infer types from names such as `amount`, `code` or `number`.
- Preserve custom numeric directives/formatters, competing value/form sources and explicit validation state with
  specific review reasons. ACRS's `integerInput` groups and Reef's externally validated price filters need their
  actual behavior checked, not just a numeric component attribute.

Supported single-control groups can contain `DfNumberInput`: it shares the input host used by `DfInputGroup`.
Labels, hints and static form sizes migrate with the same rules as textual controls. Numeric references receive
the corresponding `DfNumberInput` review note. Do not apply a string-only `.set('')` clear recipe to a numeric input;
retain the button/handler for review of numeric `null` resets and custom side effects.

`DfNumberInput` supports only `numeric` or `decimal` inputmode. Retain those static or literal-bound values; leave
other values, dynamic expressions and `[attr.inputmode]` bindings for review rather than silently overriding them.
Already-authored `dfInput type="number"` controls are not reclassified.

## Help Text

A plain label/control wrapper may include trailing `span.form-text`, `div.form-text`, `small.form-text` or
`p.form-text` hints. Convert these to
`df-hint` only when each hint has a unique, static ID listed in the control's static `aria-describedby`, with plain
text or interpolation content and no directives, bindings, listeners or references on its host.
Hint IDs must be the trailing descriptions in hint order, so the new field preserves the accessible description order.

```html
<df-form-field class="mb-5">
  <df-label>Last name</df-label>
  <input dfInput id="last-name" />
  <df-hint id="last-name-help">Your last name must be 8-20 characters.</df-hint>
</df-form-field>
```

Import `DfHint` from `@design-factory/angular/form-field`. Preserve hint IDs, translations and custom classes;
remove `form-text`. The field supplies the hint IDs to the control, so remove only those IDs from its explicit
`aria-describedby`, retaining unrelated descriptions such as an addon prefix or external policy text.

The same associated hints can migrate outside a field, including root-level and inline help in the portal's
`inputs-deprecated/help` demo. Keep the existing layout and explicit `aria-describedby` unchanged; standalone
`df-hint` does not automatically wire itself to a control. Hints must be direct siblings of the control or its
supported input group. No suffix-order restriction is needed when explicit description wiring is retained.
This also works when the control already uses `dfInput`, `dfTextArea` or `dfNumberInput`.

Inside a simple existing `df-form-field`, migrate trailing associated hints and remove their explicit description
IDs just as for newly introduced fields. Existing fields with other feedback or ambiguous content remain unchanged
rather than guessing how automatic descriptions would be ordered.

Do not introduce a field solely to capture help text from a larger form or horizontal/inline layout. Unassociated,
conditional, interactive, behaviorful or dynamically identified hints remain native, with their description wiring intact.
This does not convert validation feedback to `df-error`.

## Textareas

Use the same schematic for native `textarea.form-control` and single-line inputs. Import `DfTextArea` from
`@design-factory/angular/input` and add `dfTextArea`, not `dfInput`. Preserve `rows`, `cols`, `wrap`, placeholders,
native events, disabled/readonly state, custom classes and resize styling. Apply the same explicit and inherited
size mappings and label/form-field inference as for single-line controls.

`DfTextArea` owns its `value`; it does not project the original text content. Move plain initial text or interpolation
into a `value` attribute and empty the body, preserving decoded entities, line breaks and the textarea's initial
newline rules. Move content translation metadata from `i18n` to `i18n-value` with the same message ID.

```html
<df-form-field>
  <df-label>Description</df-label>
  <textarea dfTextArea rows="3" readonly value="Readonly multiline"></textarea>
</df-form-field>
```

Keep existing Reactive Forms, template-driven Forms and Signal Forms bindings. Non-empty body content combined
with a value/form binding remains review-only rather than introducing a second value source. Custom directives,
unsupported content, content translated as part of an enclosing message, dynamic/explicit validation state and
conflicting sizing use the existing review policy.
`dfTextArea` cannot be placed inside `df-input-group`; textarea input groups stay atomic and native.

## Inherited Form Sizes

Static, consistent `form-sm` / `form-lg` scopes are mapped to `size="sm"` / `size="lg"` on a newly introduced
`df-form-field`. Its label and control then inherit that size without redundant attributes:

```html
<df-form-field class="mb-5" size="sm">
  <df-label>Employee number</df-label>
  <input dfInput id="employee" />
</df-form-field>
```

If the layout cannot become a form field, migrated labels receive `size` and migrated inputs receive `dfSize`.
The native input's `size` attribute still means character width and is never repurposed. Consistent nested scopes,
table cells, horizontal grids and conditional/repeated controls retain their inherited size.

Supported groups inherit a newly introduced field's size, or receive their own `size` when needed. Converted addon
buttons receive the effective size because `DfButton` does not inherit it from the group.

Remove `form-sm` / `form-lg` only from wrappers actually converted to a field or group. Keep them on outer forms,
grids and other containers: unmigrated selects, checkboxes, feedback and application components may still depend
on the legacy CSS. A size class on `ng-container` does not create a DOM scope, and a class on the input or label
itself is not an ancestor scope.

Existing new-component `size` / `dfSize` inputs and bindings are never overwritten. When an existing field or group
has not itself been converted, newly migrated native controls and labels receive their own inherited-size inputs
instead of changing that container's API.

Leave dynamic size classes, mixed small/large ancestry, and conflicting legacy control/label/group sizes for
review. Do not assume the nearest class or local modifier wins: the old descendant selectors and stylesheet order
can override local size classes. Matching explicit legacy modifiers are still migrated normally.

## Input Groups

A native `div.input-group` with exactly one unconditional direct textual or supported numeric input can become `df-input-group`:

```html
<df-input-group size="sm">
  <df-addon-text dfAddonStart id="search-prefix">Search</df-addon-text>
  <input dfInput [(ngModel)]="query" name="query" aria-describedby="search-prefix" />
  @if (query) {
  <button dfAddonEnd dfButton variant="neutral" appearance="outline" (click)="clearSearch()">Clear</button>
  }
</df-input-group>
```

`dfAddonStart` / `dfAddonEnd` project content outside the bordered input container. `df-addon-text` supplies a
separately bordered text segment. Inline icons instead belong in the default slot beside the input:

```html
<df-input-group>
  <span class="fa-light fa-search"></span>
  <input dfInput type="search" aria-label="Search" />
</df-input-group>
```

Import `DfInputGroup`, `DfAddonText`, and the used `DfAddonStart` / `DfAddonEnd` directives from
`@design-factory/angular/input` only as needed. A group with only inline icons and its input needs neither text-addon
components nor addon directives. Converted addon buttons additionally use `DfButton` from
`@design-factory/angular/button`; the schematic adds these imports.

- Keep icon-only `span`, `div`, or `i` elements native, removing `input-group-text` without adding `dfAddonStart`,
  `dfAddonEnd`, or a `df-addon-text` wrapper. Recognize static Font Awesome / `icon-*` classes and nested icons,
  including `df-icon` and SVG. Preserve visually hidden descriptions.
- Convert actual text or mixed icon/text `span`, `div`, or `i` addons with `input-group-text` to `df-addon-text`.
  Preserve their content, IDs, ARIA, translations, custom classes, and native event handlers.
- Add `dfAddonStart` or `dfAddonEnd` to separately bordered addons according to their position before or after
  the input, never to inline icons.
- Remove plain, single-child `div.input-group-prepend` / `div.input-group-append` wrappers. For supported clear
  recipes, transfer an existing `[class.df-is-empty]` binding to `df-input-clear` for AI review. Otherwise never
  discard a wrapper with an ID, custom class, listener, reference, binding, or directive.
- An otherwise plain icon wrapper with extra static classes, such as a navbar's `text-bg-neutral-alt`, can remain
  as a native wrapper in the default slot. Remove only `input-group-prepend` / `input-group-append`, retaining the
  wrapper and its styling classes while migrating its icon and input. This exception does not unwrap styled text
  or button addons or discard behavioral attributes.
- Convert otherwise plain `button.input-group-text` addons to neutral outline `dfButton` buttons, retaining their
  projected icons/captions and handlers. Remove a static `type="button"` because it is `DfButton`'s default, and
  preserve other explicit button types. When omitted, add `type="submit"` to retain the native default rather than
  adopting `DfButton`'s default `button` type.
- Keep existing Bootstrap `.btn` and DF buttons as they are; only mark their addon position. Other button migration
  remains a separate concern.
- Support direct DF dropdown toggle/menu pairs. Preserve `[dfDropdownToggle]`, menu references, item actions and
  dropdown inputs/outputs; add the same addon-side marker to both toggle and menu. Both must be unconditional
  direct siblings on the same side of the control, with the toggle bound to the menu's reference. Keep existing
  dropdown imports and APIs rather than adding a second button component to the toggle.
- Map `input-group-sm` / `input-group-lg`, or a consistent control size, to group `size`. Converted buttons receive
  the same size. Remove legacy `df-input-withicon`, `prepend`, and `append` from migrated grouped inputs.
- Preserve single-root `@if`, `@for`, and `@switch` addon branches without moving content across a conditional
  boundary. Branches with multiple roots remain for review: Angular cannot reliably project their children into
  named addon slots. Conditional main controls are not migrated because `DfInputGroup` requires its input.
- Support already migrated `dfInput` / `dfNumberInput` controls and eligible unclassed native inputs inside legacy groups.

Recognize trailing close-icon buttons whose click handler only clears a signal with `.set('')`, optionally focuses
the grouped input through its own reference, and optionally prevents the default event. Require an explicit
`type="button"` or `$event.preventDefault()` so replacing the button does not silently remove native form submission.
Convert these to `df-input-clear` in the default slot. Preserve a static visually hidden caption as `aria-label`
and its `i18n` metadata as `i18n-aria-label`.

Retain the original click handler and any transferred visibility binding, with `input.clear-review` for AI follow-up.
The built-in clear component already resets the input, focuses it and handles empty/disabled/readonly state.
Check the source component and its form/model relationship before removing now-redundant code; the retained reset
can otherwise duplicate the built-in reset.

Keep custom callbacks as buttons and add an AI-review suggestion when a close icon indicates a possible clear action.
XPP clearing also calls change/touch callbacks, and TFC clearing dispatches a store action. Do not silently drop these
side effects. Unsupported behavioral wrappers remain review-only.

Groups with multiple controls, ambiguous numeric values, textarea, custom input directives,
validation state, feedback content, custom addon wrappers, unpaired/legacy dropdowns, selects, or ambiguous projection are preserved
with a group-level reason. The group is migrated atomically; eligible siblings are not partially converted.

## TODO Codes

### `input.review`

An automatic conversion needs review of form state, keyboard/native events, value types, spacing, sizing, required
indicators, and accessible names/descriptions. This is a bounded AI-review target, not a `[human]` blocker.

Check selectors in application tests as well as styles: a former direct native label is now inside `df-label`.

### `input.label-layout`

Human review only. `col-form-label` and its size variants were retained on a migrated `df-label` to preserve the
current alignment. Change the surrounding layout to use `df-form-field` or explicit grid/spacing, then remove these
legacy classes after checking alignment and sizing. The schematic removes them without this TODO only when it creates
a new wrapping `df-form-field`. An already-existing form field does not trigger automatic removal.

### `input.info-aria-label`

The custom information icon was replaced by `DfLabel`'s built-in icon. Fill `infoAriaLabel` with a meaningful accessible
name and translate it when needed; do not invent a generic label automatically. This is an AI-review TODO.

### `input.native-reference`

An eligible input or textarea has been migrated despite an unqualified template reference. Its reference name and all consumers
remain intact, but the value changes from `HTMLInputElement` to `DfInput` / `DfNumberInput`, or
`HTMLTextAreaElement` to `DfTextArea`.
This is an AI-review TODO, not a human blocker.
`focus()` remains supported. Native `.blur()`, `.select()`, direct `.value` reads/writes, and TypeScript view queries
need review; native-only template calls may temporarily fail strict compilation until the AI resolves them.
For native-element access, consider an explicit `ElementRef` view query with `read: ElementRef`. Do not invent
component methods or cast away errors. Explicit references such as `#model="ngModel"` retain their directive export.

### `input.clear-review`

A simple clear recipe now uses `df-input-clear` with its original handler and visibility binding retained, or a
custom close-icon button remains a candidate for manual conversion. This is AI follow-up. Verify model synchronization,
custom callbacks, submit behavior, accessibility text and disabled/readonly behavior before simplifying the result.
Never replace a custom clear callback solely because its icon resembles a clear action.

### `input.unsupported-structure` and `input.unsupported-reason`

The original markup is preserved, with a `[human]` marker and a companion diagnostic explaining the actual triggers.
Read the sibling component TypeScript and related directives before resolving either comment. Remove both only after
a behavior-preserving migration.

Review-only cases include:

- **Ambiguous numeric inputs:** verify the source model, reset/empty behavior and inputmode before choosing
  `DfNumberInput` versus string-valued `DfInput`. See the numeric rules above.
- **Textarea content and complex input groups:** review competing initial text/value sources and unsupported content.
  `DfTextArea` cannot be put in `df-input-group`.
  Unsupported groups require reviewing addon slots, wrapper behavior, validation, and clear/reset side effects
  before introducing the new group APIs.
- **Dynamic types/classes and floating labels:** inspect every runtime alternative. Do not assume a generic reusable
  input component only renders supported textual controls.
- **Inherited sizing:** conditional `form-sm` / `form-lg` bindings and conflicting static scopes/modifiers need
  their actual CSS and runtime states checked before choosing a component size.
- **Other custom directives:** typeahead, masks, numeric formatters, and custom value accessors need their
  contracts checked before combining them with `DfInput`.
- **Plaintext and duplicate classes:** `form-control-plaintext` has a distinct rendering contract; it remains
  native. Duplicate `class` attributes also require review rather than silently dropping a second styling hook.
- **Validation:** explicit `is-invalid` / `is-valid` state, including state on ancestors, may represent dirty,
  submitted, cross-field, or server validation. `alwaysShowInvalid` does not replace arbitrary external invalid state.
  Do not blindly change feedback to `df-error`, which has its own visibility and description behavior.
- **Owned attributes:** native `[attr.id]`, `[attr.type]`, boolean attributes, and `[attr.aria-describedby]` may
  conflict with component host bindings. Explicit `aria-invalid` and `aria-required` need the same review.
- **Labels:** missing/empty associations, duplicate target IDs, associations outside an existing form field,
  interactive content, native references/listeners, label ARIA, and conditional/custom mandatory indicators
  require review. Application-rendered target IDs alone do not block a standalone string association.
- **Reef IDs:** `prefixFor` writes to the directive host, not the inner native label. Verify the installed Reef API.
  The application checkout used for these fixtures exposes `PrefixConfigService.getPrefixConfig()`, not the
  `prefixId(...)` method assumed by some other migrations. Never generate an unverified service call.

Keep literal required text such as `(mandatory)` or a bare `*`; the schematic does not infer that it is decorative.
It does not introduce a form-field wrapper around a label with an unrecognized literal star, preventing a second,
automatically inferred indicator. Inside an existing `df-form-field`, such labels are left for review for the same
reason.

### `input.style`

Human review only. A stylesheet targets legacy input/label classes or native label elements. The schematic adds a
comment without rewriting the CSS. Review direct-child selectors, horizontal grids, floating labels, invalid-feedback
visibility, and custom sizes against the new rendered DOM.

| Legacy hook                                    | New target                                                           |
| ---------------------------------------------- | -------------------------------------------------------------------- |
| `.form-control` on a migrated input            | `.df-input`                                                          |
| `.form-control` on a migrated textarea         | `.df-textarea`                                                       |
| `.form-control-sm` / `.form-control-lg`        | The `dfSize` input                                                   |
| Native `label` / `.form-label`                 | `df-label` host or its inner `label.df-label`, depending on the rule |
| `.mandatory-indicator`                         | `.df-label-mandatory-indicator`                                      |
| A simple migrated `.form-group`                | `df-form-field`                                                      |
| `.input-group`                                 | `df-input-group`                                                     |
| `.input-group-prepend` / `.input-group-append` | Unwrapped content; addon directives only for outer segments          |
| `.input-group-text` text addon                 | `df-addon-text`                                                      |
| `.input-group-text` icon-only addon            | Native icon in the default slot, without the legacy class            |
| Supported close-icon clear recipe              | `df-input-clear`, with retained behavior and an AI-review TODO       |
| Associated `.form-text`                        | `df-hint`, retaining explicit description wiring outside fields      |
| Static `.form-sm` / `.form-lg` ancestry        | Field/group `size`, or standalone label `size` / input `dfSize`      |

### `input.indirect-component-imports`

Imports are expressed indirectly. Locate the real imports array and add only the APIs used by the migrated template.
Keep existing Forms imports and any directives still used by unmigrated markup.

## Fixture Provenance

The reduced fixtures represent patterns found in the supplied application checkouts:

- DCS login/activity: reactive controls, omitted types, native events, and i18n.
- DPCT matching rules/user forms: horizontal grids, literal stars, non-input display labels, and custom controls.
- Creation Portal text input: native `blur()` references and conditional clear/search actions.
- Reef address/login: interpolated prefix IDs, required indicators, and conditional validation.
- XPP/Cockpit: search addons, clear actions, numeric ranges, cross-field errors, and NgModule ownership.
- Cytric/TFC: dynamic sizes/types, floating labels, and custom numeric/value-accessor directives.
- ACRS: pseudo-label spans, external invalid state, and native `readOnly` bindings.

The group fixtures additionally reduce these application patterns:

- `group-input.component.ts`: DPCT news search prefixes, Cytric global-search buttons, TFC repeated input-list
  addons and conditional clear buttons. Clear callbacks, form submission, accessible captions, IDs and descriptions
  are preserved. `external-input.component.html` also exercises grouped NgModule imports.
- `skipped-group.component.ts`: Creation Portal native references; Reef/XPP clear-wrapper behavior; ACRS/Cockpit
  external validation; Cytric conditional input/textarea; TFC paired inputs and multi-root conditional actions;
  DCS date-picker references. Datepicker groups stay unchanged without TODOs; other unsafe groups retain targeted
  diagnostics.

The sizing fixtures reduce Reef's payment form/grid and stored-fares table scopes, plus the small filter groups
used by Reef, TFC and ACRS. Conditional sizing is based on Airpulse's `[class.form-sm]` and service-catalog `ngClass`
patterns. DCS's large numeric form and Cytric's large select wrappers remain review-only/out of scope. Textual
counterparts exercise the symmetric large-size mapping, alongside nested scopes and existing new-component sizes.

The portal fixtures are reduced from the demos embedded by `portal-app/pages/components/input-deprecated/examples.md`
and other portal pages. Their source templates live under `projects/portal/demos/src`:

- `portal-input.component.ts`: `inputs-deprecated/basic`, `disabled`, `readonly`, `mandatory` and `help`, plus
  `form-deprecated/layout` and `sizing`. Help wrappers also exercise multiple hints and retained external/addon
  descriptions; inline help and horizontal grids keep their native layout.
- `portal-dropdown.component.ts`: the leading/trailing DF dropdown examples from `inputs-deprecated/input-group`,
  cross-checked against the new composition in `input/group`. Menu references, projected items and actions survive.
- `portal-skipped.component.ts`: `inputs-deprecated/readonly` duplicate-class/plaintext controls, `withicon` native
  clear/focus references, `disabled` datepicker directives, `input-group`/`badges` ng-select controls, `validation`
  explicit feedback, and the basic file input. These remain unchanged with review diagnostics where applicable.
