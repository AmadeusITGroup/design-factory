---
order: -1
---

# Anatomy

## 1. Global View

<df-md-col-item>

![Anatomy of form](assets/img/patterns/form/anatomy_global_view.webp)

</df-md-col-item>

1. **Form banner** with a title. You can also add a short description to give information on the form if it's needed.
2. **The label** informs users about the data required for a specific text field. It is crucial to provide each text field with a corresponding label.
3. **Input fields** are areas where users can type or select information.
4. **Inline validation** is used to provide real-time feedback on errors and how to resolve them.
5. **Help and information** options (such as inline help text and tooltips) are used to guide users by providing additional information on how to perform their task.
6. **Mandatory and optional** indications show whether the field must be completed to validate the form.
7. **Action buttons** trigger specific actions when clicked by the user.

## 2. Containers

Based on the context in which the form will be displayed and your particular requirements, you may select an appropriate container type.

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card title="Entire Page" image="assets/img/patterns/form/anatomy_containers_1.webp">

Commonly for long or complex forms, this option is a good way to maintain users focused on one main task.

</df-md-card>

<df-md-card title="In a page section" image="assets/img/patterns/form/anatomy_containers_2.webp">

When the page content needs to be divided, the form can occupy a portion of the page, positioned at the top, right or left side.

</df-md-card>

<df-md-card title="Extended forms" image="assets/img/patterns/form/anatomy_containers_3.webp">

The form content is organized within collapsible panels, arranged horizontally within the Accordion container. They can be used to save space or provide better structure to a page. It's important to note that the content is initially hidden and requires user action to be displayed.

</df-md-card>

<df-md-card title="In a modal" image="assets/img/patterns/form/anatomy_containers_4.webp">

A short form can also be included in a modal if you want to create a separate visual context for your form without navigating away from the current page.

</df-md-card>
</div>

---

# Structure

## 1. Grouping fields in sections

A large number of fields can increase cognitive load on users. To make a form more digestible and guide users in their task, **identify related fields and group them in sections**.

<df-md-col-item>

![Form structure](assets/img/patterns/form/structure_first_section.webp)

![Form extended](assets/img/patterns/form/structure_second_section.webp)

</df-md-col-item>

<df-md-dos>

- A **clear visual distinction** and adequate spacing between sections will make it easier for users to visualize the entirety of the form.
- Organize the field sections of your form in a logical order that **mirrors the natural flow** of how users complete the form.
- In a given section place fields that may **impact** on the rest of the form **at the beginning**.
- Maintain a **consistent grouping** throughout the form to avoid confusing users.
- Following the same logic, certain fields could be completely unrelated. Provide a clear distinction in order to prevent user confusion.

</df-md-dos>

## 2. Displaying fields in columns

Some Amadeus product forms are designed using a multi-column layout, especially for search or filter forms. This type of form typically affects the content presentation on the page.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/anatomy_multi_columns_1.webp" image-alt="One-column form">

- Opting for **one-column forms provides a more user-friendly experience**, as they are easier to scan and reduce the likelihood of content being missed.

</df-md-dos>
<df-md-dos image="assets/img/patterns/form/anatomy_multi_columns_3.webp" image-alt="Consistency in your form column">

- Ensure that the columns of your form are **logically organized**, with consistently grouped fields.
- You can make a **clear visual distinction** between columns by using the separator component or sufficient space.

</df-md-dos>
</df-md-col-2>
<df-md-warning image="assets/img/patterns/form/anatomy_multi_columns_2.webp" image-alt="Form extended">

**Multi-column forms can disrupt the natural reading order**. Before deciding on a multi-column form, **consider alternatives** such as a multi-step form or progressive disclosure. These options work well for longer forms organized by categories, ensuring a smoother user journey and improved usability.

</df-md-warning>

## 3. Long forms

<!-- TODO put back the stepper link once next-gen stepper is done -->

You may want to start by dividing your form into multiple steps, especially if it is very lengthy. Multi-step forms are effective in avoiding long and overwhelming displays, allowing users to concentrate on the current part they are filling in. You can provide clear progression by incorporating a stepper that displays the completed, current, and upcoming steps.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/structure_long_forms_1.webp" image-alt="Long forms do's">

- Divide the steps of the form logically by placing the fields in relevant sections. The steps should follow a **logical order**.
- Place the stepper logically on the page: it should appear **above all the fields**.
- Give a label to each step and number them.
- The stepper is interactive, allowing users to click on previous steps to move back. For extra clarity or ease of use, consider incorporating a dedicated 'Back' button as an alternative navigation option.
- The **'Next' button is a primary button**.
- If it's relevant, you can provide a review step at the end of the form.

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/structure_long_forms_2.webp" image-alt="Long forms don'ts">

