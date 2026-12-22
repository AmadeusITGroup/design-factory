---
category: containers
title: Modal
description: A2UI Modal component mapped to the Design Factory modal
layout: v2
since: DF v23.0
id: modal
support: Override
accessibility: false
specification: /components/modal
---

Renders the Design Factory [`df-modal`](/components/modal) from `@design-factory/angular/modal`. The A2UI `trigger` component is rendered inline and opens the modal, the `content` component is rendered in the `df-modal-body` and the optional `actions` component in the footer. Always provide a cancel or dismiss option next to the primary action.

# Example

<df-demo-a2ui-modal />

# Prop mapping

| A2UI prop                    | Type                                        | DF binding                            | Notes                                                                                                                 |
| ---------------------------- | ------------------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `trigger`                    | component id                                | trigger wrapper                       | Required. A click opens the modal. A non-interactive trigger gets `role="button"` and Enter/Space.                    |
| `content`                    | component id                                | `df-modal-body`                       | Required. Rendered in the modal body.                                                                                 |
| `title`                      | string or dynamic value                     | `df-modal-header`                     | Required. Design Factory addition. It is the modal heading and names the dialog.                                      |
| `actions`                    | component id                                | `df-modal-actions`                    | Optional Design Factory addition. Rendered in the modal footer, usually a `Row` of `Button`s.                         |
| `modalType`                  | `default` \| `info` \| `warning` \| `error` | `[type]`                              | Optional Design Factory addition. Defaults to `default` when omitted. Other values are rejected by schema validation. |
| `width`                      | `sm` \| `md` \| `lg` \| `xl`                | `[width]`                             | Optional Design Factory addition. Defaults to `md` when omitted. Other values are rejected by schema validation.      |
| `@accessibility.label`       | string or dynamic value                     | `aria-label` on the `<dialog>`        | The `title` heading names the dialog and takes precedence. The trigger keeps its own name.                            |
| `@accessibility.description` | string or dynamic value                     | `aria-description` on the `<dialog>`  | Also marks `df-modal`, with `role="group"` when set.                                                                  |
| `weight`                     | number                                      | `[style.flex]` on the trigger wrapper | The `df-modal` overlay has no layout box.                                                                             |

# Styling

The upstream `--a2ui-modal-*` variables (`--a2ui-modal-background`, `--a2ui-modal-padding`, `--a2ui-modal-border-radius`, `--a2ui-modal-box-shadow` and `--a2ui-modal-backdrop-bg`) are not mapped: `df-modal` applies its own Design Factory surface, padding, radius, shadow and backdrop. The shared theme variables do not change it either, so no `--a2ui-*` variable affects the modal.

# Limitations

| Limitation                                                 | Reason                                                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Footer actions do not close the modal                      | An action is dispatched to the application. The user closes the modal with the header close button or Escape. |
| No dismissal policy (`disableUserDismissal`, close button) | The Design Factory default (dismissible, with a close button) is used.                                        |
