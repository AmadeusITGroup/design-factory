# A2UI Slider (1.0) to DF mapping

Component file: `df-slider.component.ts`
A2UI Api name: `Slider` (SliderApi.name)
Catalog key: `slider`
DF component: `df-slider` from `@design-factory/angular/slider`

## Prop mapping

| A2UI prop                    | Type                                                     | DF binding                                                                                          | Notes                                                                                                                                                                                                                |
| ---------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`                      | `string \| { @path } \| { @call, args }`                 | `<label>` element and `[ariaLabelledBy]`                                                            | A string resolved from a literal or a data binding is rendered; the label is omitted otherwise                                                                                                                       |
| `min`                        | `number` (optional, default `0`)                         | `[min]`                                                                                             | Passed directly                                                                                                                                                                                                      |
| `max`                        | `number` (required)                                      | `[max]`                                                                                             | Passed directly                                                                                                                                                                                                      |
| `steps`                      | integer (optional)                                       | `[stepSize]`                                                                                        | Number of discrete divisions; the unit is `(max - min) / steps`, continuous when unset (a power of ten about 1000x finer than the range, or the incoming value's decimals when finer, so the value is never rounded) |
| `value`                      | `number \| { @path } \| { @call, args }` (required)      | `[value]`                                                                                           | Scalar number passed directly to DfSlider's single-value `value` model                                                                                                                                               |
| `valueText`                  | `string \| { @path } \| { @call, args }` (optional, DF)  | `[ariaValueText]` of `df-slider`                                                                    | DF extension. A template where `{value}` stands for the number, e.g. `{value}%` is announced as `65%`; without it the handle announces the bare number                                                               |
| `disabled`                   | `boolean \| { @path } \| { @call, args }` (optional, DF) | `[disabled]` of `df-slider`                                                                         | DF extension. The slider guidelines: disable only with a clear reason                                                                                                                                                |
| `readonly`                   | `boolean \| { @path } \| { @call, args }` (optional, DF) | `[readonly]` of `df-slider`                                                                         | DF extension. The value stays visible and focusable but cannot change                                                                                                                                                |
| `@checks`                    | array                                                    | Not rendered                                                                                        | The slider is not disabled when a check fails                                                                                                                                                                        |
| `@accessibility.label`       | string or dynamic value                                  | `[ariaLabel]` of `df-slider` (names the slider handle; replaces the visible-label `ariaLabelledBy`) | Forwarded through the DF control API: the focusable element is the internal handle.                                                                                                                                  |
| `@accessibility.description` | string or dynamic value                                  | `[aria-describedby]` of `df-slider`, pointing to a visually hidden element                          | Forwarded through the DF control API.                                                                                                                                                                                |
| `weight`                     | number                                                   | `[style.flex]` on the wrapper `div` around the label and `df-slider`                                | Layout flex weight; the host is `display: contents`, so the wrapper is the single flex item                                                                                                                          |

## Schema extension (DF-specific)

`DfSliderApi` (in `df-slider.component.ts`) extends the upstream `Slider` schema with three optional props that
`df-slider` supports and the upstream schema never exposed: `valueText`, `disabled` and `readonly`. The extension is
additive and backward-compatible, and the upstream `Slider` name is preserved. The value labels and the min/max labels
come from the `df-slider` defaults.

## Value binding

A2UI Slider exposes a scalar `value`. Since DF 22.1, `df-slider` is also single-value
(scalar `number` via a `model` signal), so the mapping is direct: `[value]="value()"` and
`(valueChange)="handleValueChange($event)"` writes back via `props()['value']?.onUpdate(v)`, but only
while the user is moving the slider (pointer or touch held down, or a key press). The host listens to that input
because `df-slider` emits `valueChange` also when it snaps or clamps an incoming value, and that normalization is
never written back to the data model. A server update that arrives while the user is interacting (for example `150`
with `max` 100) is normalized the same way, so a `valueChange` equal to the normalized latest incoming value is
not written back either; the normalization is computed with the core slider widget `df-slider` uses.

The previous DF version used a multi-handle `[values]` array API on `df-slider`; that API
now lives on `df-range-slider`. The A2UI Slider is always single-value, so `df-slider` is
the correct target.

## Component variables

No `--a2ui-*` variable affects this component. `df-slider` applies Design Factory tokens directly, so
the upstream `--a2ui-slider-*` variables are not mapped and no token bridge entry is needed. The
label is a plain `<label>` that inherits the surrounding text styles.

| Upstream variable                 | Disposition                                  |
| --------------------------------- | -------------------------------------------- |
| `--a2ui-slider-margin`            | Not mapped; DfSlider layout is token-driven  |
| `--a2ui-slider-label-font-size`   | Not mapped; label uses default DF typography |
| `--a2ui-slider-label-font-weight` | Not mapped; label uses default DF typography |
| `--a2ui-slider-thumb-color`       | Not mapped; DfSlider uses DF accent tokens   |
| `--a2ui-slider-track-color`       | Not mapped; DfSlider uses DF track tokens    |