When to avoid multi-step forms:

- When users need to see the entire form at a glance, to compare and read the information between the different steps of the form.
- When the entire form has a **low number of fields**, display it in a single view. Otherwise, you will create several light steps in terms of content, which will increase users' frustration when filling out the form.
- When it is **difficult to determine the order** in which users fill out the form: multi-step forms have a prescribed order of completion.

</df-md-donts>
</df-md-col-2>
<df-md-dos image="assets/img/patterns/form/structure_long_forms_3.webp" image-alt="Long forms do's">

- You can also use **accordions to divide a complex long form** in different steps.
- If you choose to initially hide some content in collapsed accordions, make sure that an action such as a “next” button opens accordions to display following content.

</df-md-dos>

# Mandatory Fields

To ensure a successful form submission, it is crucial to clearly **indicate the required fields** that users need to complete.

<df-md-dos image="assets/img/patterns/form/guide_mandatory.webp" image-alt="Mandatory fields" class="d-block mb-5">

- If there are more than one mandatory fields, you can use a red asterisk (\*) as an indicator. **Always give its caption** and generally place it at the beginning of the form.
- If there are **very few mandatory fields**, you can mention "(mandatory)" in brackets next to them.
- If there are **very few optional fields**, you can mention "(optional)" in brackets next to them.
- **If all fields are required**, use a red asterisk (\*) as an indicator: it will help to remind users that they need to fill out all of them. Or you can provide a clear "All fields are mandatory" instruction at the beginning of the form.
- Generally aim for simplicity, if a field is optional, consider removing it from the form.

</df-md-dos>

<df-md-alert type="info" title="In certain forms, mandatory fields don't need to be specified">

It's the case if there are very little fields and it is obvious that they all have to be filled for the completion of the task like login forms.

</df-md-alert>

---

# Labels and inputs

## 1. Label positioning and alignment

Labels play a crucial role, as they serve as the primary reference for users when filling out the form. It's important to provide short and clear descriptions for each input component in the form. To maintain good consistency, select and adhere to a **single label placement throughout the form**.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/anatomy_label_1.webp" image-alt="Top aligned labels">

- **Top-aligned labels** are recommended since they facilitate readability. Considering responsiveness, fields will fit easier on different screens. Take into account that this will increase quickly the form length as it requires vertical space.

</df-md-dos>
<df-md-dos image="assets/img/patterns/form/anatomy_label_2.webp" image-alt="Side-aligned labels">

- **Side-aligned labels** require more horizontal space, so you are limited on label length. Use this option for common and short forms. In this case, it's best to right-align the text label next to the field. Be careful if you are building a vertical form, as this placement of labels does not facilitate a natural reading order.

</df-md-dos>
</df-md-col-2>

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/anatomy_label_4.webp" image-alt="End-aligned labels">

- To enhance readability, use an **end-aligned label** instead of a start-aligned one as it reduces the distance between the label and the field.
- To maintain good consistency, select and adhere to a **single label placement throughout the form**.
- By placing text field labels close to their corresponding inputs, excessive eye movements are minimized, leading to faster completion times.

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/anatomy_label_3.webp" image-alt="Start-aligned labels">

- **Start-aligned labels** can result in longer completion times, due to the visual distance between the label and the input field. This effect is more pronounced when labels are shorter in length.

</df-md-donts>
</df-md-col-2>

## 2. Input size

Adapt the size of the field to be proportional to the amount of information expected. Your form will be less crowded and your users will see the expected information through this visual constraint.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/coherence_good_practice_3.webp" image-alt="Input size good practice">

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/coherence_good_practice_4.webp" image-alt="Input size bad practice">

</df-md-donts>
</df-md-col-2>

## 3. Placeholder

**Placeholders can be used to give a concrete example of the required format**, especially when it's technical and uncommon. Don't forget that a placeholder disappears as soon as users click on the field, so don't use it to provide essential information to fill out the form. Placeholders should be used sparingly: assess whether there is a real need to show the example so as not to overload the form.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/coherence_good_practice_3.webp" image-alt="Input placeholder good practice">

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/guide_placeholder_2.webp" image-alt="Input placeholder bad practice">

</df-md-donts>
</df-md-col-2>

## 4. Inline help text

