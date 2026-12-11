# Slider migration guide

This guide is used by AI-assisted migration after the `migrate-slider` schematic has run. It has two parts, one for each
legacy slider a project can use. Part 1 covers `<ngx-slider>` from `@design-factory/design-factory`. Part 2 covers
`[auSlider]` from `@agnos-ui/angular-bootstrap`. Apply the part whose legacy code exists in the working tree, and apply
both when the project uses both. Both parts migrate to the components described in "New API".

The slider schematic has no deterministic pass. It counts `<ngx-slider>` elements and `[auSlider]` attributes in
templates, writes `.df-migration/prompt.md` and this guide, and prints the next steps, which report 0 changes for the
slider. It changes no template, TypeScript file, or stylesheet, and it adds no `TODO(df-migration slider...)` comments,
so nothing in the working tree marks where to start. The count covers templates only, so use the "Finding usages"
section of each part to find the rest. Every legacy slider usage in the project needs to be migrated or, when that is
not possible, marked with a TODO as described in "TODO codes".

## New API

New sliders are standalone components exported from `@design-factory/angular/slider`:

```ts
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';
```

```html
<df-slider [(value)]="volume" [min]="0" [max]="100" [stepSize]="5" size="lg" />
<df-range-slider
  [value]="price"
  [min]="0"
  [max]="500"
  [ariaLabel]="priceAriaLabel"
  (valueChange)="onPriceChange($event)"
/>
```

`DfSlider` holds a single number in `value`. `DfRangeSlider` holds a `number[]` in `value`, with one entry per handle.
Both support reactive forms, template-driven forms, and Signal Forms.

## TODO codes

Add these comments while you migrate, in the format the deterministic migrations of the other components use. Both codes
are `[human]` TODOs, so later AI passes leave them in place.

In a template, inline or external, put the comment on its own line directly above the element, with the same
indentation. Outside a template, such as on a `ViewChild` query or a widget config key, use a `//` comment on the line
above. Write the message on one line and without backticks, because an inline template is a template literal. Do not add
a TODO whose code already sits directly above the usage.

### `slider.unresolved`

Add it to every usage you leave unmigrated, whether this guide says to leave it unresolved or you have another reason.
Replace `<reason>` with what blocks the migration, for example `stepsArray has no equivalent`.

```html
<!-- TODO(df-migration slider.unresolved): [human] This legacy slider usage was not migrated because <reason>. Migrate it manually using .df-migration/slider/guide.md. -->
```

### `slider.custom-colors`

Add it above the new element of every `<ngx-slider>` you migrate whose options set a color, as described in "Color
options".

```html
<!-- TODO(df-migration slider.custom-colors): [human] The new slider does not support color customization through its API, so the legacy color options were dropped. Verify that the default colors are acceptable. Custom colors are only possible through CSS, which DF strongly discourages. If this slider really needs them, open a ticket and contact the DF team. -->
```

## Part 1: ngx-slider

### Finding usages

Search the project sources for:

- `<ngx-slider>` elements in inline templates and in external `.html` templates, including self-closing ones;
- imports of `DfSliderModule`, `SliderComponent`, `DfSliderDirectionDirective`, `Options`, `ChangeContext`, and
  `PointerType` from `@design-factory/design-factory` or `@design-factory/design-factory/slider`;
- `DfModule`, the deprecated aggregate module that also exports `DfSliderModule`;
- `ViewChild` and `viewChild` queries on `SliderComponent`, and event handlers typed with `ChangeContext`.

An external template can serve several components. When their value shapes or options differ, leave that template
unresolved and report it.

### Legacy API

The legacy slider is `SliderComponent` (selector `ngx-slider`), declared by `DfSliderModule`. It implements
`ControlValueAccessor`.

```html
<ngx-slider
  #slider
  [(value)]="low"
  [(highValue)]="high"
  [options]="options"
  [dfSliderDirection]="slider"
  (userChangeEnd)="onChangeEnd($event)"
></ngx-slider>
```

Its inputs are `value`, `highValue`, `options`, `manualRefresh`, and `triggerFocus`. Its outputs are `valueChange`,
`highValueChange`, `userChangeStart`, `userChange`, and `userChangeEnd`. A slider that has a `highValue` is a range
slider. Nearly every other setting lives in the `Options` object.

### Choosing the component

