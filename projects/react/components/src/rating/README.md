# Rating

## API

```tsx
import { useRef, useState } from 'react';
import { DfRating, DfRatingConfigProvider } from '@design-factory/react/rating';
import { DfError, DfFormField, DfLabel } from '@design-factory/react/form-field';

// controlled: rating is number | null
<DfRating value={rating} onValueChange={setRating} aria-label="Product rating" resettable />;

// uncontrolled
<DfRating defaultValue={3} aria-label="Product rating" />;

// read-only decimal value
<DfRating value={2.5} readOnly aria-label="Average rating" />;

// ten-star scale with the committed value displayed
<DfRating max={10} defaultValue={7} showValue aria-label="Score out of ten" />;

// disabled rating
<DfRating defaultValue={3} disabled aria-label="Unavailable rating" />;

// small and large ratings
<DfRating size="sm" aria-label="Small rating" />;
<DfRating size="lg" aria-label="Large rating" />;

// per-instance accessible value text
<DfRating
  aria-label="Product rating"
  ariaValueText={(value, max) => `Rating: ${value} out of ${max} stars`}
/>;

// show a hint while previewing a star
function RatingWithHoverHint() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <>
      <DfRating aria-label="Product rating" onHover={setHovered} onLeave={() => setHovered(null)} />
      {hovered !== null && <span>{hovered} stars</span>}
    </>
  );
}

// focus the rating through its root ref
function FocusableRating() {
  const ratingRef = useRef<HTMLDivElement>(null);
  return (
    <>
      <button type="button" onClick={() => ratingRef.current?.focus()}>
        Focus rating
      </button>
      <DfRating ref={ratingRef} aria-label="Product rating" />
    </>
  );
}

// in a form field: the label gives the accessible name, the size is inherited
<DfFormField size="lg" required invalid={touched && rating === null}>
  <DfLabel>Rate us</DfLabel>
  <DfRating value={rating} onValueChange={setRating} onBlur={() => setTouched(true)} resettable />
  {touched && rating === null && <DfError>Please rate us</DfError>}
</DfFormField>;

// standalone label: set the size on both
<DfLabel id="product-rating-label" size="sm">Product rating</DfLabel>
<DfRating size="sm" aria-labelledby="product-rating-label" defaultValue={3} />;

// application-level translated defaults
<DfRatingConfigProvider
  config={{ ariaLabel: 'Évaluation', ariaValueText: (value, max) => `${value} sur ${max}` }}
>
  <DfRating defaultValue={3} />
</DfRatingConfigProvider>;
```

`DfRating` renders:

```html
<div
  class="df-rating df-rating-sm|df-rating-lg df-rating-invalid"
  role="slider"
  tabindex="0"
  aria-valuemin="0"
  aria-valuemax="5"
  aria-valuenow="3"
  aria-valuetext="3 out of 5"
  aria-label="Rating"
  aria-labelledby="«label ids»"
  aria-readonly="true"
  aria-disabled="true"
  aria-required="true"
  aria-invalid="true"
  aria-describedby="«aria-describedby prop» «field error and hint ids»"
>
  <span class="df-rating-value">3</span>
  <span class="df-rating-star">
    <span class="df-icon df-rating-star-icon">…</span>
    <span class="df-icon df-rating-star-icon-filled" style="width:N%">…</span>
  </span>
  …
</div>
```

The HTML shows optional states together for reference. Size and invalid classes apply only when needed. The value
span is present only with `showValue`. Each star has decorative outline and filled icons. `aria-readonly` is present
only when read-only and not disabled. Disabled ratings use `tabindex="-1"`. Required and invalid attributes are
present only when true. `aria-labelledby` takes precedence over `aria-label` for the accessible name.