Use inline help text when you need to give users some directives on the required format, the number of characters, or some context. It's a way to **provide help that is easily readable and accessible anytime**. Again, you have to think about the necessity to use it, in order to avoid overloading the form. Be clear on the instruction and don't use complex words.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/guide_inline_1.webp" image-alt="Inline help text good practice">

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/guide_inline_2.webp" image-alt="Inline help text bad practice">

</df-md-donts>
</df-md-col-2>

## 5. Tooltip

You can attach a [tooltip](/components/tooltip) to any form element in order to provide a short description or additional information. It must appear next to the field label.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/guide_tooltip1.webp" image-alt="Tooltip good practice">

- In forms, use the **info icon** to indicate the availability of the tooltip.
- Make sure that the tooltip content is relevant to the form field it is associated with.
- Maintain a consistent design and placement throughout the form.
- Tooltip **content has to be short**, brief, and helpful: it could give information on where to find specific data, and support or answer potential questions users may ask.

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/guide_tooltip2.webp" image-alt="Tooltip bad practice">

- Avoid overloading your form with tooltips: use them sparingly.
- Tooltips are user-triggered, so don't use them to display information that's vital for task completion.

</df-md-donts>
</df-md-col-2>

## 6. Progressive disclosure

Progressive disclosure consists of **presenting only the elements that are necessary or required at a given time**. Based on user selection, use progressive disclosure to surface new content that concerns the selected choice: it could be a new form that's part of a category within the related field. By hiding a part of the form content, it makes it lighter. But ensure that users don't need to see all the content to perform their main task.

<df-md-dos image="assets/img/patterns/form/long_progress.webp" image-alt="Progressive disclosure good practice">

- Disclosures are **hidden** by default. If the content needs to be displayed, consider a different design solution.
- Progressive disclosure is triggered by a field option. Display the revealed field **just below the trigger option**, to clearly show the result of the user's action.
- Use the progressive disclosure **only for single select fields**.
- Don't hide the revealed content until the user **deselects** it.
- If the user changes the selection, do not display the previous and new impacted content at the same time.
- Avoid using progressive disclosure for fields that have a **large number of options**.
- Beware of misusing progressive disclosure in a form, as it can **increase the user's cognitive load**.

</df-md-dos>

## 7. Writing good labels

**The phrasing** of your questions is crucial. Be concise and direct, avoiding lengthy sentences. For instance, instead of asking a yes/no question, consider using a checkbox with an affirmative sentence.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/coherence_good_practice_1.webp" image-alt="Label good practice">

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/coherence_good_practice_2.webp" image-alt="Label bad practice">

</df-md-donts>
</df-md-col-2>

<df-demo-alert-ux-guidelines />

---

# Action buttons

## 1. Buttons placement

[Buttons](/components/button) within a form should have clear labels and be logically positioned, facilitating user interaction and providing a clear understanding of the available actions.

<df-md-dos image="assets/img/patterns/form/action_buttons_buttons_placement_4.webp" image-alt="Buttons placement">

- Place actions buttons after the last **required field** of a form and make sure they are clearly visible, so that users will see them following their natural and logical order of completion.
- Most importantly ensure that **buttons** are consistently placed across all forms in your product. Users are accustomed to a specific button placement, and a change in positioning can cause confusion.
- Make a clear **visual distinction** between primary and secondary actions using the appropriate button variants.
- When relevant, you may include a 'Clear' button that enables users to easily delete all their input data. When you do so make sure to use a secondary button style.

</df-md-dos>
<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/action_buttons_buttons_placement_1.webp" image-alt="Buttons placement DOs">

- Preferably place the action buttons on the right side, with the primary button facing out.

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/action_buttons_buttons_placement_2.webp" image-alt="Buttons placement DON'Ts">

- Don’t place the action buttons far from the form space.

</df-md-donts>
</df-md-col-2>

<df-md-col-item>

![Buttons placement examples](assets/img/patterns/form/action_buttons_buttons_placement_3.webp)

</df-md-col-item>

## 2. Buttons to navigate in multi-step forms

In multi-step forms, it's common to have more than two buttons, including 'Back' and 'Next'.

<df-md-dos image="assets/img/patterns/form/action_buttons_multi_step_1.webp" image-alt="Buttons multi-step">

- As the left side is often associated with the previous action, and the right side with the next action, it is recommended to align the **'Back' button on the left**, and the **‘Next’ button on the right**.
- We recommend using the **Tertiary button component for the navigation actions**. Be sure to use the correct wording that refers to the consequences of the action.
- Be careful not to display the 'Back' and 'Next' buttons too close to one another to avoid user misclicks.