Use `DfRangeSlider` when the legacy slider binds `highValue` or `highValueChange`, or when its form model is a `number[]`.
Use `DfSlider` otherwise.

For `[formControl]`, `formControlName`, and `[(ngModel)]`, read the bound model type or its declared initializer:
`number` selects `DfSlider` and `number[]` selects `DfRangeSlider`. Keep the existing form binding in place. When the
model type cannot be determined, leave the usage unresolved.

### Values

| Legacy                                             | New                                                                    |
| -------------------------------------------------- | ---------------------------------------------------------------------- |
| scalar `value` and `valueChange`                   | `DfSlider` `value` and `valueChange`                                   |
| range `value` and `highValue`                      | `DfRangeSlider` `value` as `[low, high]`                               |
| range `valueChange` and `highValueChange` handlers | one `DfRangeSlider` `valueChange` handler that receives the `number[]` |

Replace separate `low` and `high` properties with one `number[]` property, merge the two change handlers into one, and
update every place that reads the old properties.

### Options

Move each supported `Options` field to a direct input on the new component:

| Legacy `Options` field                 | New input                          |
| -------------------------------------- | ---------------------------------- |
| `floor`, `ceil`                        | `min`, `max`                       |
| `step`                                 | `stepSize`                         |
| `readOnly`, `disabled`                 | `readonly`, `disabled`             |
| `vertical`                             | `vertical`                         |
| `rightToLeft`                          | `rtl`                              |
| `hidePointerLabels`                    | `showValueLabels`, inverted        |
| `hideLimitLabels`                      | `showMinMaxLabels`, inverted       |
| `showTicks`, `showTicksValues`         | `showTicks`, `showTickValues`      |
| `tickStep`                             | `tickInterval`                     |
| `minRange`, `maxRange`, `pushRange`    | the same inputs on `DfRangeSlider` |
| `ariaLabel`, `ariaLabelHigh`           | `ariaLabel`, an index function     |
| `ariaLabelledBy`, `ariaLabelledByHigh` | `ariaLabelledBy`                   |

Read `options` from an object literal in the template, or from a component property whose initializer is an object
literal. Create an input for each field the object sets and for nothing else, so unset fields keep the new defaults. When
`options` is a component property, bind the inputs to its fields, for example `[min]="options.floor"`, so reassigning the
property keeps working.

`minRange`, `maxRange`, and `pushRange` apply only to range sliders in the legacy slider. On a scalar slider they have no
effect and can be dropped.

Two options can be dropped without a replacement. The new slider never animates handle movement, so a literal
`animate: false` has nothing to map to. It also always renders its progress region, so `showSelectionBar: true` on a
scalar slider, or either static boolean on a range slider, changes nothing.

These legacy fields have no equivalent, and neither has any `animate` value other than a literal `false`:

- limits and enforcement: `minLimit`, `maxLimit`, `enforceStep`, `enforceRange`, `enforceStepsArray`, `noSwitching`,
  `precisionLimit`;
- custom and non-linear scales: `stepsArray`, `bindIndexForStepsArray`, `ticksArray`, `scale`, `logScale`,
  `customValueToPosition`, `customPositionToValue`;
- labels and legends: `translate`, `combineLabels`, `getLegend`, `getStepLegend`, `autoHideLimitLabels`,
  `boundPointerLabels`, `tickValueStep`, `ticksTooltip`, `ticksValuesTooltip`;
- selection bars: `showSelectionBarEnd`, `showSelectionBarFromValue`, `showOuterSelectionBars`;
- interaction and layout: `draggableRange`, `draggableRangeOnly`, `keyboardSupport`, `onlyBindHandles`,
  `reversedControls`, `rotate`, `handleDimension`, `barDimension`, `animateOnMove`.

### Color options

The color fields `selectionBarGradient`, `getSelectionBarColor`, `getTickColor`, and `getPointerColor` are the only
unmapped `Options` fields that still allow the migration. Drop them, migrate the rest of the usage, and add the
`slider.custom-colors` TODO above the new element. When the usage is left unresolved for another reason, keep its colors
and add no color TODO.

### Defaults and differences

- The legacy slider requires `ceil` and throws when `floor` or `ceil` is missing, while `max` defaults to `100`. Always
  carry `ceil` over to `max`. The legacy defaults for `floor` and `step` (`0` and `1`) match the defaults of `min` and
  `stepSize`.
