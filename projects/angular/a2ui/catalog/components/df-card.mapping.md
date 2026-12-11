# A2UI Card (A2UI 1.0) to DF mapping

Status: DF override with DF schema extension.

Renderer: `DfCardComponent`, delegating to `df-card` / `df-card-header` / `df-card-subtitle` /
`df-card-body` from `@design-factory/angular/card`.

Component file: `df-card.component.ts`
API file: `df-card.api.ts` (`DfCardApi`, extends upstream `CardApi`)
A2UI Api name: `Card` (CardApi.name)
Catalog key: `card`

## Schema extension

The upstream A2UI `CardApi` exposes a single `child` content slot. `DfCardApi` extends it with two
optional string props so the override can use the richer DF card anatomy:

| Added prop | Type                          | Maps to            |
| ---------- | ----------------------------- | ------------------ |
| `media`    | `string` (component id), opt. | `dfCardMedia`      |
| `title`    | `string` optional             | `df-card-header`   |
| `subtitle` | `string` optional             | `df-card-subtitle` |
| `caption`  | `string` (component id), opt. | `df-card-caption`  |
| `actions`  | `string` (component id), opt. | `df-card-actions`  |

The extension is additive: a Card authored with only `child` renders unchanged (no header,
media, caption or actions). The text slots (`title`, `subtitle`) take plain strings; the
presentational slots (`media`, `caption`, `actions`) take A2UI child component ids so the Card
stays a container composed of other A2UI components.

## Prop mapping

| A2UI prop                    | Type                       | DF binding                                 | Notes                                                |
| ---------------------------- | -------------------------- | ------------------------------------------ | ---------------------------------------------------- |
| `media`                      | string (DF ext., comp. id) | `dfCardMedia`                              | Rendered flush with the card edges, above the header |
| `title`                      | string (DF extension)      | `df-card-header`                           | Header is rendered only when `title` is set          |
| `subtitle`                   | string (DF extension)      | `df-card-subtitle`                         | Rendered inside the header, after the title          |
| `child`                      | `string` (component id)    | `<a2ui-v09-component-host [componentKey]>` | Rendered inside `df-card-body`                       |
| `caption`                    | string (DF ext., comp. id) | `df-card-caption`                          | Rendered inside the body, after the child            |
| `actions`                    | string (DF ext., comp. id) | `df-card-actions`                          | Rendered below the body for links or buttons         |
| `@accessibility.label`       | dynamic string             | `aria-label` on `df-card`                  | On `df-card`; adds `role="group"` when set.          |
| `@accessibility.description` | dynamic string             | `aria-description` on `df-card`            | On `df-card`; adds `role="group"` when set.          |
| `weight`                     | number                     | `[style.flex]` on `df-card`                | Layout flex weight.                                  |

## Styling

The DF `df-card` component carries the card's visual styling and DF tokens (padding, border,
radius, surface color) via its own `@design-factory/components-styles/card` styles, so no
component-level token bridge (`--a2ui-card-*`) is required for this override.

## Unmapped props and gaps

- `@accessibility`: applied on the `df-card` element through `a2uiAccessibilityTarget`, which also gets `role="group"` when a label or description is set.
- `weight`: applied as `[style.flex]` on the `df-card` element.
- `df-card` also supports media, caption and actions sections; these are not yet exposed through the
  A2UI Card schema.
