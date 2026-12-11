## API

```tsx
import { DfDropdown, DfDropdownItem, DfDropdownMenu, DfDropdownToggle } from '@design-factory/react/dropdown';
import { DfSeparator } from '@design-factory/react/separator';

<DfDropdown>
  <DfDropdownToggle>Actions</DfDropdownToggle>
  <DfDropdownMenu role="menu" aria-label="Actions">
    <DfDropdownItem onClick={refresh}>Refresh</DfDropdownItem>
    <DfSeparator />
    <DfDropdownItem href="/settings">Settings</DfDropdownItem>
  </DfDropdownMenu>
</DfDropdown>;
```

### DfDropdown

Compose one `DfDropdownToggle` and one `DfDropdownMenu` as descendants. `DfDropdown` connects them without a DOM
wrapper. It has no ref.

| Prop           | Type                                                       | Default                                                  |
| -------------- | ---------------------------------------------------------- | -------------------------------------------------------- |
| `children`     | `ReactNode`                                                | Required                                                 |
| `open`         | `boolean`                                                  | Omit for uncontrolled state                              |
| `defaultOpen`  | `boolean`                                                  | `false`                                                  |
| `onOpenChange` | `(open: boolean) => void`                                  | —                                                        |
| `placement`    | Readonly `DfDropdownPlacement[]` or space-separated string | `['bottom-start', 'bottom-end', 'top-start', 'top-end']` |
| `size`         | `DfDropdownSize` (`'sm'`, `'md'`, `'lg'`)                  | `'md'`                                                   |
| `container`    | `'body' \| null`                                           | `null`                                                   |

In controlled mode, set `open` to open or close the menu. Use `onOpenChange` to receive state change requests.
`placement` lists the preferred placement first, then the fallbacks. `container="body"` moves the menu to the
closest open dialog that contains the toggle, or to the document body. Otherwise, the menu renders inline.

### DfDropdownToggle

- Renders a native button. Native button attributes, events and the ref apply to that button. Its default type is
  `button`. Dropdown manages `aria-controls`, `aria-expanded` and `aria-haspopup`.
- Supports the `DfButtonVisualProps`: `appearance`, `size`, `mirror`, `variant` and `transparent`. In a
  `DfButtonGroup`, it inherits `appearance`, `size` and `mirror`.
- Displays a chevron by default. Set `iconOnly` to hide it and use the icon-only button style. Give an icon-only
  toggle an `aria-label` or `aria-labelledby` and pass the icon as a child.

### DfDropdownMenu

- Renders the menu host. Its children appear only while the dropdown is open. The ref and native HTML attributes
  apply to the host, except for the popup role and accessible name described below.
- Set `role` to `menu`, `listbox`, `tree`, `grid` or `dialog` to apply that role and its accessible name to the
  popup. The toggle uses the same value for `aria-haspopup`. With no popup role, the toggle omits that attribute.
- The component manages the host `id`, `aria-hidden`, `aria-live` and `aria-owns`.

### DfDropdownItem

- Renders a native button by default. Set `href` for a native link or pass `render` with a router link that renders
  an anchor. The two props are mutually exclusive. `render` follows the `DfButton` API.
- Native attributes, events and the ref apply to the button or anchor. The default button type is `button`.
- Items derive `menuitem`, `option` or `treeitem` from a popup role of `menu`, `listbox` or `tree`, respectively.
  An explicit item role takes precedence. Other popup roles do not assign item roles.
- Set `active` to show the active style. It defaults to `false` and does not set an ARIA selection state.
- Set `disabled` to block activation. It defaults to `false`. A disabled link keeps its destination and leaves
  the tab order.
- Use `DfSeparator` between groups of items. Dropdown is not a form field and does not own a selected value.

### Split button

`DfDropdown` renders no DOM element. The toggle and menu only need the same `DfDropdown` ancestor. The toggle
inherits appearance, size and mirror from `DfButtonGroup`.

Put the menu after the group, as in the portal demo:

```tsx
import { DfButton } from '@design-factory/react/button';
import { DfButtonGroup } from '@design-factory/react/buttongroup';
import { DfDropdown, DfDropdownItem, DfDropdownMenu, DfDropdownToggle } from '@design-factory/react/dropdown';

<DfDropdown>
  <DfButtonGroup aria-label="Split button">
    <DfButton>Save</DfButton>
    <DfDropdownToggle aria-label="More save options" />
  </DfButtonGroup>
  <DfDropdownMenu>
    <DfDropdownItem>Save and close</DfDropdownItem>
    <DfDropdownItem>Save as draft</DfDropdownItem>
    <DfDropdownItem>Save as template</DfDropdownItem>
  </DfDropdownMenu>
</DfDropdown>;
```

Or put the menu inside the group and use controlled state to open or close it from outside:

```tsx
import { useState } from 'react';

function ControlledSplitButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <DfButton onClick={() => setOpen(true)}>Open</DfButton>
      <DfButton onClick={() => setOpen(false)}>Close</DfButton>
      <DfDropdown open={open} onOpenChange={setOpen}>
        <DfButtonGroup aria-label="Split button">
          <DfButton>Save</DfButton>
          <DfDropdownToggle aria-label="More save options" />
          <DfDropdownMenu>
            <DfDropdownItem>Save and close</DfDropdownItem>
            <DfDropdownItem>Save as draft</DfDropdownItem>
            <DfDropdownItem>Save as template</DfDropdownItem>
          </DfDropdownMenu>
        </DfButtonGroup>
      </DfDropdown>
    </>
  );
}
```

## ADR

- The team approved the proposed compound API in #4164. Use controlled state for programmatic changes rather than an imperative handle.
- Keep the popup `role` on `DfDropdownMenu` in React. Apply the role to the popup, not the host, as in Angular.
- Use the shared core Dropdown widget for positioning, focus, keyboard navigation, dismissal, and ARIA.
- Use shared class names in page objects rather than framework-specific tag or attribute names.
