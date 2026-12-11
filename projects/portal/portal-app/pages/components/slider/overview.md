---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/slider/overview/general_usage_light.webp" darkurl="/assets/img/components/slider/overview/general_usage_dark.webp" alt="Slider general usage" widthpx="946" heightpx="632" widthpct="100"></df-md-img>

The Slider component is **used for value selection**. It lets users pick a specific value or define a range within a scale by dragging a handle along a track. Unlike a text input, which requires typing, a Slider provides a visual, interactive way to explore and set values quickly.

<df-md-col-2>
<df-md-dos>

- Use Sliders for selecting values within a **continuous or stepped range** (e.g., volume, price, distance).
- Provide a **clear label** describing what value the slider controls. Include a unit when the label alone may be ambiguous.
- Make the selected value visible.
- Define **meaningful minimum and maximum values** so users understand the available range.

</df-md-dos>
<df-md-donts>

- Avoid using sliders for precise data entry where exact values matter most. Instead, opt for a [Form field](/components/form-field) with the correct configuration.
- **Don't use sliders for categorical or non-sequential choices**. Sliders represent a continuous or ordered range of values and should be used for inputs such as (volume, brightness, temperature, or percentages...).
- Don't use sliders with unclear scales or ranges.

</df-md-donts>
</df-md-col-2>

# Related components: when to use which?

**Sliders** and **Form fields** are often confused because both allow numeric value entry. The key distinction is interaction model: a Slider provides direct manipulation on a visual scale. Use a **Slider** when the user benefits from seeing their selection within a range. Use a **Form field** when precision is critical and the visual context of a scale is not needed.

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/form-field">

Allow users to type precise numeric values. Best when exactness matters more than visual range context.

</df-md-card>
</div>
