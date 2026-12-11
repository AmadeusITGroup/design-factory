# Toggle

## API

Import the standalone exports from `@design-factory/angular/toggle`.

`<df-toggle>` is the single public component, rendering a native `<input type="checkbox" role="switch">` internally.
Projected content - typically the on/off state text - renders inline-end of the switch. The component owns no label.

```html
<df-toggle id="connection" [(checked)]="connected" size="md" [disabled]="loading()" aria-label="Connection">
  {{ connected() ? 'On' : 'Off' }}
</df-toggle>

<!-- bare, no content -->
<df-toggle [(checked)]="connected" />

<!-- signal forms, recommended -->
<df-toggle [formField]="signalForm.connected" />

<!-- reactive / template-driven, compatibility only -->
<df-toggle [formControl]="connectedControl" />
```

| Input             | Type                   | Default                   | Description                                                           |
| ----------------- | ---------------------- | ------------------------- | --------------------------------------------------------------------- |
| `id`              | `string`               | Generated `dfId-[number]` | Forwarded to the internal `<input>`.                                  |
| `checked`         | `boolean`              | `false`                   | A `model()`, two-way bindable as `[(checked)]`.                       |
| `size`            | `'sm' \| 'md' \| 'lg'` | Form field's size, `md`   | Inherited from `DfFormFieldControl`.                                  |
| `required`        | `boolean`              | Attached control's value  | Inherited. Drives an associated `<df-label>`'s indicator only.        |
| `disabled`        | `boolean`              | `false`                   | Written by the form when one is attached - see [Disabled](#disabled). |
| `aria-label`      | `string \| null`       | `null`                    | Complete accessible name; projected content is not appended.          |
| `aria-labelledby` | `string \| null`       | `null`                    | Forwarded as-is. Preferred when a visible label exists.               |

| Output / method   | Description                                                                  |
| ----------------- | ---------------------------------------------------------------------------- |
| `checkedChange`   | `boolean`, from `model()`; emits on every change.                            |
| `touch`           | `void`, on blur. Angular binds it to mark the control touched.               |
| `focus(options?)` | Focuses the internal `<input>`, so `field().focusBoundControl()` reaches it. |

### Forms

`DfToggle` implements the signal-forms `FormCheckboxControl` contract, which also drives reactive and template-driven
forms. Signal forms are recommended; `[formControl]` / `formControlName` / `[(ngModel)]` work for compatibility.
Combining `[formField]` with any of them throws `NG01913`.

`value` two-way syncs with `checked`, `disabled()` rules disable the `<input>`, blur marks the field touched, and
`focusBoundControl()` focuses the switch. `invalid` and `readonly` are not reflected (meaningless for a switch); a
`required()` rule validates and drives the `<df-label>` indicator but emits no `aria-required`.

### Disabled

One channel - the `disabled` input - written either by the consumer (`[disabled]="loading()"`, no form attached) or by
Angular from the control state. **Do not bind `[disabled]` on a form-attached toggle**: both writers target the same
input and the last one in the change-detection cycle wins. Under `[formField]` use a `disabled()` rule; a template
binding there is rejected with `NG8022`.

### Interaction

- **Space** toggles; **Tab / Shift+Tab** move focus. Disabled toggles are not focusable and ignore all input.
- Clicking the switch or the projected content toggles it. Clicking an associated `<df-label>` does **not** - the label
  is associated through `aria-labelledby`, not `for`, so it is no native click target.

### Labeling

Without an accessible name, axe's `label` rule fails. Prefer `<df-label [for]="…">` with a template reference: it
associates the label with the toggle instance, so the label inherits its `size` and you set it once. `aria-labelledby`
associates nothing, so the size has to be repeated on both. Use `aria-label` only when no visible label exists.

```html
<df-label [for]="connectionToggle">Connection</df-label>
<df-toggle #connectionToggle [(checked)]="connection">{{ connection() ? 'Enabled' : 'Disabled' }}</df-toggle>

<df-label id="connection-label" size="lg">Connection</df-label>
<df-toggle size="lg" [(checked)]="connection" aria-labelledby="connection-label">
  {{ connection() ? 'Enabled' : 'Disabled' }}
</df-toggle>

<!-- no visible label -->
<df-toggle [(checked)]="connection" aria-label="Connection" />
```

Applied internally: `role="switch"`, `id`, the forwarded `aria-label` / `aria-labelledby`, and `aria-describedby` on the
content wrapper. `aria-checked`, `aria-disabled`, `aria-required` and `tabindex` are omitted as redundant with native
checkbox semantics, per the WAI-ARIA APG.

## ADR

- **Single component, no label ownership.** Consumers pair the toggle with a sibling `<df-label>`.
- **On/off text is projected, not an input.** The component does not enforce the content shape.
- **Projected content is `aria-describedby`, never the name.** As `aria-labelledby` wins over `aria-label`, using it as
  the name would rename the switch to its state ("Off") instead of its purpose.
- **Host clicks are forwarded to the `<input>`**, making the state text a click target while keeping the content a
  plain `<span>`. A wrapping `<label>` would add a second, competing accessible name.
- **`FormCheckboxControl` only, no `ControlValueAccessor`.** Both form APIs prefer a CVA and only fall back to the
  custom-control integration when there is none, so omitting it is what makes the contract live - and that integration
  covers `checked`, `touch` and field-state writing for both APIs. The dropped CVA was dead code needing hand-written
  accessor methods plus an `ngControl.valueAccessor = this` assignment to dodge an `NG_VALUE_ACCESSOR` DI cycle.
- **`disabled` is one input, written by the form**, per Angular's own model for custom controls: no component code, one
  source of truth in the DOM. Trade-off: binding it on a form-attached toggle conflicts instead of adding a constraint.
- **`focus()` implemented, `reset()` not.** Angular's fallback focuses the host, which has no `tabindex`. `reset()` is
  for un-parsed intermediate text (a partially typed date); a checkbox has none, so the default is correct.
- **No inputs for `invalid`, `readonly`, `touched`, `dirty`, `pending`.** A field state only reaches the DOM through an
  input of that name, and none of these has an observable effect on a toggle. `required` is inherited but deliberately
  not forwarded to the `<input>`; forms validators already cover validation.
- **Sizing uses the component's `size` input.**
- **The toggle uses the primary color.** Angular forms manage submission, so the component has no `name` input.
