---
order: 2
---

# Basic Usage

Use `<df-dropdown>` for the menu content and connect it to a native button with `[dfDropdownToggle]`. Use
`button[dfDropdownItem]` for commands and `a[dfDropdownItem]` for navigation items.

```angular-html
<button [dfDropdownToggle]="menu">Actions</button>
<df-dropdown #menu>
  <button dfDropdownItem>Refresh</button>
  <a dfDropdownItem href="/settings">Settings</a>
</df-dropdown>
```

<df-demo-dropdown-basic-wrapped layout="compact"></df-demo-dropdown-basic-wrapped>

# Toggle Appearance

The dropdown toggle uses the DF button styling inputs. Set `appearance`, `variant`, `size`, `transparent` and `mirror`
on the toggle button the same way you would for a regular button.

<df-demo-dropdown-toggle-wrapped layout="compact"></df-demo-dropdown-toggle-wrapped>

# Sizes

Set `size` on both the toggle and the dropdown menu when the entire control needs to render in a different size.

<df-demo-dropdown-sizes-wrapped layout="compact"></df-demo-dropdown-sizes-wrapped>

# Split Button

Pair a primary action with a dropdown of related actions by composing the toggle with
[`df-button-group`](/components/buttongroup). The toggle inherits the group `appearance`, `size` and `mirror`, so
they only need to be set once on the group.

```angular-html
<df-button-group aria-label="Split button">
  <button dfButton>Save</button>
  <button [dfDropdownToggle]="menu" aria-label="More save options"></button>
</df-button-group>
<df-dropdown #menu>
  <button dfDropdownItem>Save and close</button>
  <button dfDropdownItem>Save as draft</button>
</df-dropdown>
```

<df-demo-dropdown-split-wrapped layout="compact"></df-demo-dropdown-split-wrapped>

# Controlled State

Use `[opened]` and `(openedChange)` when the open state is owned by the parent component. Use `open()`, `close()` or
`toggle()` when you need to open or close the menu programmatically.

```angular-html
<button [dfDropdownToggle]="menu">Actions</button>
<df-dropdown #menu [opened]="opened" (openedChange)="opened = $event">...</df-dropdown>
```

# Accessibility

When `role` is set, the component applies its value as `aria-haspopup` on the toggle and as `role` on the rendered
popup. Items automatically receive `menuitem` for `menu`, `option` for `listbox`, and `treeitem` for `tree`.
An explicit item role takes precedence; use `[role]` for dynamic overrides. For `grid` and `dialog`, supply the
appropriate item roles and structure.
Leave `role` unset for other content, such as a form or a list of links. Provide any additional states required by
the chosen pattern, such as `aria-selected` for listbox options.

For example:

```angular-html
<button [dfDropdownToggle]="menu">Choose color</button>
<df-dropdown #menu role="listbox">
  <button dfDropdownItem aria-selected="true">Red</button>
  <button dfDropdownItem aria-selected="false">Green</button>
  <button dfDropdownItem aria-selected="false">Blue</button>
</df-dropdown>
```
