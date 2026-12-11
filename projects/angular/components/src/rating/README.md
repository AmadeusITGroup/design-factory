# Rating

## API

Import `DfRating` from `@design-factory/angular/rating`.

```html
<df-rating
  [(value)]="rating"
  [max]="5"
  size="md"
  [showValue]="false"
  [readonly]="false"
  [disabled]="false"
  [resettable]="false"
  [tabindex]="0"
  aria-label="Rating"
  aria-labelledby="rating-label"
  aria-describedby="rating-description"
  [ariaValueText]="ariaValueText"
  (hover)="onHover($event)"
  (leave)="onLeave($event)"
  (touch)="onTouch()"
/>
```

```html
<!-- minimal rating -->
<df-rating />
```

```ts
// types
type DfRatingSize = 'sm' | 'md' | 'lg';

rating: number | null = 0;

// standalone import
imports: [DfRating];

// configurable via DI (i18n labels only)
provideDfRatingConfig({
  ariaLabel: 'Rating',
  ariaValueText: (value, max) => `${value} out of ${max}`
});
```

## Notes

### Behavior

- A rating is interactive only when it is neither `readonly` nor `disabled`. Input and model updates are still applied
  while the rating is non-interactive; these states guard user interaction only.
- On an interactive rating, entering a star temporarily previews its integer value and emits `hover` with that value.
  The preview updates the filled stars, `aria-valuenow`, and `aria-valuetext`, but does not update the committed `value`,
  the optional `showValue` text, or `valueChange`.
- Leaving an interactive rating emits `leave` with the current previewed value, or the committed value when there is no
  preview, and then restores the committed visual and ARIA state. Read-only and disabled ratings do not emit
  pointer-generated `hover` or `leave` events.
- Clicking a star commits its integer value. When `resettable` is `true`, clicking the already selected star clears the
  rating: core renders `0` and the Angular `value` model emits `null`. Otherwise the value remains unchanged and no
  `valueChange` is emitted.
- Left and Down decrement the rating, while Right and Up increment it. Home and Page Down clear the rating; End and Page
  Up set `max`. A user interaction that reaches `0` clears the Angular `value` to `null`. Values are clamped to the valid
  range. Handled keys prevent their browser default but continue bubbling. Other keys are ignored. The arrow mapping
  stays the same in RTL.
- Read-only ratings remain focusable with the configured `tabindex`. Disabled ratings always use `tabindex="-1"`. All
  pointer and keyboard changes are ignored while the rating is non-interactive.
- Blurring the rating emits `touch`. An attached Angular form uses this event to mark its field as touched.

### Angular forms

`DfRating` implements Angular's `FormValueControl<number | null>` contract directly. It does not provide a
`ControlValueAccessor`. The `value` model, `disabled` input, and `touch` output are the custom-control API used by
reactive, template-driven, and signal forms.

Use one forms API on a rating at a time:

```html
<!-- Reactive forms -->
<df-rating [formControl]="ratingControl" />

<!-- Template-driven forms -->
<df-rating [(ngModel)]="rating" name="rating" />

<!-- Signal forms -->
<df-rating [formField]="ratingForm.rating" />
```

```ts
readonly ratingControl = new FormControl<number | null>(null, Validators.required);
rating: number | null = null;

private readonly ratingModel = signal({ rating: null as number | null });
readonly ratingForm = form(this.ratingModel);
```

Import `ReactiveFormsModule`, `FormsModule`, or `FormField` for the corresponding example. Do not combine
`[formControl]`, `formControlName`, `[(ngModel)]`, or `[formField]` on the same rating.

`null` is the empty form value. It renders as an empty rating, but remains `null` in the component model and bound form;
the component does not write `0` back merely to render it. A positive user selection emits a number through
`valueChange`; clearing the rating emits `null`, so a required validator reports the control as empty. Programmatic `0`
remains supported as an explicit numeric value and is considered present by Angular's required validator; use `null` to
represent an empty programmatic value. Non-null values are synchronized back to the form after the rating normalizes
them, including when a changed `max` reduces the current value.

#### Disabled ownership

Without a form, set the `disabled` input directly. When a form directive is attached, let the form own `disabled`:
disable or enable a reactive control through its `FormControl`, and use a `disabled()` rule with signal forms. Do not
also bind `[disabled]` on the same form-attached rating. Both the form and the consumer would write the same input, so
the result would depend on the last writer rather than combining two disabled states.

#### Form field and labels

Use `DfRating` inside `DfFormField` to associate its label, hint, and error and to inherit the field size:

```html
<df-form-field size="lg">
  <df-label>Product rating</df-label>
  <df-rating [formControl]="ratingControl" />
  <df-hint>Select up to five stars.</df-hint>
  <df-error on="required">A rating is required.</df-error>
</df-form-field>
```

For a standalone label, pass the rating instance to `DfLabel.for`:

```html
<df-label [for]="rating">Product rating</df-label> <df-rating #rating [(value)]="ratingValue" size="sm" />
```

The rating is a non-native slider control. The instance association labels it through `aria-labelledby`; it does not
render a native `for` relationship, so clicking the label does not focus or change the rating. Do not replace the
instance binding with a string such as `<df-label for="rating-id">`. Focus the rating itself when programmatic focus is
needed. An explicit `aria-labelledby` input takes precedence over an associated label.

An associated label follows the rating's effective `sm`, `md`, or `lg` size. This works both for a standalone label
associated by instance and for a label inside `DfFormField`; an explicit label size still takes precedence.

An explicit `aria-describedby` value is preserved. IDs of visible hints and errors contributed by a parent
`DfFormField` are appended to it.

When an attached form is invalid and touched, the rating exposes its invalid ARIA state and danger presentation. Use
`alwaysShowInvalid` only when validation must be shown before the first blur. No success presentation is inferred from
a valid form state.

### Defaults and rendering

- The public defaults are `value = 0`, `max = 5`, `size = 'md'`, `showValue = false`, `readonly = false`,
  `disabled = false`, `resettable = false`, and `tabindex = 0`.
- Default ratings render non-null `value` clamped to the range from `0` to `max`, using `max` fixed blue stars.
  Fractional values partially fill the next star by the corresponding percentage. `max` is normalized to a
  non-negative integer.
- Set `showValue` to display the committed numeric value before the stars. Hover preview does not change this text.
- The host uses `role="slider"`. Read-only ratings expose `aria-readonly="true"`; disabled ratings expose
  `aria-disabled="true"` and omit `aria-readonly`.
- `provideDfRatingConfig` configures only the internationalized `ariaLabel` and `ariaValueText` defaults. Component
  inputs take precedence over configured values.
- Star rendering is fixed and cannot be replaced with a custom template.
- Forms integration intentionally uses Angular's custom-control contract instead of `ControlValueAccessor`.