- Tick values are off by default in the legacy slider (`showTicksValues`) and on by default in the new one
  (`showTickValues`). Add `[showTickValues]="false"` when the legacy options set `showTicks: true` without
  `showTicksValues`. When they set `showTicksValues: true`, add `[showTicks]="true"`, because tick values imply ticks.
- When ticks and tick values are both shown, the new slider hides the value labels and the min and max labels. The legacy
  slider hid only the limit labels. Report that as a visual difference to review.

### Accessibility

The new slider takes functions that receive the index of a handle. Define them as component properties and bind them:

```ts
priceAriaLabel = (index: number) => (index === 0 ? 'Minimum price' : 'Maximum price');
```

- `options.ariaLabel` and `options.ariaLabelHigh` become `[ariaLabel]`. A scalar slider needs a function that returns the
  label. A range slider uses the index to choose between the two labels.
- `options.ariaLabelledBy` and `options.ariaLabelledByHigh` become `[ariaLabelledBy]`. `DfSlider` takes one element id
  and falls back to an associated label. `DfRangeSlider` takes a function that returns an id for each handle and has no
  label fallback.
- The legacy defaults `ngx-slider` and `ngx-slider-max` are placeholders. Do not carry them over when the options do not
  set the ARIA fields.

### Events and members

- `valueChange` and `highValueChange` map to the `valueChange` output of the new component. It emits a number for
  `DfSlider` and a `number[]` for `DfRangeSlider`.
- `userChangeStart`, `userChange`, and `userChangeEnd` have no equivalent. Do not collapse them into `valueChange`,
  because the timing differs.
- `manualRefresh` has no equivalent.
- `triggerFocus` can become a call to `focus()` on the new component, which focuses the handle with the lowest value and
  does nothing when the slider is disabled. Use it only when that handle is acceptable, because the legacy emitter could
  target a given `PointerType`.
- A `ViewChild` or `viewChild` query on `SliderComponent` can become a query on `DfSlider` or `DfRangeSlider` when every
  member it uses exists on the new component, such as `value` and `focus()`.

### Size, direction, and classes

- A static `df-slider-sm` or `df-slider-lg` class becomes `size="sm"` or `size="lg"`. Keep the other classes on the
  element.
- Migrate a dynamic class binding only when it clearly maps to `size`. Otherwise leave it and report it.
- `df-slider-no-ticks` only set a margin on the legacy host and has no equivalent. Remove it and report it, so the spacing
  can be reviewed.
- Remove `[dfSliderDirection]`, and its template reference when nothing else uses it. The new slider detects the CSS
  direction by itself.

### Imports

- Add `DfSlider`, `DfRangeSlider`, or both to the `imports` of the standalone component that owns the template, or of the
  NgModule that declares it. When the metadata `imports` is an indirect reference, resolve the array first.
- Remove `DfSliderModule`, `SliderComponent`, `DfSliderDirectionDirective`, `Options`, `ChangeContext`, and `PointerType`
  only when nothing in the file uses them any more.
- Keep `DfModule` while other legacy components in the same scope still need it.

### Usages to leave unresolved

Leave the whole `<ngx-slider>` and its legacy imports together, and report the usage, when it depends on something this
guide maps to no equivalent: an unmapped `Options` field other than the color fields, an event or input without an
equivalent, projected content such as `<ng-template #tooltipTemplate>`, an `options` value built by a method, pipe,
spread, or conditional, a form model whose type cannot be determined, or a `ChangeContext` or `PointerType` value used
in a handler. Do not invent a replacement. Mark the usage with a `slider.unresolved` TODO.

## Part 2: AgnosUI slider

### Finding usages

Search the project sources for:

- `auSlider` attributes, usually on a `<div>`, in inline templates and in external `.html` templates;
- imports of `SliderComponent`, `SliderLabelDirective`, `SliderHandleDirective`, `SliderTickDirective`, and
  `SliderStructureDirective` from `@agnos-ui/angular-bootstrap`;
- `AgnosUIAngularModule`, the aggregate module that also exports the slider;
- `ViewChild` and `viewChild` queries on the AgnosUI `SliderComponent`;
- the AgnosUI widget config (`provideWidgetsConfig`, `injectWidgetsConfig`, and `injectWidgetConfig`), `createSlider`,
  and `getSliderDefaultConfig`.

