---
order: 4
---

# Browse with keyboard

A Drawer must support full keyboard navigation. All interactive elements within it should appear in the natural tab order, and users must be able to move through them using **Tab and Shift+Tab**, activate them with **Enter or Space**, and use **Arrow keys** when the component type expects it.

The drawer must not block standard keyboard behavior unless the specific variant intentionally requires it. Keyboard users should always be able to reach, operate, and exit the drawer using familiar key patterns.

## Trigger

The Drawer should open with a clear and easy-to-use trigger, such as a [button](/components/button). This trigger must be keyboard accessible, so users can reach it with **Tab** and activate it with **Enter or Space**. It should have a label that explains what will happen when it is used, like "Open filters" or "Show details." When the drawer opens, the trigger should update its state using something like aria-expanded, so screen readers know the drawer is now open.

<df-md-img url="/assets/img/components/drawer/accessibility/trigger_light.webp" darkurl="/assets/img/components/drawer/accessibility/trigger_dark.webp" alt="Trigger interaction with keyboard" widthpx="1157" heightpx="380" widthpct="100"></df-md-img>
<df-md-caption>Opening the Drawer with Enter or Space on the trigger button</df-md-caption>

## First focus

When a Drawer opens, the focus should move to the first interactive element inside it. Focus should not land on empty space or hidden element.

# Reading order

The Drawer's content must be read in a clear, logical order that matches how it appears on the screen. If the Drawer opens, the screen reader should not suddenly jump to the middle of it or skip important parts. Elements that are shown on the screen should always be announced, while items that are hidden or collapsed should not be read.

# Headings hierarchy and headings tags

A Drawer should start with a clear heading that tells the user what the drawer is about. **This heading must follow the normal order of headings on the page**, but by default it is an h2. For example, if the surrounding page uses an h2, then the Drawer's title might be an h3, so the structure stays logical.

The heading should be short, direct, and visible on the screen, because **screen readers use headings to help users jump to different parts of a page**. Only one main heading is needed at the top of the Drawer, and it should not replace or repeat higher-level headings on the page. Using the correct heading level helps users understand how the Drawer fits into the rest of the content and makes navigation easier for people who rely on assistive technology.

# Accessibility labels and annotations

All interactive elements inside a Drawer must expose a clear accessible name so their purpose can be correctly announced by assistive technologies. Each button, link, input, or control must be identifiable through a visible label such as aria-label or aria-labelledby.

The Drawer itself must also be named: an overlay drawer is a modal dialog, so mark its visible heading with `dfDrawerTitle` (its id is used as the drawer `aria-labelledby`) or set the `aria-labelledby` input directly.
