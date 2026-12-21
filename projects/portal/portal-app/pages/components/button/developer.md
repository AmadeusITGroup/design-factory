---
order: 2
---

# Basic Usage

Button directives apply DF styling to native elements.

Use `button[dfButton]` for actions. It keeps native button behavior and sets `type="button"` by default.

```angular-html
<button dfButton>Continue</button>

<button dfButton appearance="outline">Cancel</button>
```

\
<df-demo-button-basic></df-demo-button-basic>

Set `type="submit"` only when the button should submit a form.

# Anchors

Use `a[dfButton]` when the host element must be an anchor. It supports both `href` and Angular `routerLink`, while
using the same styling inputs as `button[dfButton]`.

```angular-html
<a dfButton routerLink="/settings">Settings</a>
```

Use `a[dfIconButton]` for icon-only links. Provide icon classes on the host element, and provide an accessible name with
`aria-label` or `aria-labelledby`.

# Variants, Appearances and Sizes

Buttons are styled with `variant`, `appearance` and `size`.

- `variant` accepts `primary`, `danger` and `neutral`; use `neutral` only for icon-only buttons.
- `appearance` accepts `solid`, `outline` and `text`.
- `size` accepts `sm`, `md` and `lg`; the default is `md`.

<df-demo-button-variants-wrapped layout="compact"></df-demo-button-variants-wrapped>

# Transparent and Mirror

Set `transparent` on `outline` and `text` buttons when the default background should be removed. Solid buttons are not
affected.

Set `mirror` when the button appears on an inverse surface.

<df-demo-button-surfaces-wrapped layout="compact"></df-demo-button-surfaces-wrapped>

# Icons

Use `dfButton` for text buttons, and place `<df-icon>` inside it for icon-with-text buttons. Use `dfIconButton` for
icon-only buttons, provide icon classes on the host element, and provide an accessible name with `aria-label` or
`aria-labelledby`.

When a button contains both text and an icon, the icon follows the projected content order. Put `<df-icon>` before the
text for a leading icon, or after the text for a trailing icon. In RTL layouts, the visual order follows the normal
document flow.

<df-demo-button-icons-wrapped layout="compact"></df-demo-button-icons-wrapped>

# Disabled State

Bind `disabled` to your component state. For native buttons, the directive sets the native `disabled` attribute. For
anchor buttons, it sets `aria-disabled`, removes the link from the tab order and blocks click or keyboard activation.

<df-demo-button-disabled-wrapped layout="compact"></df-demo-button-disabled-wrapped>
