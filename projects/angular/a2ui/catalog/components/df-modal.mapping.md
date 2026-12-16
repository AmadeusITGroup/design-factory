# A2UI Modal to Design Factory mapping

Status: DF override.

Renderer: `DfModalComponent`, delegating to the Design Factory modal (`<df-modal>`,
`df-modal-header`, `df-modal-body`) from `@design-factory/angular/modal`.

Api: `DfModalApi` (see `df-modal.api.ts`) — the upstream `ModalApi` extended with optional,
backward-compatible props that surface DF modal capabilities.

| A2UI prop                    | Type                    | DF binding                                              | Notes                                                                                              |
| ---------------------------- | ----------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `trigger`                    | component id            | `a2ui-v09-component-host` in the trigger area; `open()` | Click opens; a non-interactive trigger (Text, Icon) gets `role=button`, `tabindex=0`, Enter/Space. |
| `content`                    | component id            | `a2ui-v09-component-host` inside `<df-modal-body>`      | Rendered in the DF modal body.                                                                     |
| `title` _(DF-extended)_      | string or dynamic value | `<df-modal-header>` text                                | Required modal heading; it names the dialog.                                                       |
| `actions` _(DF-extended)_    | component id            | `<df-modal-actions>` after `<df-modal-body>`            | Optional footer, usually a Row of Buttons. Actions do not close the modal by themselves.           |
| `modalType` _(DF-extended)_  | string                  | DF modal `type`                                         | `default` \| `info` \| `warning` \| `error`. Clamped; unknown → `default`.                         |
| `width` _(DF-extended)_      | string                  | DF modal `width`                                        | `sm` \| `md` \| `lg` \| `xl`. Clamped; unknown → `md`.                                             |
| `@accessibility.label`       | string or dynamic value | `aria-label` on the `<dialog>`                          | The dialog is named by the `title` heading when there is one; the trigger keeps its own name.      |
| `@accessibility.description` | string or dynamic value | `aria-description` on the `<dialog>`                    | The A2UI host also marks `df-modal` (with `role="group"` when set).                                |
| `weight`                     | number                  | `[style.flex]` on the trigger wrapper                   | The df-modal overlay itself has no layout box                                                      |

## API gap analysis (df-modal vs A2UI Modal)

The baseline A2UI `ModalApi` exposes only `trigger`, `content`, `@accessibility` and `weight`.
`@design-factory/angular/modal` offers considerably more. Findings:

**Added (valuable and a clean fit for the declarative model):**

- `title` → `<df-modal-header>`, required (the Modal guidelines always include the header, and the
  component is not released yet). It accepts the same dynamic-string form as `@accessibility.label`.
- `actions` → `<df-modal-actions>`, an optional child reference (same schema as the Card slots).
- `modalType` → DF `type` (`default`/`info`/`warning`/`error`). Drives the DF status icon and
  dialog role; a `z.enum` value that fits declaratively. Other values are rejected by schema validation.
- `width` → DF `width` (`sm`/`md`/`lg`/`xl`). A declarative size preset (`z.enum`). Other values are rejected by schema validation.

`modalType` and `width` are `z.enum` props, declared with `zod/v3` to match the Zod instance the
upstream schema is built with. They accept only the values listed above; an unknown value fails
schema validation and never reaches the renderer. These props cannot be data-bound, so the
renderer's own clamp to the DF set is only a defensive guard.

**Deferred (valuable but not a clean fit yet):**

- `disableUserDismissal` / `hideCloseButton` → boolean dismissal policy. Valuable, but a faithful
  boolean cannot be added to the schema without introducing a Zod dependency to this package
  (the upstream v3 instance exposes no boolean base here). Deferred to avoid a dependency change
  in a renderer split. The DF default (dismissible with a close button) is a safe baseline.
- `animated`, `ariaCloseButtonLabel`, `role`, `centered` toggle → low incremental value for
  agent-generated surfaces; left at DF defaults (`centered` is off, as the Modal guidelines say the modal is not vertically centered by default).

## Component variables

The upstream Modal renderer reads `--a2ui-modal-background`, `--a2ui-modal-padding`,
`--a2ui-modal-border-radius`, `--a2ui-modal-box-shadow` and `--a2ui-modal-backdrop-bg`.
They are not remapped in this override because the DF modal provides its own themed
surface, padding, radius, shadow and backdrop through `<df-modal>`, so no `--a2ui-*` variable
affects the modal.
