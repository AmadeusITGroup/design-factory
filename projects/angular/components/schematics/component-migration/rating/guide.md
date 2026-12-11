# Rating Migration Guide

This guide is used by AI-assisted migration after the deterministic `migrate-rating` schematic has run.

Use it together with the user's current working tree and current git diff. The diff shows which safe changes were made
by the schematic and which `TODO(df-migration ...)` comments still need review.

## Legacy API

Legacy ratings use `ngb-rating`, `NgbRating`, or `NgbRatingModule` from `@ng-bootstrap/ng-bootstrap/rating` or
`@ng-bootstrap/ng-bootstrap`.

```html
<ngb-rating
  [(rate)]="rating"
  [max]="5"
  [readonly]="false"
  [disabled]="false"
  [resettable]="true"
  [tabindex]="0"
  [ariaValueText]="ariaValueText"
  (hover)="onHover($event)"
  (leave)="onLeave($event)"
>
  <ng-template let-fill="fill">
    <span class="df-rating-decimal fa-light fa-star">
      <span class="df-rating-decimal-half fa-solid fa-star" [style.width.%]="fill"></span>
    </span>
  </ng-template>
</ngb-rating>
```

The legacy `NgbRatingConfig` sets global defaults for `max`, `readonly`, `resettable`, and `tabindex`. The legacy
default maximum is `10`.

## New API

New ratings use the standalone `DfRating` export from `@design-factory/angular/rating`:

```ts
import { DfRating } from '@design-factory/angular/rating';
```

```html
<df-rating
  [(value)]="rating"
  [max]="5"
  size="md"
  [showValue]="false"
  [readonly]="false"
  [disabled]="false"
  [resettable]="true"
  [tabindex]="0"
  [ariaValueText]="ariaValueText"
  (hover)="onHover($event)"
  (leave)="onLeave($event)"
/>
```

`DfRating` always renders its built-in stars. It supports fractional display values, reactive forms, template-driven
forms, and Signal Forms. Its default maximum is `5`.

## Deterministic Schematic Changes

The schematic handles these changes when the syntax is local and unambiguous:

- `ngb-rating` -> `df-rating`;
- `[rate]` -> `[value]`, `[(rate)]` -> `[(value)]`, and `(rateChange)` -> `(valueChange)`;
- numeric static `rate` values -> numeric `[value]` bindings;
- an explicit `max="10"` when `max` was omitted, preserving the standard legacy default;
- `[attr.tabindex]` -> `[tabindex]`;
- bound `id`, `aria-label`, `aria-labelledby`, and `aria-describedby` attributes -> the corresponding component inputs;
- `aria-required` -> `required`, which lets the new control expose its required state;
- `NgbRating` / `NgbRatingModule` scope imports -> `DfRating` for standalone components and NgModules;
- TODO comments for behavior that needs AI-assisted or human review.

The following names keep their existing template spelling: `max`, `readonly`, `disabled`, `resettable`, `tabindex`,
`ariaValueText`, `hover`, and `leave`. Existing `[formControl]`, `formControlName`, and `[(ngModel)]` bindings stay in
place.

## TODO Codes

TODO comments may include `[human]`.

Verify every TODO and remove it only when the underlying issue is actually resolved. Preserve `[human]` TODO comments
unchanged so a human can review them after the AI-assisted pass. AI may make nearby changes when the migration is clear,
but the marked concern must remain visible for human verification.

### `rating.review`

The rating was migrated automatically. Verify behavior, forms integration, and visual appearance.

In particular:

- The schematic adds `max="10"` only when the old rating omitted `max`. Keep it to preserve the standard legacy
  behavior, or change/remove it intentionally to adopt the new default of five stars.
- A resettable legacy rating emitted `0` when cleared. `DfRating` emits `null`, allowing required validators to treat
  the value as empty.
- `valueChange` is synchronous, unlike the legacy asynchronous `rateChange` emitter. Check code that depends on event
  ordering.
- Read-only and disabled `DfRating` instances do not emit pointer-generated `hover` or `leave` events.
- When a form directive is attached, let the form own `disabled`; do not also bind `[disabled]` on the rating.
- A source-level `rating.review` TODO on component metadata means its `imports` value was indirect. Add `DfRating` to
  the actual imports array after verifying that expression.