`SliderComponent` is also the name of the legacy ngx-slider class, so tell the two apart by the import path. An external
template can serve several components. When their value shapes or inputs differ, leave that template unresolved and
report it.

### Legacy API

The legacy AgnosUI slider is `SliderComponent` (selector `[auSlider]`). It is an attribute on any element and implements
`ControlValueAccessor`.

```html
<span id="simpleSliderId">Label</span>
<div
  auSlider
  [auMin]="0"
  [auMax]="100"
  [auStepSize]="1"
  [formControl]="sliderControl"
  [auAriaLabelledBy]="ariaLabelledBy"
></div>
```

Its inputs carry the `au` prefix, for example `auMin` and `auShowTicks`. Its only output is `auValuesChange`. Its model
is always a `number[]` with one entry per handle, even for a single handle.

### Choosing the component

Count the handles from the model the slider is bound to: the initializer or declared type of the `FormControl`, the
`ngModel` property, or the `auValues` property. Two or more entries select `DfRangeSlider`, and the model stays a
`number[]`. One entry selects `DfSlider`, and the model becomes a `number`. When the number of handles cannot be
determined, leave the usage unresolved.

`auMinRange`, `auMaxRange`, and `auPushRange` only constrain the distance between handles. Keep them on `DfRangeSlider`
and drop them on a one-handle slider, where they have no effect.

### Values and forms

| Legacy                                        | New                                                   |
| --------------------------------------------- | ----------------------------------------------------- |
| `[auValues]` and `[(auValues)]`               | `[value]` and `[(value)]`                             |
| `(auValuesChange)`                            | `(valueChange)`, which emits a `number` on `DfSlider` |
| `[formControl]`, `formControlName`, `ngModel` | the same directive, left in place                     |

For a one-handle slider, change the model from an array to a number wherever it is read or written.
`new FormControl([50])` becomes `new FormControl(50)`, `values[0]` becomes `value`, `$event[0]` becomes `$event`, and
`setValue([x])` becomes `setValue(x)`. Update the type annotations as well. When a reader or writer of the model lies
outside the files being edited, such as a shared service, leave the usage unresolved.

```html
<!-- Before -->
<div auSlider [formControl]="sliderControl" [auAriaLabelledBy]="ariaLabelledBy"></div>

<!-- After -->
<df-slider [formControl]="sliderControl" ariaLabelledBy="simpleSliderId" />
```

```ts
// Before
readonly sliderControl = new FormControl([50]);
readonly ariaLabelledBy = () => 'simpleSliderId';

// After
readonly sliderControl = new FormControl(50);
```

### Inputs

| Legacy input                                         | New input                                      |
| ---------------------------------------------------- | ---------------------------------------------- |
| `auMin`, `auMax`                                     | `min`, `max`                                   |
| `auStepSize`                                         | `stepSize`                                     |
| `auReadonly`, `auDisabled`                           | `readonly`, `disabled`                         |
| `auVertical`                                         | `vertical`                                     |
| `auRtl`                                              | `rtl`                                          |
| `auShowValueLabels`, `auShowMinMaxLabels`            | `showValueLabels`, `showMinMaxLabels`          |
| `auShowTicks`, `auShowTickValues`, `auTickInterval`  | `showTicks`, `showTickValues`, `tickInterval`  |
| `auMinRange`, `auMaxRange`, `auPushRange`            | the same inputs on `DfRangeSlider`             |
| `auAriaLabel`, `auAriaLabelledBy`, `auAriaValueText` | `ariaLabel`, `ariaLabelledBy`, `ariaValueText` |
| `auClassName`                                        | a `class` attribute, see "Differences"         |

The defaults of the new inputs match the AgnosUI defaults, except for `rtl` described in "Differences". Bind an input
only when the legacy usage binds its counterpart.

### Accessibility

`auAriaLabel` and `auAriaValueText` are functions, and `ariaLabel` and `ariaValueText` take the same functions on both
new components, so keep those bindings as they are.

`auAriaLabelledBy` is a function that receives the index of a handle. `DfRangeSlider.ariaLabelledBy` takes the same
function. `DfSlider.ariaLabelledBy` takes an element id and falls back to an associated label, so replace the function
with the id it returns. When the function computes the id at runtime, leave the usage unresolved.

### Events and members