</df-md-dos>

There are two alternatives for positioning the 'Back' option in your form design. You can either place it above the form, as users are accustomed to using the browser back button, or you can put it on the same level as the other action buttons.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/action_buttons_multi_step_2.webp" image-alt="Buttons multi-step DOs">

</df-md-dos>
<df-md-dos image="assets/img/patterns/form/action_buttons_multi_step_3.webp" image-alt="Buttons multi-step DON'Ts">

</df-md-dos>
</df-md-col-2>

## 3. Recommended button variants

To remain logical and ensure that your choice matches the purpose of the form, follow these common practices:

| Button | Description                                                        | Component type                                                       |
| ------ | ------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Submit | It enables users to send the information they have entered         | <df-md-badge class="me-2" type="info">Primary button</df-md-badge>   |
| Clear  | It allows users to erase the information they have entered         | <df-md-badge class="me-2" type="info">Secondary button</df-md-badge> |
| Cancel | It returns users to their previous task                            | <df-md-badge class="me-2" type="info">Secondary button</df-md-badge> |
| Back   | In multi-step forms, it allows users to move back to previous step | <df-md-badge class="me-2" type="info">Link button</df-md-badge>      |
| Next   | In multi-step forms, it allows users to move back to previous step | <df-md-badge class="me-2" type="info">Link button</df-md-badge>      |

<df-md-alert type="warning">

Avoid generic terms such as "submit" to name buttons: be specific and try to use concrete words related to users' tasks.

</df-md-alert>

<df-demo-alert-ux-guidelines />

---

# Errors and feedback

## 1. Inline validation

The interface should provide feedback as quickly as possible. The sooner users are informed of errors, the sooner they can correct them. Inline validation appears dynamically and helps users to correct their errors as they fill in the form. Ideally, all validation should be inline and in real time.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/errors_inline_1.webp" image-alt="Inline errors">

- The error message has to be <strong>displayed below the field in red</strong>. While remaining clear and concise, adapt the message to what's causing the error.
- If the field has inline help text and an error occurs, the validation error message should replace it.

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/errors_inline_2.webp" image-alt="Buttons multi-step">

- Don't allow the user to type characters that are not accepted, or to type more characters than the amount preset.
- Don’t overcrowd your form by keeping help text displayed when there is an error message.

</df-md-donts>
</df-md-col-2>
<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/errors_inline_3.webp" image-alt="Inline errors">

- **Use eager validation**: at first validate after the user has interacted with the field and left it. Then keep the error message displayed while the user is correcting it, but remove it as soon as the input is valid.
- For interdependent fields, check the fields after the user completes them all. In the case the fields' interdependence logic is not respected or if they don't match, display the error message. Wait until the user corrects the error before removing the validation error message.

</df-md-dos>
<df-md-donts image="assets/img/patterns/form/errors_inline_4.webp" image-alt="Buttons multi-step">

- **Don’t apply inline validation on empty fields** since they have no value. In case a mandatory field is left empty, the users will be notified when they trigger the CTA button on the form.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="tip">

