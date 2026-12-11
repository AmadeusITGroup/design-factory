# Badge

Read-only `df-badge` component for status, notification, or supplementary information. Interactive and closable
variants are provided by `df-tag` and `df-tag-button` in `@design-factory/angular/tag`.

## API

```html
<df-badge
  [type]="'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'tip' | 'chromatic1' | 'chromatic2' | 'white'"
  [size]="'sm' | 'md' | 'lg'"
  [appearance]="'solid' | 'dot'"
>
  Label
</df-badge>
```

### Inputs

| Input        | Type                                                                                                            | Default   | Description                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------- |
| `type`       | `'success' \| 'info' \| 'warning' \| 'danger' \| 'neutral' \| 'tip' \| 'chromatic1' \| 'chromatic2' \| 'white'` | `'info'`  | Semantic type of the badge.                                                         |
| `size`       | `'sm' \| 'md' \| 'lg'`                                                                                          | `'md'`    | Badge size.                                                                         |
| `appearance` | `'solid' \| 'dot'`                                                                                              | `'solid'` | Visual appearance. The dot is decorative; projected content stays the visible text. |

### Outputs and methods

None. `df-badge` has no interaction.

### Examples

```html
<!-- minimal badge (info, md, solid) -->
<df-badge>Draft</df-badge>

<!-- appearances -->
<df-badge type="success">Approved</df-badge>
<df-badge type="warning" appearance="dot">Pending</df-badge>

<!-- sizes -->
<df-badge size="sm">Small</df-badge>
<df-badge size="lg">Large</df-badge>

<!-- with a consumer-projected icon -->
<df-badge type="danger"><df-icon class="fa-light fa-minus-octagon" /> Error</df-badge>
```

```ts
// types
type DfBadgeType =
  'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'tip' | 'chromatic1' | 'chromatic2' | 'white';
type DfBadgeSize = 'sm' | 'md' | 'lg';
type DfBadgeAppearance = 'solid' | 'dot';

// standalone imports
import { DfBadge } from '@design-factory/angular/badge';
imports: [DfBadge];
```

## Notes

- The projected content is the badge text and its accessible name. With `appearance="dot"`, a decorative,
  `aria-hidden` div renders the dot; keep a meaningful text label.
- Type and color must never be the only carrier of meaning: always provide text that conveys the status.
- Icons are projected content. A leading icon is spaced from the label with `--df-spacing-2`.
- `type="white"` is meant for dark or colored surfaces.
- The component does not set outer spacing. Apply spacing on the surrounding layout or on the `<df-badge>` host.

## ADR

- The read-only `df-badge`, closable `df-tag`, and interactive `df-tag-button` each have distinct semantics. Tags live
  in the `@design-factory/angular/tag` entrypoint.
- `df-badge` never gets interaction: no role, no `tabindex`, no output, no close action. Interactive or removable
  labels must use `df-tag` / `df-tag-button`.
- There is no `disabled` input: a badge cannot be disabled on its own. It gets the disabled look when it sits, at any
  depth, inside a disabled interactive host: `button:disabled`, `a` / `[role='button']` / `[role='tab']` with
  `aria-disabled="true"`, or `.df-card-disabled` (for example a disabled button, card or tab); add `.df-disabled` on the
  container to opt in.
- `appearance="dot"` is only available on `df-badge`: a dot marker is a read-only status indicator.
- Appearance ownership: a badge can only be `solid` or `dot`, while a tag (`df-tag` / `df-tag-button`) can only be `soft`
  or `outline`.
- The visual axes are typed inputs (`type`, `size`, `appearance`) instead of utility classes. Arbitrary colors,
  `light`, `xl`, and "color-mix" icon classes are not part of the typed API.
- The default `appearance` is `solid` for `df-badge`, whereas `df-tag` and `df-tag-button` default to `soft`.
- No headless core: the component has no behavior beyond host classes.
- The `lg` size height is 32px for badges, tags, and tag buttons.
- Styles come from `@design-factory/components-styles/badge` and are driven by host classes reusing the
  `--df-badge-*` tokens. There is no dependency on Bootstrap `.badge` or `bg-*` classes.
