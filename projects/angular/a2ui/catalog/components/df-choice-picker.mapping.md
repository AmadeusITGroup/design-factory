# A2UI ChoicePicker (1.0) mapping

Status: DF override.

Renderer: `DfChoicePickerComponent`, using `df-form-field`/`df-label`/`df-error` from
`@design-factory/angular/form-field`, `df-radio-group`/`df-radio` from `@design-factory/angular/radio`,
`df-checkbox-group`/`df-checkbox` from `@design-factory/angular/checkbox` and `df-select`/`df-multi-select`
from `@design-factory/angular/select`.

The default `checkbox` displayStyle delegates to real DF components, always wrapped in a `df-form-field` with
a `df-label` (the radio and checkbox guidelines: "always wrap the group inside a Form Field"):

- `mutuallyExclusive` renders a `df-radio-group` with one `df-radio` per option (single select).
- `multipleSelection` renders a `df-checkbox-group` with one `df-checkbox` per option. DF radio groups are
  single-select only, so checkboxes are the faithful DF multi-select primitive.
- Above 7 options (the radio guideline: a select when the list is longer than 7) the options render as a
  `df-select` (`mutuallyExclusive`) or a `df-multi-select` (`multipleSelection`) instead. The count is the number of
  authored options, not the filtered ones, so typing in the filter never swaps the control. `chips` is not affected.
- A `required` check (`@checks`) sets `required` on the control, which shows the mandatory indicator of the
  `df-label`; the messages of failed checks are shown through `df-error`.

The `chips` displayStyle has no Form Field control to attach to, so it renders a `div` with `role="group"` named by
the visible label, with Design Factory `btn` button classes with `aria-pressed`, all outline: `btn-outline-primary` when selected and `btn-outline-neutral` otherwise (the Button guidelines allow one solid button per view). `df-tag-button` is not used, as it has no selected state or `aria-pressed`. A2UI
`value` is always a `string[]`; single-select writes a one-element array so the contract is
preserved across both variants and display styles.

## Schema extension (DF-specific)

`DfChoicePickerApi` (in `df-choice-picker.component.ts`) extends the upstream `ChoicePicker`
schema with the disabled support the DF radio and checkbox components expose. The extension is
additive and backward-compatible, and the upstream `ChoicePicker` name is preserved:

- group `disabled` — disables the whole picker (`[disabled]` on `df-radio-group`, each
  `df-checkbox`, and each chip button, via the `disabled` input of the group, `df-select` or chip buttons).
- per-option `disabled` — an optional `disabled` field on each `options[]` entry disables that
  one option. The option element stays strict, so any other unknown option key is still
  rejected.

## Prop mapping

| A2UI prop                    | Type                                                 | DF binding                                                                                            | Notes                                                        |
| ---------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `label`                      | string or dynamic value (optional)                   | `df-label` in a `df-form-field` (a plain label above the chips)                                       | Names the group (`aria-labelledby`).                         |
| `options`                    | Array of `{ label, value, disabled? }` (required)    | one `df-radio` / `df-checkbox` / chip button per option; `disabled` disables that option              |                                                              |
| `value`                      | string[] or dynamic value (required)                 | `[value]` on `df-radio-group`, `[checked]` on each `df-checkbox`/chip; `onUpdate` on change           | Always a string array.                                       |
| `variant`                    | `mutuallyExclusive` or `multipleSelection`           | selects `df-radio-group` vs `df-checkbox-group` (or `df-select` vs `df-multi-select` above 7 options) |                                                              |
| `displayStyle`               | `checkbox` or `chips` (optional, default `checkbox`) | switches between DF radio/checkbox and a group of outline `btn` buttons                               |                                                              |
| `disabled`                   | boolean or dynamic value (optional, DF)              | disables the whole group                                                                              | DF extension.                                                |
| `filterable`                 | boolean (optional)                                   | `dfInput` text field above the options                                                                | Hides options whose label lacks the text.                    |
| `@checks`                    | array (optional)                                     | `required` check: `required` on the control; failed checks: `df-error` messages                       | Validity still comes from the A2UI checks.                   |
| `@accessibility.label`       | string or dynamic value                              | `aria-label` on the group (`df-radio-group`, `df-checkbox-group`), `[aria-label]` of `df-select`      | Replaces the `df-label` name (`aria-labelledby` is removed). |
| `@accessibility.description` | string or dynamic value                              | `aria-description` on the group; `[aria-describedby]` of `df-select` to a visually hidden element     | Through `a2uiAccessibilityTarget` or the DF API.             |
| `weight`                     | number                                               | `[style.flex]` on a wrapper `div`                                                                     | Layout flex weight.                                          |

## API-gap: deferred DF features

- `size` (`sm`/`md`/`lg`) on `df-radio-group` — visual-only and cross-cutting across form
  components, with no A2UI vocabulary yet. Deferred.

## Filtering

With `filterable: true` a `dfInput` text field (`aria-label="Filter options"`) renders above the form field (it
cannot sit inside it: the form field attaches to a single control, and the label belongs to the group),
for the radio, checkbox and chips display styles. Typing hides the options whose label does not contain the
text (case-insensitive), as the upstream renderer does. The selected value is kept when an option is filtered out.

## Component variables

No `--a2ui-*` variable affects this component: the radio and checkbox options render through DF
components that style themselves, and the chip buttons use Design Factory button classes from the
global bundle, so the component-level `--a2ui-choicepicker-*` variables are not mapped and no
partial is shipped.

## Validation

Run `npm run test:a2ui` (covers `df-choice-picker.component.spec.ts` and `df-a2ui-inputs.spec.ts`).
Manual visual check: render a ChoicePicker inside a `.df-a2ui-theme` container; verify single
select renders DF radios, multiple select renders DF checkboxes, more than 7 options render a select, and chips show the outline primary
style for the selected state.

## Group name

`df-radio-group` (`role="radiogroup"`) and `df-checkbox-group` (`role="group"`) are named by the `df-label` of the
form field through `aria-labelledby`, set by the DF form field, which keeps the ids unique per instance. An explicit
`@accessibility.label` wins: it is set as `aria-label` and the `aria-labelledby` is removed.