| Prop                        | Type                                     | Default                                     | Description                                                                           |
| --------------------------- | ---------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------- |
| `value`                     | `number \| null`                         | -                                           | Controlled value. `null` is no rating. Decimals render partial stars.                 |
| `defaultValue`              | `number \| null`                         | `null`                                      | Initial value when uncontrolled.                                                      |
| `onValueChange`             | `(value: number \| null) => void`        | -                                           | Called on a user click or keyboard change. Clearing reports `null`.                   |
| `max`                       | `number`                                 | `5`                                         | Maximum rating, normalized to a non-negative integer. Values are clamped to `0..max`. |
| `showValue`                 | `boolean`                                | `false`                                     | Shows the committed numeric value before the stars, not the hover preview.            |
| `readOnly`                  | `boolean`                                | `false`                                     | Prevents user changes. The rating remains focusable.                                  |
| `disabled`                  | `boolean`                                | `false`                                     | Prevents user changes and forces `tabIndex` to `-1`.                                  |
| `resettable`                | `boolean`                                | `false`                                     | Clicking the selected star clears the rating to `null`.                               |
| `size`                      | `'sm' \| 'md' \| 'lg'`                   | `DfFormField` size, `'md'`                  | Size of the rating and its associated field label.                                    |
| `invalid`                   | `boolean`                                | `DfFormField` state, `false`                | Invalid style and `aria-invalid="true"`.                                              |
| `required`                  | `boolean`                                | `DfFormField` state, `false`                | Marks the rating as required with `aria-required="true"`. No native validation.       |
| `ariaValueText`             | `(value: number, max: number) => string` | config, then `` `${value} out of ${max}` `` | Formats the exposed value, including hover preview, and normalized maximum.           |
| `onHover`                   | `(value: number) => void`                | -                                           | Previewed integer star value when the pointer enters a star.                          |
| `onLeave`                   | `(value: number) => void`                | -                                           | Last previewed value, or committed value without a preview, when the pointer leaves.  |
| `aria-label`                | `string`                                 | config, then `'Rating'`                     | Accessible name when no effective `aria-labelledby` exists.                           |
| `aria-labelledby`           | `string`                                 | `DfFormField` label id                      | IDs of the labelling elements. An explicit value takes precedence.                    |
| `aria-describedby`          | `string`                                 | -                                           | IDs followed by the field error and hint IDs.                                         |
| `id`                        | `string`                                 | field control id, generated                 | ID of the root slider.                                                                |
| `tabIndex`                  | `number`                                 | `0`                                         | Root tab index, overridden to `-1` when disabled.                                     |
| `onBlur`                    | native div focus event                   | -                                           | Use to mark the control as touched.                                                   |
| `ref`                       | `Ref<HTMLDivElement>`                    | -                                           | Root `<div role="slider" class="df-rating">`; use to focus the rating.                |
| `className`, `style`, other | native `div` props                       | -                                           | Forwarded to the root slider. No `children`, `role`, or `onChange` override.          |

`DfRatingConfigProvider` accepts `config: DfRatingConfig` and optional `children: ReactNode`. Nested providers merge
their values with their parent. Component props override configuration.

| Config property | Type                                     | Default                        | Description                         |
| --------------- | ---------------------------------------- | ------------------------------ | ----------------------------------- |
| `ariaLabel`     | `string`                                 | `'Rating'`                     | Default accessible name.            |
| `ariaValueText` | `(value: number, max: number) => string` | `` `${value} out of ${max}` `` | Default accessible value formatter. |

### Forms

`DfRating` is a non-native slider control. It does not render a hidden input and has no `name` prop or native form
submission. Connect its value and validation state to your form state explicitly.

| Need                          | Use                                                            |
| ----------------------------- | -------------------------------------------------------------- |
| Value                         | `value` + `onValueChange`, or `defaultValue`                   |
| Empty value                   | `null`; clearing reports `null`                                |
| Native form submission        | Not supported. No hidden input or `name`.                      |
| Touched                       | `onBlur`                                                       |
| Focus                         | `ref` to the root slider                                       |
| Disabled                      | `disabled`                                                     |
| Validation                    | `invalid` and `required`, or the enclosing `DfFormField` state |
| Label, size, hints and errors | `DfFormField`, `DfLabel`, `DfHint`, and `DfError`              |

### Interaction

| Key              | Action                      |
| ---------------- | --------------------------- |
| Left / Down      | Decrement by `1`.           |
| Right / Up       | Increment by `1`.           |
| Home / Page Down | Clear the rating to `null`. |
| End / Page Up    | Set the rating to `max`.    |

Values stay within `0..max`. Handled keys prevent their browser default and continue bubbling. Other keys are ignored.
Arrow behavior is not reversed in RTL. Read-only and disabled ratings ignore pointer and keyboard changes, including
pointer-generated `onHover` and `onLeave`. Programmatic value updates still apply.

Hovering a star previews its integer value without committing it. The preview updates the filled stars,
`aria-valuenow`, and `aria-valuetext`, but not `value`, `onValueChange`, or the `showValue` text. Leaving restores the
committed display. Clicking a star commits its value; with `resettable`, clicking the selected star clears it.

Clicking an associated `DfLabel` does not focus or change the rating. Use `aria-labelledby` for a standalone label,
not `htmlFor`. Focus the slider itself with its ref when needed. Star rendering is fixed; custom star content is not
supported.

### Types

`DfRatingProps`, `DfRatingSize`, `DfRatingConfig`, `DfRatingConfigProviderProps`.

## ADR

- The public API was approved in PR #4088.
- Rating uses the shared `@design-factory/core` widget for behavior and the shared Rating styles.
- The default React value is `null`. Core value `0` maps to no rating; user clearing reports `null`.
- Both controlled (`value`) and uncontrolled (`defaultValue`) usage are supported.
- React uses the `readOnly` spelling, mapped to the core `readonly` property.
- Rating integrates with `DfFormField` through `aria-labelledby`, inherited size and validation state.
- Configuration uses `DfRatingConfigProvider`; component props override provider values and built-in defaults.
- The root is a native `div` with forwarded attributes and ref; stars use the same structure and icons as Angular.
- There is no native form submission, hidden input or `name` property. Use callbacks for form state and `onBlur` for touched state.
- Decimal values can be displayed, but fractional selection and custom icons are not supported.
