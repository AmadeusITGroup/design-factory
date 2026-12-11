# Slider

## API

```html
<!-- Single-value slider -->
<df-slider
  [(value)]="value"
  [size]="'md'"
  [min]="0"
  [max]="100"
  [stepSize]="1"
  [pageStepSize]="0"
  [readonly]="false"
  [disabled]="false"
  [vertical]="false"
  [rtl]="undefined"
  [flip]="false"
  [showValueLabels]="true"
  [showMinMaxLabels]="true"
  [showTicks]="false"
  [tickInterval]="0"
  [showTickValues]="true"
  [ariaLabel]="ariaLabelFn"
  [ariaLabelledBy]="'existingElementId'"
  [ariaValueText]="ariaValueTextFn"
  (touch)="onTouch()"
/>

<!-- Range slider -->
<df-range-slider
  [(value)]="rangeValues"
  [minRange]="0"
  [maxRange]="0"
  [pushRange]="false"
  [ariaLabel]="rangeAriaLabel"
  [ariaLabelledBy]="rangeAriaLabelledByFn"
/>

<!-- Vertical -->
<df-slider vertical [(value)]="value" />
<df-range-slider vertical [(value)]="rangeValues" [ariaLabel]="rangeAriaLabel" />

<!-- Flipped (visually reversed direction) -->
<df-slider flip [(value)]="value" />

<!-- Sizes -->
<df-slider size="sm" [(value)]="value" />
<df-slider [(value)]="value" />
<df-slider size="lg" [(value)]="value" />

<!-- Disabled -->
<df-slider disabled [(value)]="value" />
```

```ts
// configurable via DI (i18n labels)
provideDfSliderConfig({
  ariaLabel: () => 'Custom label',
  ariaValueText: (value, index) => `${value}%`
});
```

## Notes

- `DfSlider` owns one numeric `value` model and always renders one handle. `DfRangeSlider` owns a `number[]` `value` model;
  use at least two values to render a range. The range widget continues to support more than two handles.
- Both components are model-based custom controls. `[(value)]` provides two-way binding with a matching `valueChange`
  output. Both expose `touch` for form state.
- Call `focus()` to move focus to the lowest-valued handle. On `DfSlider` that is its only handle; on `DfRangeSlider`
  it is whichever handle currently has the lowest value, which can change as handles move past each other.
- Both components use Angular's model-based custom-control API and support reactive, template-driven, and signal forms.
  Use a scalar form value with `DfSlider` and a `number[]` form value with `DfRangeSlider`.
- `min` and `max` constrain what the slider renders, they never rewrite the bound model. Keeping the model untouched is
  what lets a validator report an out-of-bound value instead of silently correcting it.
- With Signal Forms, the `min` and `max` validators drive the bounds of `DfSlider`: their metadata is bound to the
  matching inputs, so the bounds do not have to be repeated in the template. Those validators only support numeric
  fields, so apply the `rangeBounds` schema to the `number[]` field of a `DfRangeSlider`. It reports the same `min` and
  `max` errors and publishes the same metadata:

  ```ts
  import { rangeBounds } from '@design-factory/angular/slider';

  readonly model = signal({ price: [20, 80] });
  readonly priceForm = form(this.model, (schemaPath) => {
    apply(schemaPath.price, rangeBounds(() => ({ min: 10, max: this.maximum() })));
  });
  ```

- `ariaLabel` is a function that receives the sorted handle index: `(sortedIndex: number) => string`. `ariaLabelledBy`
  is split by variant: `DfSlider` has exactly one handle, so it takes a plain element ID; `DfRangeSlider` has multiple
  handles, so it takes a function of the sorted handle index, matching `ariaLabel`. When `ariaLabelledBy` returns a
  non-empty value, `ariaLabel` is suppressed for that handle.
- Both sliders are `DfFormFieldControl`s, so a `DfLabel` associates through `[for]` and a parent `DfFormField` supplies
  the label, hints, errors and size. `DfSlider`'s handle is its only focusable element, so the associated label is
  exposed through `aria-labelledby` on that handle; an explicit `ariaLabelledBy` takes precedence over it.
  `DfRangeSlider` has no such fallback: its `ariaLabelledBy` is a function of the sorted handle index instead, because
  one label id cannot describe multiple handles without giving them all the same accessible name. Use `ariaLabel` or
  `ariaLabelledBy` to give each handle its own name, such as "Minimum" and "Maximum", the way the WAI-ARIA multi-thumb
  slider pattern names each thumb individually. `aria-describedby` and `aria-invalid` are applied per handle on both
  variants.
- The default `ariaLabel` is `$localize` `'Value'` (i18n key `@@df.slider.label`), overridable via `provideDfSliderConfig`.
- RTL is auto-detected from the element's computed CSS `direction`. Set `[rtl]` explicitly only to override auto-detection.
  When not set (`undefined`), the slider reads `direction` from its DOM container.
- `[flip]` visually reverses the slider direction (both horizontal and vertical) without changing the logical RTL state.
  The effective visual direction is computed as `rtl XOR flip`.
- `minRange`, `maxRange`, and `pushRange` belong to `DfRangeSlider`. Range constraints are enforced only when a user
  moves a handle. Initial and programmatically assigned values can violate a constraint until a handle moves.
- When ticks display values, they replace value and min/max labels. Otherwise, min/max labels auto-hide when they
  overlap with value labels. Combined label display merges two value labels when handles are close together.
