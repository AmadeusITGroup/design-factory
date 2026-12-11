---
order: 2
---

# Basic Usage

Use `<df-toggle>` with two-way `[(checked)]` binding for a simple signal-driven control. Any projected content
renders inline-end of the switch and is typically the on/off state text. Clicking it toggles the switch.

<df-demo-toggle-basic-wrapped layout="compact"></df-demo-toggle-basic-wrapped>

# Form Integration

`<df-toggle>` implements the signal-forms `FormCheckboxControl` contract. Bind a field with `[formField]` and the
checked state, the disabled state and the touched state stay in sync with it. Please refer to [Angular documentation](https://angular.dev/essentials/signal-forms) for more details.

<df-demo-toggle-signal-forms-wrapped layout="compact"></df-demo-toggle-signal-forms-wrapped>

<df-md-alert type="warning" title="Reactive and template-driven forms are supported, but not recommended">

The same `FormCheckboxControl` contract also drives reactive and template-driven forms, so `<df-toggle>` works with
`[formControl]`, `formControlName` and `[(ngModel)]`. This exists for compatibility with applications that have not
moved to signal forms yet; prefer `[formField]` for new code.

</df-md-alert>

<df-demo-toggle-form-control-wrapped layout="compact"></df-demo-toggle-form-control-wrapped>

# Labeling

`<df-toggle>` does not own a label. There are two ways to label it:

- **`<df-label [for]="…">`** — pairs a standalone `<df-label>` with the toggle's template reference.
- **`aria-labelledby`** — points the toggle to the `id` of a `<df-label>`.

In both cases, clicking the label will not toggle the switch. The projected content is treated as `aria-describedby`,
providing additional context (e.g. the current state).

For edge cases where no visible label exists, use `aria-label` directly on the toggle (see guidelines).

<df-demo-toggle-labeling-wrapped layout="compact"></df-demo-toggle-labeling-wrapped>

Prefer `<df-label [for]="…">` with a template reference: it associates the label with the toggle instance, so the
label inherits the toggle `size` and you only have to set it once. With `aria-labelledby` there is no association, so
the label keeps its own size and you have to repeat it on both elements.

<df-demo-toggle-labeling-size-wrapped layout="compact"></df-demo-toggle-labeling-size-wrapped>
