# Tag

`df-tag` and `df-tag-button` components for removable and interactive labels. They share the visual vocabulary of
`df-badge` (`@design-factory/angular/badge`), which stays read-only.

## API

### `df-tag`

```html
<df-tag
  [type]="'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'tip' | 'chromatic1' | 'chromatic2' | 'white'"
  [size]="'md' | 'lg'"
  [appearance]="'soft' | 'outline'"
  [disabled]="boolean"
  [closable]="boolean"
  [tabindex]="number"
  [aria-label]="string"
  (closeRequested)="onClose()"
>
  Label
</df-tag>
```

#### Inputs

| Input        | Type                                                                                                            | Default  | Description                                                                                                    |
| ------------ | --------------------------------------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| `type`       | `'success' \| 'info' \| 'warning' \| 'danger' \| 'neutral' \| 'tip' \| 'chromatic1' \| 'chromatic2' \| 'white'` | `'info'` | Semantic type of the tag.                                                                                      |
| `size`       | `'md' \| 'lg'`                                                                                                  | `'md'`   | Tag size.                                                                                                      |
| `appearance` | `'soft' \| 'outline'`                                                                                           | `'soft'` | Visual appearance. `solid` and `dot` are reserved for `df-badge`.                                              |
| `disabled`   | `boolean`                                                                                                       | `false`  | Removes the tag from the tab order, blocks the close action and applies the disabled appearance.               |
| `closable`   | `boolean`                                                                                                       | `true`   | When `false`, the tag is a passive label: no close control, no `Delete`/`Backspace` shortcuts and no tab stop. |
| `tabindex`   | `number`                                                                                                        | `0`      | Tab order when enabled. Use `-1` to exclude the tag from sequential keyboard navigation.                       |
| `aria-label` | `string`                                                                                                        | Required | Localized message announced when the tag is focused; describes its actions.                                    |

#### Outputs

| Output           | Payload | Description                                                                                                              |
| ---------------- | ------- | ------------------------------------------------------------------------------------------------------------------------ |
| `closeRequested` | `void`  | Emitted when the close button is clicked or `Delete`/`Backspace` is pressed on the focused tag. The parent owns removal. |

#### Methods

| Method                                | Description                                              |
| ------------------------------------- | -------------------------------------------------------- |
| `focus(options?: FocusOptions): void` | Focuses the tag container. Does nothing when `disabled`. |

### `df-tag-button`

```html
<df-tag-button
  [type]="'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'tip' | 'chromatic1' | 'chromatic2' | 'white'"
  [size]="'md' | 'lg'"
  [appearance]="'soft' | 'outline'"
  [disabled]="boolean"
  [aria-label]="string"
  (click)="onClick()"
>
  Label
</df-tag-button>
```

#### Inputs

| Input        | Type                                                                                                            | Default  | Description                                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------- |
| `type`       | `'success' \| 'info' \| 'warning' \| 'danger' \| 'neutral' \| 'tip' \| 'chromatic1' \| 'chromatic2' \| 'white'` | `'info'` | Semantic type of the tag button.                                                                    |
| `size`       | `'md' \| 'lg'`                                                                                                  | `'md'`   | Tag button size.                                                                                    |
| `appearance` | `'soft' \| 'outline'`                                                                                           | `'soft'` | Visual appearance. `solid` and `dot` are reserved for `df-badge`.                                   |
| `disabled`   | `boolean`                                                                                                       | `false`  | Removes the tag button from the tab order and blocks the primary action.                            |
| `aria-label` | `string`                                                                                                        | Required | Localized message announced when the tag button is focused; describes its action (`Enter`/`Space`). |

#### Outputs

| Output / event | Payload      | Description                                                                                                   |
| -------------- | ------------ | ------------------------------------------------------------------------------------------------------------- |
| `(click)`      | `MouseEvent` | Click on the primary button (pointer) or `Enter`/`Space` on the focused container. Not emitted when disabled. |

#### Methods

| Method                                | Description                                                     |
| ------------------------------------- | --------------------------------------------------------------- |
| `focus(options?: FocusOptions): void` | Focuses the tag button container. Does nothing when `disabled`. |

### Examples

```html
<!-- removable value -->
<df-tag type="warning" aria-label="Warning. Press Delete to remove" (closeRequested)="remove('warning')"
  >Warning</df-tag
>

<!-- interactive -->
<df-tag-button type="info" aria-label="Info. Press Enter to select" (click)="select('info')">Info</df-tag-button>

<!-- disabled -->
<df-tag-button type="success" disabled aria-label="Success" (click)="select('success')">Success</df-tag-button>
<df-tag disabled aria-label="Paris">Paris</df-tag>
```

