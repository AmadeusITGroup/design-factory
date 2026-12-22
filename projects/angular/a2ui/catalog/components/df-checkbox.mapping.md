# A2UI CheckBox (1.0) mapping

Status: DF override.

Renderer: `DfCheckBoxComponent`, using `df-checkbox` from `@design-factory/angular/checkbox`.

The override delegates to the Design Factory `df-checkbox` component. The A2UI `value` prop
maps to the `checked` model (read one-way `[checked]`, write via `(checkedChange)`) and the
A2UI `label` is rendered as the checkbox's projected content. `df-checkbox` owns its own
native input, label association and accent styling, so no Bootstrap `form-check` markup is
rendered. The checkbox sits inside a `df-form-field`, as the checkbox guidelines require ("always used inside a
Form Field"), which also hosts the `df-error` messages.

## Schema extension (DF-specific)

`DfCheckBoxApi` (in `df-checkbox.component.ts`) extends the upstream `CheckBox` schema with two
optional dynamic-boolean props that `df-checkbox` supports and the upstream schema never
exposed. The extension is additive and backward-compatible (both props are optional), and the
upstream `CheckBox` name is preserved so existing surfaces are unaffected:

- `disabled` — disables the checkbox (`[disabled]` on `df-checkbox`).
- `indeterminate` — renders the tri-state indeterminate visual (`[indeterminate]`), useful for
  "select all" summaries.

## Prop mapping

| A2UI prop                    | Type                                | DF binding                                                                                                                                  | Notes                                                                                        |
| ---------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `label`                      | string or dynamic value (required)  | Projected content of `df-checkbox`                                                                                                          | Rendered as the checkbox's associated label.                                                 |
| `value`                      | boolean or dynamic value (required) | `[checked]` on `df-checkbox`; `(checkedChange)` writes back via `onUpdate`                                                                  | Reflects the checked state.                                                                  |
| `disabled`                   | boolean or dynamic value (DF)       | `[disabled]` on `df-checkbox`                                                                                                               | DF extension, optional.                                                                      |
| `indeterminate`              | boolean or dynamic value (DF)       | `[indeterminate]` on `df-checkbox`                                                                                                          | DF extension, optional.                                                                      |
| `@checks`                    | array (optional)                    | A `required` check sets `[required]` on `df-checkbox`; the messages of failed checks are shown through `df-error` (when `isValid` is false) | The mandatory indicator comes from `df-checkbox`; validity still comes from the A2UI checks. |
| `@accessibility.label`       | string or dynamic value             | `aria-label` on the native checkbox via `[aria-label]` of `df-checkbox`                                                                     | Forwarded through the DF control API: A2UI cannot write to the inner input.                  |
| `@accessibility.description` | string or dynamic value             | `aria-describedby` on the native checkbox, pointing to a visually hidden element                                                            | Forwarded through the DF control API.                                                        |
| `weight`                     | number                              | `[style.flex]` on a wrapper `div`                                                                                                           | Layout flex weight; the inline `df-checkbox` keeps its own size.                             |

## API-gap: deferred DF features

- `size` (`sm`/`md`/`lg`) — a visual-only input. Sizing is cross-cutting across every form
  component and has no A2UI vocabulary yet, so it is deferred rather than added piecemeal here.

## Component variables

No `--a2ui-*` variable affects this component: `df-checkbox` applies its own Design Factory border,
radius, label weight and accent styling directly, so the component-level `--a2ui-checkbox-*`
variables are not mapped and no partial is shipped.

## Validation

Run `npm run test:a2ui` (covers `df-checkbox.component.spec.ts` and `df-a2ui-inputs.spec.ts`).
Manual visual check: render a CheckBox inside a `.df-a2ui-theme` container and verify the
checked appearance matches the DF primary accent color.
