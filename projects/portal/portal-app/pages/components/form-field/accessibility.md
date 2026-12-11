---
order: 4
---

# Label association

### Programmatic label

- Every Form Field must have a **visible label** programmatically associated with its input via a **for/id link**. When the label is visible (the default), this association is automatic.
- **Clicking the label should transfer focus** to the input area.

When the label is visually hidden, an **aria-label** or **aria-labelledby** attribute must be provided on the input to preserve **screen reader access**.

<table style="width: 100%; border-collapse: collapse; table-layout: fixed;">
  <tbody>
    <tr>
      <td style="padding: 0 24px 0 0; vertical-align: top;">
        <df-md-img containmode url="/assets/img/components/form-field/accessibility/label_association_example1_light.webp" darkurl="/assets/img/components/form-field/accessibility/label_association_example1_dark.webp" alt="Label association example 1" widthpx="784" heightpx="264" widthpct="100"></df-md-img>
      </td>
      <td style="padding: 0 24px 0 0; vertical-align: top;">
        <df-md-img containmode url="/assets/img/components/form-field/accessibility/label_association_example2_light.webp" darkurl="/assets/img/components/form-field/accessibility/label_association_example2_dark.webp" alt="Label association example 2" widthpx="784" heightpx="264" widthpct="100"></df-md-img>
      </td>
      <td style="padding: 0; vertical-align: top;">
        <df-md-img containmode url="/assets/img/components/form-field/accessibility/label_association_example3_light.webp" darkurl="/assets/img/components/form-field/accessibility/label_association_example3_dark.webp" alt="Label association example 3" widthpx="784" heightpx="264" widthpct="100"></df-md-img>
      </td>
    </tr>
    <tr>
      <td style="padding: 12px 24px 0 0; vertical-align: top;">
        Visible label: "Email address"<br />
        -> SR reads: "Email address, text input"
      </td>
      <td style="padding: 12px 24px 0 0; vertical-align: top;">
        Hidden label + aria-label="Search flights"<br />
        -> SR reads: "Search flights, text input"
      </td>
      <td style="padding: 12px 0 0 0; vertical-align: top;">
        aria-labelledby pointing to section heading<br />
        -> SR reads: "Booking reference, text input"
      </td>
    </tr>
  </tbody>
</table>

# Required field indication

When a field is mandatory, the **asterisk (\*)** next to the label provides a **visual cue**. The corresponding input element must also carry **aria-required="true"** so assistive technologies announce the field as required.

**Visual indicator**:
Label "\*" + asterisk next to the label text

**Programmatic indicator**:
aria-required="true" on the input element

The "Mandatory" text note at the top or bottom of a form should be read first, before users reach individual fields.

<table style="width: 100%; border-collapse: collapse; table-layout: fixed;">
  <tbody>
  <tr>
    <td style="padding: 0 24px 0 0; vertical-align: top;">
      <df-md-img containmode url="/assets/img/components/form-field/accessibility/required_field_example_light.webp" darkurl="/assets/img/components/form-field/accessibility/required_field_example_dark.webp" alt="Required field indicator example 1" widthpx="728" heightpx="264" widthpct="100"></df-md-img>
    </td>
    <td style="padding: 0; vertical-align: top;">
      <df-md-img containmode url="/assets/img/components/form-field/accessibility/required_field_example2_light.webp" darkurl="/assets/img/components/form-field/accessibility/required_field_example2_dark.webp" alt="Required field indicator example 2" widthpx="728" heightpx="264" widthpct="100"></df-md-img>
    </td>
  </tr>
  <tr>
    <td style="padding: 12px 24px 0 0; vertical-align: top;">
      Required (*) + aria-required="true"<br />
      -> SR reads: "First name, required, text input"
    </td>
    <td style="padding: 12px 0 0 0; vertical-align: top;">
      Optional (no *), no aria-required<br />
      -> SR reads: "Middle name, text input"
    </td>
  </tr>
  </tbody>
</table>

# Error and help text announcement

Error and help text must be programmatically tied to the input so assistive technologies announce context at the right time.

- Use **aria-describedby** to connect the input with help and error messages.
- Keep the message order consistent: **error text first**, then **help text** when validation fails.
- Keep messages concise, specific, and actionable.

<table style="width: 100%; border-collapse: collapse; table-layout: fixed;">
  <tbody>
  <tr>
    <td style="padding: 0 24px 0 0; vertical-align: top;">
      <df-md-img containmode url="/assets/img/components/form-field/accessibility/error_help_text_example_light.webp" darkurl="/assets/img/components/form-field/accessibility/error_help_text_example_dark.webp" alt="Error and help text example 1" widthpx="888" heightpx="376" widthpct="100"></df-md-img>
    </td>
    <td style="padding: 0; vertical-align: top;">
      <df-md-img containmode url="/assets/img/components/form-field/accessibility/error_help_text_example2_light.webp" darkurl="/assets/img/components/form-field/accessibility/error_help_text_example2_dark.webp" alt="Error and help text example 2" widthpx="888" heightpx="376" widthpct="100"></df-md-img>
    </td>
  </tr>
  <tr>
    <td style="padding: 12px 24px 0 0; vertical-align: top;">
      Required (*) + aria-required="true"<br />
      -> SR reads: "First name, required, text input"
    </td>
    <td style="padding: 12px 0 0 0; vertical-align: top;">
      Optional (no *), no aria-required<br />
      -> SR reads: "Middle name, text input"
    </td>
  </tr>
  </tbody>
</table>

# Reading order

Screen readers should read the Form Field elements in this order:

1. **Label text**
2. **Input type and current value** (or placeholder)
3. **Required state** (if applicable)
4. **Error message, then help text** (via aria-describedby)

<df-md-img containmode url="/assets/img/components/form-field/accessibility/reading_order_example_light.webp" darkurl="/assets/img/components/form-field/accessibility/reading_order_example_dark.webp" alt="Reading order example" widthpx="1952" heightpx="486" widthpct="100"></df-md-img>

# Orientation considerations

In **vertical orientation**, the **DOM order naturally matches the visual order** (label -> input -> help/error).
In **horizontal orientation**, ensure the **label remains before the input in the DOM** even though they sit side by side visually.

Screen readers follow **DOM order, not visual position**. Use CSS (e.g. Flexbox or Grid) for visual layout rather than changing the source order.

<df-md-img containmode url="/assets/img/components/form-field/accessibility/keyboard_focus_example_light.webp" darkurl="/assets/img/components/form-field/accessibility/keyboard_focus_example_dark.webp" alt="Orientation considerations example" widthpx="2220" heightpx="460" widthpct="100"></df-md-img>
