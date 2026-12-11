# Dropdown

## API

Import the standalone menu, toggle, and item directives from `@design-factory/angular/dropdown`.

```ts
import {
  DfDropdown,
  DfDropdownItemButton,
  DfDropdownItemLink,
  DfDropdownToggle
} from '@design-factory/angular/dropdown';
```

```html
<button [dfDropdownToggle]="menu" appearance="solid">Label</button>
<df-dropdown #menu placement="bottom-start bottom-end top-start top-end" size="md">
  <a dfDropdownItem href="/option-1" [active]="true">Option 1</a>
  <a dfDropdownItem href="/option-disabled" disabled>Option 1 disabled</a>
  <df-separator />
  <button dfDropdownItem (click)="onOption2()">Option 2</button>
  <button dfDropdownItem (click)="onOption2Disabled()" disabled>Option 2 disabled</button>
</df-dropdown>
```

The Angular dropdown is composed of multiple sub-components:

- `dfDropdownToggle` (toggle button)
- `df-dropdown` (menu container)
- `dfDropdownItem` (menu item rendered in the markup - link or button)
- `df-separator` (visual separator — import `DfSeparator` from `@design-factory/angular/separator`)

### `dfDropdownToggle`

Note: some of these props are managed by the Angular button component (appearance, size, disabled, ...). See [Button](../button/README.md).

**Inputs:**

- `dfDropdownToggle` (`DfDropdown`) — Associates the toggle element with the target dropdown instance.
- `iconOnly` (`boolean`, default: `false`) — When true, hides the chevron arrow for icon-only dropdown buttons.

**Icon-only dropdowns:**

To create an icon-only dropdown (without the chevron arrow), add the `iconOnly` attribute:

```html
<button [dfDropdownToggle]="menu" iconOnly aria-label="More options">
  <df-icon class="fa-light fa-ellipsis-v" />
</button>
```

The `df-btn-icononly` class is automatically applied to provide square button dimensions.

### `df-dropdown`

**Inputs:**

- `opened` (`boolean`, default: `false`) — Controls whether the dropdown is open.

- `size` (`'sm' | 'md' | 'lg'`, default: `'md'`) — Visual size configuration for the items.
- `placement` (array or space-separated string) — Floating UI placements. The default order is `bottom-start bottom-end top-start top-end`.
- `container` (`'body' | null`, default: `null`) — Where the menu is appended. `'body'` appends the menu to
  `document.body`, or to the closest open dialog when the toggle is inside one, to escape stacking-context (`z-index`)
  issues. With `null`, the menu is rendered where the dropdown is declared. The positioning strategy is
  `position: absolute`.
- `role` (`'menu' | 'listbox' | 'tree' | 'grid' | 'dialog' | null`, default: `null`) — Applies the matching
  `aria-haspopup` value to the toggle and `role` to the rendered popup. When `null`, neither attribute is rendered, as
  the dropdown content can be arbitrary.

**Outputs:**

- `openedChange` (`boolean`) — Emitted when the open state changes (`true` when opened, `false` when closed).

### `dfDropdownItem`

- `disabled` (`boolean`, default: `false`) — Disables interaction.
- `active` (`boolean`, default: `false`) — Displays the item in its active state.
- `role` (`string | null`, default: `null`) — Overrides the role derived from the dropdown.

Items automatically receive `menuitem`, `option`, or `treeitem` for a dropdown role of `menu`, `listbox`, or `tree`,
respectively. An explicit item role takes precedence; use `[role]` for dynamic overrides. For `grid`, `dialog`, or an
unset dropdown role, no item role is assigned automatically. Supply the structure, states, and roles appropriate to the
chosen pattern.

**Link items (`<a dfDropdownItem>`):**

The directive does not own the `href`. Use a native `href` for static links, or Angular's `routerLink` for
router navigation — both work as plain attributes on the anchor. Use `routerLinkActive="df-active"` to let the
active state follow the current route.

```html
<a dfDropdownItem href="https://example.com">External link</a>
<a dfDropdownItem routerLink="/page" routerLinkActive="df-active">Page</a>
<a dfDropdownItem routerLink="/disabled" disabled>Disabled page</a>
```

A disabled link item blocks navigation (click and Enter/Space) and is removed from the tab order via
`tabindex="-1"`; the `href` attribute itself is left intact.

### Programmatic control

```ts
dropdown.open();
dropdown.close();
dropdown.toggle();
dropdown.isOpen();
```

### Simple and split buttons

Simple usage:

```html
<button [dfDropdownToggle]="menu" (click)="action()" size="sm">Action</button>
```

Split button — compose the toggle with the `df-button-group` component. The toggle inherits
the group `appearance`, `size` and `mirror`, so they only need to be set once on the group:

```html
<df-button-group appearance="solid" size="sm" aria-label="Split button">
  <button dfButton (click)="action()">Action</button>
  <button [dfDropdownToggle]="menu" aria-label="Toggle Dropdown"></button>
</df-button-group>
<df-dropdown #menu>...</df-dropdown>
```

## Notes

- Enter/Space/Click on the toggle opens the dropdown.
- When the toggle element is focused:
  - If the menu is closed, Arrow Down or Arrow Up have no action.
  - If the menu is opened, Arrow Down or Arrow Up focus the first / last item in the menu.
- Arrow Up / Arrow Down move focus between menu items without wrapping past the first or last item.
- Enter or Space activates the focused item and closes the menu.
- Escape closes the menu and returns focus to the trigger.
- Clicking or tapping outside the menu dismisses it.

## ADR

- The menu is an Angular component referenced by a toggle directive. The component provides a consistent host
  and owns the menu options and projected content.
- Use `iconOnly` when the trigger has an icon and no visible label. This removes the chevron and keeps an
  icon-only button square.
- The popup role, the toggle's `aria-haspopup`, and the default item roles derive from the same `role` input
  so they stay synchronized.
