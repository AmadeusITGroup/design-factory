---
order: 6
---

# Keyboard navigation

## Keyboard focus

**Built-in:** When focused, the Slider must display a visible focus indicator that meets WCAG 2.2 AA contrast requirements. Focus must remain on the Slider while users adjust its value using the keyboard.

**Your responsibility:** The Slider point must be reachable using the **Tab key** and receive focus in the natural tab order.

## Adjusting the value

**Built-in:** Once the Slider has focus, users can adjust its value using keyboard controls. Keyboard interactions must update both the visible value and the value exposed to assistive technologies.

**Right Arrow** or **Up Arrow** increase the value by one step.

<df-md-img containmode url="/assets/img/components/slider/accessibility/arrow_right_up_light.webp" darkurl="/assets/img/components/slider/accessibility/arrow_right_up_dark.webp" alt="Right Arrow or Up Arrow increase the value" widthpx="2128" heightpx="600" widthpct="100"></df-md-img>

**Left Arrow** or **Down Arrow** decrease the value by one step.

<df-md-img containmode url="/assets/img/components/slider/accessibility/arrow_left_down_light.webp" darkurl="/assets/img/components/slider/accessibility/arrow_left_down_dark.webp" alt="Left Arrow or Down Arrow decrease the value" widthpx="2128" heightpx="600" widthpct="100"></df-md-img>

**Home** moves the Slider to the minimum allowed value. **End** moves the Slider to the maximum allowed value.

<df-md-img containmode url="/assets/img/components/slider/accessibility/home_end_light.webp" darkurl="/assets/img/components/slider/accessibility/home_end_dark.webp" alt="Home and End move to minimum and maximum values" widthpx="2128" heightpx="936" widthpct="100"></df-md-img>

**Page Up** increases the value by a larger increment, recommended as 10% of the Slider range. **Page Down** (optional) decreases the value by a larger increment, recommended as 10% of the Slider range.

<df-md-img containmode url="/assets/img/components/slider/accessibility/page_up_down_light.webp" darkurl="/assets/img/components/slider/accessibility/page_up_down_dark.webp" alt="Page Up and Page Down increase and decrease by a larger increment" widthpx="2128" heightpx="936" widthpct="100"></df-md-img>

# Accessible label

**Your responsibility:** Every Slider must have a clear label that describes its purpose. Labels must remain visible and be programmatically associated with the Slider.

- Use concise labels that help users understand what value they are modifying.
- Do not rely on surrounding text as the only way to identify the Slider.

# Value announcement

**Your responsibility:** The current value of the Slider must be communicated to assistive technologies.

- Screen readers must be able to announce the current value.
- When precise value selection is important, the current value should also be displayed visually.
- If values represent meaningful states rather than numbers, provide descriptive text that can be announced by assistive technologies.

Examples

- Volume, 65%
- Brightness, 80%
- Passenger capacity, High
