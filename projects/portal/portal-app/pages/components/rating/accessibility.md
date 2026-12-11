---
order: 4
---

# Correct semantic role

The Rating component uses a **slider pattern** (`role="slider"`) to present a **0–5 scale**. The **entire star group** acts as a **single focusable control**, where arrow keys adjust the current value. **Screen readers announce the value as it changes** (e.g. "3 out of 5 stars").

**Built into the component**  
The Rating component renders a group of star elements controlled as a single slider. The component manages the visual state of filled and empty stars based on the current value. Screen readers announce the current rating value and the total scale (e.g. "3 out of 5 stars").

**What you need to do:**  
Ensure the group has an **accessible label via the parent Form Field**'s label element.

<df-md-img containmode url="/assets/img/components/rating/accessibility/semantic_role_label_light.webp" darkurl="/assets/img/components/rating/accessibility/semantic_role_label_dark.webp" alt="Rating accessible label" widthpx="374" heightpx="292" widthpct="100"></df-md-img>

Visible label: The parent Form Field's `<label>` associates descriptive text with the rating control.  
→ Screen Reader reads: **"Rate this product, rating, 3 out of 5"**.  
→ This tells the user **what is being rated** and the **current value**.

The **numeric label** (when visible) provides **additional context** but is not the primary accessible label, the Form Field label serves that role.

# Keyboard interaction

The Rating component supports keyboard interaction. Users are able to navigate to the rating control and select a value using standard keyboard patterns.

## Regular interaction

Once the stars component is focused, you may use **Arrow Right** to **increase** the rating by 1 (up to the maximum of 5) and **Arrow Left** to **decrease** the rating by 1 (down to the minimum of 0).

<df-md-img containmode url="/assets/img/components/rating/accessibility/regular_interaction_light.webp" darkurl="/assets/img/components/rating/accessibility/regular_interaction_dark.webp" alt="Rating regular keyboard interaction" widthpx="1504" heightpx="468" widthpct="100"></df-md-img>

## Maximum and minimum values

Once the stars component is focused, you may use **Home** or **Page Up** to set the value to **0** (minimum value), and **End** or **Page Down** to set the value to **5** (maximum value).

<df-md-img containmode url="/assets/img/components/rating/accessibility/change_value_max_min_light.webp" darkurl="/assets/img/components/rating/accessibility/change_value_max_min_dark.webp" alt="Rating maximum and minimum keyboard values" widthpx="1224" heightpx="468" widthpct="100"></df-md-img>