- `auValuesChange` maps to the `valueChange` output of the new component, as described in "Values and forms".
- A `ViewChild` or `viewChild` query on the AgnosUI `SliderComponent` can become a query on `DfSlider` or
  `DfRangeSlider` when every member it uses exists on the new component.

### Differences

- The legacy slider is left to right unless `auRtl` is set, and it never reads the page direction. The new slider
  detects the CSS direction when `rtl` is unset. Carry `auRtl` over to `rtl`. When the application renders right-to-left
  pages, report a visual difference to review, because a slider without `auRtl` now flips there.
- The legacy `auClassName` applies its classes to the host and to the inner content element. The new slider has no such
  input. Move the classes to a `class` attribute on the new element, which reaches only the host, and report the usage
  so the spacing and layout can be reviewed.
- The legacy slider marks a form control as touched whenever the value changes. The new slider marks it when focus
  leaves a handle. Report it when the form shows validation errors based on the touched state.
- Labels and ticks behave the same as in the legacy slider, so the label difference described in Part 1 does not apply
  here.

### Size and classes

A static `au-slider-sm` or `au-slider-lg` class on the `[auSlider]` element becomes `size="sm"` or `size="lg"`. Keep
the other classes on the element. Migrate a dynamic class binding only when it clearly maps to `size`. Otherwise leave
it and report it.

### Config

The AgnosUI widget config can set defaults for every slider. Only its `ariaLabel` and `ariaValueText` slider keys have a
counterpart in `provideDfSliderConfig`. Leave every other slider key in place, mark it with a `slider.unresolved` TODO,
and report it, because the new slider has no config for it. `createSlider` and `getSliderDefaultConfig` have no
equivalent either, so leave the code that uses them unresolved.

### Imports

- Add `DfSlider`, `DfRangeSlider`, or both to the `imports` of the standalone component that owns the template, or of
  the NgModule that declares it. When the metadata `imports` is an indirect reference, resolve the array first.
- Remove `SliderComponent` and the four slot directives from `@agnos-ui/angular-bootstrap` only when nothing in the file
  uses them any more.
- Keep `AgnosUIAngularModule` while other AgnosUI components in the same scope still need it.

### Usages to leave unresolved

Leave the whole `[auSlider]` element and its legacy imports together, and report the usage, when it depends on something
this part maps to no equivalent: a slot input (`auLabel`, `auStructure`, `auHandle`, or `auTick`), a slot template
(`ng-template[auSliderLabel]`, `ng-template[auSliderStructure]`, `ng-template[auSliderHandle]`, or
`ng-template[auSliderTick]`), a handle count that cannot be determined, a model that is read or written outside the
edited files, a computed `auAriaLabelledBy` id on a one-handle slider, or a `ViewChild` query that uses a member the new
component lacks. Do not invent a replacement. Mark the usage with a `slider.unresolved` TODO.

## Stylesheets

Do not edit stylesheets. When a stylesheet targets a legacy slider through `ngx-slider`, `.ngx-slider-*` internals,
`.df-slider-sm`, `.df-slider-lg`, `.df-slider-no-ticks`, `.au-slider`, or `.au-slider-*`, list the file and selector in
the final report as follow-up work. The schematic adds no style TODO comments for the slider, so the report is the only
record.

## Reporting

The final summary lists:

- each usage left unresolved, with the option, event, or API that has no equivalent;
- each migrated slider that lost color options;
- the legacy imports that remain;
- stylesheet selectors that still target a legacy slider;
- tests and page objects that still reference `ngx-slider`, `auSlider`, or their classes;
- the visual and behavior differences listed in each part that apply to a migrated slider.

## Validation

After AI-assisted slider migration:

1. Confirm no `ngx-slider`, `DfSliderModule`, `SliderComponent`, `Options`, or `auSlider` usages remain, except the ones
   marked with a `slider.unresolved` TODO and reported as unresolved.
2. Confirm every unresolved usage has a `slider.unresolved` TODO, and every migrated slider that had color options has a
   `slider.custom-colors` TODO.
3. Confirm scalar values use `DfSlider`, `number[]` values use `DfRangeSlider`, every legacy `ceil` became `max`, and no
   migrated one-handle AgnosUI slider keeps an array model.
4. Run the narrowest useful typecheck or build for the affected project.
5. Exercise the scalar, range, form-bound, vertical, read-only, and disabled cases that the project uses.