```ts
// types
type DfTagType = DfBadgeType;
type DfTagSize = Exclude<DfBadgeSize, 'sm'>;
type DfTagAppearance = 'soft' | 'outline';

// standalone imports
import { DfTag, DfTagButton } from '@design-factory/angular/tag';
imports: [DfTag, DfTagButton];

// programmatic API
this.tag().focus();
```

## Notes

| Case                    | Rendered elements                         | Tab stops | Keys                           |
| ----------------------- | ----------------------------------------- | --------- | ------------------------------ |
| `df-tag`                | label `<span>` + close `<span>`           | host      | `Delete`/`Backspace` close     |
| `df-tag-button`         | primary `<span>`                          | host      | `Enter`/`Space` primary action |
| Disabled tag/tag button | same elements, actions explicitly blocked | none      | none                           |

- `aria-label` is supplied by the consumer and should name the value and describe the keys, for example `Success. Press Enter to select` (`df-tag-button`) or `Warning. Press Delete to remove` (`df-tag`).
- Content projected into `df-tag-button` is rendered inside the primary action span: it must not contain links, buttons,
  form controls, or elements with `tabindex`.
- After a tag is removed, moving focus to a sensible target and announcing the removal is the parent's responsibility
  (a future `df-tagset` container is planned for this).
- Color must never be the only carrier of meaning; keep a meaningful text label.
- The components do not set outer spacing. Apply spacing on the surrounding layout or on the host.

## ADR

- Components are split by semantics instead of adding interaction to `df-badge`: `df-tag` is a removable label by
  default (passive with `[closable]="false"`); `df-tag-button` is always interactive and never closable: it is only clickable.
- The host element is the single focus target (`tabindex="0"`, no `tabindex` when disabled).
  Internal primary and close action surfaces are non-focusable spans with `aria-hidden="true"` and no interactive roles
  or `tabindex`. Native buttons with `tabindex="-1"` would remain focusable descendants of the interactive host.
  The host handles `keydown`: `Enter`/`Space` click the primary action span (`df-tag-button`) and
  `Delete`/`Backspace` emit `closeRequested` (`df-tag`).
- The consumer provides `aria-label`, the screen reader message that announces the available actions. `df-tag` has
  `role="group"` (passive label); `df-tag-button` has `role="button"` because its host is the primary action. Keys that close the tag are advertised with
  `aria-keyshortcuts="Delete Backspace"` (`df-tag` only).
- Pointer activation focuses the enabled host before emitting an action. Disabled actions are explicitly guarded;
  spans do not provide native button disabled behavior. Styling follows the host's `aria-disabled` state.
- Action spans keep their pressed color while the pointer is held down. Unlike the former native buttons, they do not
  lose `:active` when focus moves to the host.
- The close control is internal to `df-tag`: its cross icon is not customizable. It is always a sibling rendered after the label, never nested inside it.
- The close button stops click propagation, so closing never triggers a clickable ancestor.
- `closeRequested` signals intent only: the component does not hide or remove itself.
- `df-tag-button` primary activation is the native bubbling `(click)` on the host; there is no custom output. Any click
  whose target is the host itself, and any click while disabled, is stopped in the capture phase, so host `(click)`
  handlers only see primary-button activation.
- `DfTagType` and `DfTagSize` derive from the badge types to keep one vocabulary. Tags only support the `md` (default) and
  `lg` sizes: the badge `sm` size is intentionally excluded (`DfTagSize` is `Exclude<DfBadgeSize, 'sm'>`).
- The default `appearance` is `soft` for `df-tag` and `df-tag-button` (whereas `df-badge` defaults to `solid`): tags
  are labels or filters that sit alongside content, so the lighter style is the default; use `outline` explicitly when
  needed.
- Appearance ownership: a tag (`df-tag` / `df-tag-button`) can only be `soft` or `outline`, while a badge can only be
  `solid` or `dot`. `solid` and `dot` are not available on tags, and `DfTagAppearance` is declared independently of
  `DfBadgeAppearance`.
- Heights: `md` is 24px and `lg` is 32px (changed from 30px).
- No headless core: behavior is limited to host keyboard handling, pointer action spans, and host classes.
