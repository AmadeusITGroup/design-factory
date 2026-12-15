---
order: 4
---

# ARIA roles

**Built in:**

- The trigger gets `aria-haspopup="dialog"` and `aria-expanded` reflecting the open/closed state. While the Popover is open, its `aria-controls` references the panel.
- The panel has `role="dialog"`. When it has a title, the panel is labelled by it through `aria-labelledby`.
- No `aria-live` region is required; the expanded state is announced through the trigger's `aria-expanded`.

**Your responsibility**

- Use a native `button` with a visible label as the trigger, so that it can be focused and activated with Enter or Space.
- Give the Popover a title when possible, so that the panel has an accessible name.

# Keyboard navigation

## Enter and Space

- **Enter** or **Space** on the trigger button opens or closes the Popover panel.
- Focus remains on the trigger after toggle, it does not jump into the panel.
- **aria-expanded** changes from false to true; the screen reader announces the new state automatically.

<df-md-img containmode url="/assets/img/components/popover/accessibility/popover_enter_space_light_2x.webp" darkurl="/assets/img/components/popover/accessibility/popover_enter_space_dark_2x.webp" alt="Enter or Space opens or closes the Popover from its trigger" widthpx="1150" heightpx="744" widthpct="100"></df-md-img>

## Tab and Shift+Tab

<df-md-alert type="info" title="Action link in the popover">

The action link inside the panel is activated by Enter only (native link behaviour), not Space.

</df-md-alert>

**Tab** moves focus from the trigger to the first focusable element inside the panel (such as the action link), wherever the panel is rendered on the page. From the last focusable element of the panel, it continues to the next focusable element after the trigger.

<df-md-img containmode url="/assets/img/components/popover/accessibility/popover_tab_light_2x.webp" darkurl="/assets/img/components/popover/accessibility/popover_tab_dark_2x.webp" alt="Tab moves focus from the Popover trigger into the action link" widthpx="1448" heightpx="840" widthpct="100"></df-md-img>

**Shift+Tab** moves focus in reverse: from the first focusable element of the panel back to the trigger. There is no focus trap: focus can move in and out of the Popover with Tab and Shift+Tab.

<df-md-img containmode url="/assets/img/components/popover/accessibility/popover_shift_tab_light_2x.webp" darkurl="/assets/img/components/popover/accessibility/popover_shift_tab_dark_2x.webp" alt="Shift+Tab moves focus backward from the action link to the Popover trigger" widthpx="1444" heightpx="840" widthpct="100"></df-md-img>

## Escape

- Pressing **Escape** closes the Popover panel.
- Focus returns to the trigger only when it was inside the panel (or not on any element); if focus is elsewhere on the page, it stays there.

<df-md-img containmode url="/assets/img/components/popover/accessibility/popover_escape_light_2x.webp" darkurl="/assets/img/components/popover/accessibility/popover_escape_dark_2x.webp" alt="Escape closes the Popover while focus remains on its trigger" widthpx="1146" heightpx="644" widthpct="100"></df-md-img>

# Reading order

Screen readers follow the natural DOM order. No landmark region or live region is required.

- **Trigger button (1)**: announces its label and **`aria-expanded`** state.
- **Panel title / heading (2)**
- **Body text (optional) (3)**
- **Action link (optional, activated by Enter) (4)**

<df-md-img containmode url="/assets/img/components/popover/accessibility/popover_readingorder_light_2x.webp" darkurl="/assets/img/components/popover/accessibility/popover_readingorder_dark_2x.webp" alt="Popover reading order: trigger, title, body text, then action link" widthpx="1280" heightpx="660" widthpct="100"></df-md-img>

# Zoom

- At **browser zoom 300 %**, all content and the trigger remain accessible; the panel may reposition to remain entirely within the viewport.
- Text must not be clipped or truncated when the browser text size is increased to 200 %.