For more information on error writing you can refer to the [Amadeus Writing Style Guide](https://amadeusworkplace-my.sharepoint.com/personal/brecht_algoet_amadeus_com/_layouts/15/AccessDenied.aspx?Source=https%3A%2F%2Famadeusworkplace%2Dmy%2Esharepoint%2Ecom%2F%3Aw%3A%2Fr%2Fpersonal%2Fbrecht%5Falgoet%5Famadeus%5Fcom%2FDocuments%2FMerlin%2FStyle%20guides%2FAmadeus%20UX%20Writing%20Style%20Guide%2Edocx%3Fd%3Dw414363b6793f421d85e2e66bdb6330dc%26csf%3D1%26web%3D1%26e%3DdOAGIh&correlation=fa51b2a1%2D100e%2D0000%2D6b9b%2D955a418e58bf&Type=item&name=410004c8%2D1c05%2D4720%2D9652%2Def127cab7b6d&listItemId=484&listItemUniqueId=414363b6%2D793f%2D421d%2D85e2%2De66bdb6330dchttps://amadeusworkplace-my.sharepoint.com/personal/brecht_algoet_amadeus_com/_layouts/15/AccessDenied.aspx?Source=https%3A%2F%2Famadeusworkplace%2Dmy%2Esharepoint%2Ecom%2F%3Aw%3A%2Fr%2Fpersonal%2Fbrecht%5Falgoet%5Famadeus%5Fcom%2FDocuments%2FMerlin%2FStyle%20guides%2FAmadeus%20UX%20Writing%20Style%20Guide%2Edocx%3Fd%3Dw414363b6793f421d85e2e66bdb6330dc%26csf%3D1%26web%3D1%26e%3DdOAGIh&correlation=fa51b2a1%2D100e%2D0000%2D6b9b%2D955a418e58bf&Type=item&name=410004c8%2D1c05%2D4720%2D9652%2Def127cab7b6d&listItemId=484&listItemUniqueId=414363b6%2D793f%2D421d%2D85e2%2De66bdb6330dc).

</df-md-alert>

## 2. Error alert messages

Use the alert to warn users that something went wrong: it must clearly explain what the issue is, and provide guidance on how to solve it. While remaining brief, group the errors that have occurred into a single alert by using bullet points.

<df-md-dos image="assets/img/patterns/form/errors_alert.webp" image-alt="Error alert message">

- Error alert should appear **after the user attempts to submit data**
- The error alert does not disappear until the user triggers the CTA again
- If the errors are partially corrected, the alert message is updated
- When an alert displays an error message regarding one or more fields, scroll automatically to the first corresponding field so users don’t have to search throughout the form. Similarly, for screen readers, when closing the alert, set the focus on the first invalid field.

</df-md-dos>

In forms, the alert is triggered by a button: it could be the main page call to action (CTA) button, or a contextual CTA button linked to a specific part.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/errors_alert_1.webp" image-alt="Error alert">

- A page alert is triggered by the main page CTA, usually a **primary button**
- Since this alert is covering the page, **it must be closable**

</df-md-dos>
<df-md-dos image="assets/img/patterns/form/errors_alert_2.webp" image-alt="Error alert">

- A basic alert is contextual and can be used in a form section or a modal, most often triggered by a contextual CTA.
- This alert **should not be closable**, so users always know the system status.

</df-md-dos>
</df-md-col-2>

## 3. Success feedback

Give feedback to users when they interact with certain elements of your form or have completed it.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/form/success_feedback_1.webp" image-alt="Success feedback">

- Inform users when **data is being uploaded** (you can use a progress bar or a spinner in button).
- Inform users when data has been **successfully uploaded**.
- If data hasn’t been uploaded successfully, **display an error message** and make sure users are able to retry.

</df-md-dos>
<df-md-dos image="assets/img/patterns/form/success_feedback_2.webp" image-alt="Success feedback">

- Always inform users when they have **successfully completed** a form (with a dedicated page or components such as the alert and toast).
- Navigate users to the expected destination or offer them **relevant follow-up actions** when they have completed a form.

</df-md-dos>
</df-md-col-2>

---

# Accessibility

### [1.1.1 Non-text content](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#text-equiv)

All non-text content that is presented to the user has a text alternative that serves the equivalent purpose.

### [2.1.1 Keyboard accessible](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation)

All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes.

### [2.1.2 No keyboard trap](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation)

If keyboard focus can be moved to a component of the page using a keyboard interface, then focus can be moved away from that component using only a keyboard interface.

### [3.2.1 On focus](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#consistent-behavior)

When any user interface component receives focus, it does not initiate a change of context.

### [3.3.1 Error identification](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#minimize-error)

If an input error is automatically detected, the item that is in error is identified and the error is described to the user in text.

### [3.3.2 Labels or instructions](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#minimize-error-cues)

When any user interface component receives focus, it does not initiate a change of context.

---

# Related Components

## Form elements

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/button"></df-md-card>
<df-md-card link="/components/checkbox"></df-md-card>
<df-md-card link="/components/datepicker"></df-md-card>
<df-md-card link="/components/dropdown"></df-md-card>
<df-md-card link="/components/input"></df-md-card>
<df-md-card link="/components/radio"></df-md-card>
<df-md-card link="/components/select"></df-md-card>
<df-md-card link="/components/toggle"></df-md-card>
</div>

## Error and information

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/alert"></df-md-card>
<!-- TODO uncomment once next-gen stepper is done -->
<!-- <df-md-card link="/components/stepper"></df-md-card> -->
<df-md-card link="/components/tooltip"></df-md-card>
</div>

## Form containers

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/accordion"></df-md-card>
<df-md-card link="/components/card"></df-md-card>
<df-md-card link="/components/modal"></df-md-card>
</div>