Remove the TODO after these differences and the surrounding layout have been checked.

### `rating.custom-template`

The legacy rating projects an `<ng-template>` or binds `starTemplate`. `DfRating` has fixed Design Factory stars and
does not support custom star templates.

Use the smallest applicable migration:

- For the standard `df-rating-decimal` star template, remove the template. `DfRating` already renders partially filled
  stars for fractional values.
- For custom glyphs such as hearts, confirm that standard stars are acceptable. If custom glyphs are a product
  requirement, keep the behavior in an application-owned control instead of `DfRating`.
- For a legacy tiny/compact pattern that uses one partially filled star plus a numeric score, do not use `DfRating`.
  It always renders the complete set of stars. Replace the pattern with an accessible application-owned summary, for
  example:

```html
<span class="rating-summary" role="img" [attr.aria-label]="ratingLabel">
  <df-icon class="fa-solid fa-star" />
  {{ rating }}
</span>
```

Import `DfIcon` from `@design-factory/angular/icon` for that summary. Preserve a complete accessible label such as
"Rating: 4.3 out of 5".

Remove the legacy template and any now-unused template references, imports, and styles after choosing the replacement.

### `rating.programmatic-api`

The source file uses `NgbRating` outside Angular component/module `imports` metadata. The schematic changes those type
references to `DfRating` and removes the legacy import, but it does not rewrite behaviorally different member usage.

Review `ViewChild`, type annotations, property access, methods, tests, and custom CVA integration. Common mappings are:

| Legacy use                         | New approach                                      |
| ---------------------------------- | ------------------------------------------------- |
| `rating.rate`                      | `rating.value()`                                  |
| `rating.update(value)`             | `rating.value.set(value)`                         |
| `rating.reset()`                   | restore application hover state; no public method |
| `writeValue` / CVA method calls    | update the bound form control or `value` model    |
| `NgbRating` in `ViewChild` or type | `DfRating` (migrated automatically)               |

Inputs such as `max`, `readonly`, `disabled`, and `resettable` are input signals on `DfRating`; prefer template
bindings instead of mutating the component instance. Remove instance access entirely when it is no longer needed after
the member usage is migrated.

### `rating.config`

`NgbRatingConfig` does not have a behavioral one-to-one replacement.

- Move `max`, `readonly`, `resettable`, and `tabindex` defaults to explicit per-instance inputs or an application
  wrapper when a shared policy is still required.
- `provideDfRatingConfig()` configures only the internationalized `ariaLabel` and `ariaValueText` defaults.
- Audit schematic-added `max="10"` values against any custom legacy `config.max`; replace them with the actual intended
  maximum.

This TODO is marked `[human]`. Keep it until the effective defaults have been verified across the application.

### `rating.style`

The schematic found a CSS or SCSS selector that references the legacy rating host or custom-template classes.

Human review only. AI must not investigate or change this TODO or any stylesheet. The mapping below is for manual
migration.

| Legacy selector           | New selector or API | Notes                                                                                      |
| ------------------------- | ------------------- | ------------------------------------------------------------------------------------------ |
| `ngb-rating`              | `df-rating`         | Host layout styles may still apply, but review spacing and new size handling.              |
| `.df-rating-decimal`      | No replacement      | Remove with the legacy star template; fractional star rendering is built in.               |
| `.df-rating-decimal-half` | No replacement      | Remove with the legacy star template.                                                      |
| `.df-rating-tiny`         | Custom summary      | There is no compact rating appearance; use an accessible app-owned icon and numeric score. |

Do not retarget custom glyph, color, internal-star, invalid-state, or disabled-state selectors without checking the
new rendered DOM and supported public API.

## Validation

After AI-assisted rating migration:

1. Confirm no unexpected `ngb-rating`, `NgbRating`, `NgbRatingModule`, or `NgbRatingConfig` usages remain.
2. Confirm every migrated rating has the intended maximum and reset behavior.
3. Run the narrowest useful typecheck or build for the affected project.
4. Exercise interactive, read-only, disabled, form-bound, fractional, and compact-summary cases that the project uses.
