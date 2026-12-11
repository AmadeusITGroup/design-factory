---
order: 4
---

# Colour and contrast

## Contrast requirements

**Your responsibility:** Icons must maintain a **minimum 3:1 contrast ratio** against their adjacent background, in accordance with WCAG 2.2 Success Criterion 1.4.11 (Non-text Contrast). This applies to all icon variants and visual states, including default, hover, focus, selected, and disabled states.

Icons placed on coloured surfaces, illustrations, or complex backgrounds should be tested to ensure they remain clearly visible and identifiable.

## Colour independence

**Your responsibility:** **Do not rely on icons or icon colour alone to communicate meaning**. When an icon represents an action, status, or important piece of information, provide an additional cue such as a text label, supporting content, or a distinct visual treatment. Users should be able to understand the meaning regardless of colour perception.

# Clarity and Recognition

## Use recognisable icons

**Your responsibility:** Select icons that have a broadly **understood meaning and remain consistent** across the product ecosystem. Avoid using similar icons to represent different concepts or multiple icons to represent the same action.

## Avoid excessive use

**Your responsibility:** Use icons to support comprehension, not as decoration. Excessive icon usage can increase visual noise and reduce the effectiveness of icons used to draw attention to important actions or states.

## Accessible name

**Your responsibility:** Icons should be hidden from assistive technologies when they are purely decorative. Use **aria-hidden="true"** on icons that do not convey unique information, so screen readers ignore them and avoid redundant or confusing announcements. When an icon represents an action or meaning without accompanying visible text, provide an accessible name using **aria-label** on the interactive element (such as a button or link). In general, decorative icons should be hidden, while meaningful icons must contribute to a clear and concise accessible label.
