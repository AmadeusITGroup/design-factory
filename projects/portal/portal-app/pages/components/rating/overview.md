---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/rating/overview/rating_light.webp" darkurl="/assets/img/components/rating/overview/rating_dark.webp" alt="Rating component" widthpx="1016" heightpx="320" widthpct="100"></df-md-img>

Use the **Rating** component when you need to collect a user's **subjective evaluation on a fixed scale**. It is ideal for feedback forms, review flows, and satisfaction surveys where a **quick visual input** is more effective than a numeric field.

Rating supports **five rating values**, as well as the **empty state**:

- 0/5 (no rating given, empty state)
- 1/5 through 5/5 (increasing levels of satisfaction)

The component displays **five star icons**. Stars fill from the beginning to the end to reflect the selected value. An **optional numeric label** shows the current rating as a number beside the stars.

<df-md-col-2>
<df-md-dos>

- Use Rating when you need a quick, visual evaluation on a **fixed 1–5 scale**.
- Always **pair the Rating with a label** (via the parent Form Field) that explains what is being rated.
- Use the **Readonly** state to display an **already-submitted rating** that the user **cannot change**.
- Show the numeric label when the exact score matters alongside the visual stars.

</df-md-dos>
<df-md-donts>

- **Don't use** Rating for **binary choices** (yes/no), use a Checkbox or Toggle instead.
- **Don't use** Rating when the scale needs **more than 5 levels**, consider a Slider or numeric Input.
- **Don't place** a Rating **outside of a Form Field**, it relies on the parent for label, help text, and error wiring.
- Don't use the Hovered state as a resting visual, it should only appear on pointer hover.

</df-md-donts>
</df-md-col-2>

# Related elements and patterns: when to use which?

## Elements

**Rating** is typically used inside a Form Field. The parent provides the label, help text, error message, and required indicator. **Rating** handles only the star selection control and its optional numeric label.  
For other input types within a form, see related elements: **Input**, **Select**, **Checkbox**, **Radio button**, and **Multiline**.

<div class="row row-cols-1 row-cols-sm-2 g-6 mb-6">
<df-md-card link="/components/input">Input</df-md-card>
<df-md-card link="/components/select">Select</df-md-card>
<df-md-card link="/components/checkbox">Checkbox</df-md-card>
<df-md-card link="/components/radio">Radio button</df-md-card>
</div>

## Patterns

**Rating** is commonly used within Form patterns for review pages, feedback dialogs, survey forms, and product evaluation screens. When collecting a rating alongside other fields (e.g. a comment), **place the Rating inside a Form Field** to maintain consistent structure and validation.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/patterns/form-pattern">Form</df-md-card>
</div>
