---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/accordion/guidelines/anatomy_light.webp" darkurl="assets/img/components/accordion/guidelines/anatomy_dark.webp" alt="Accordion anatomy" widthpx="1690" heightpx="1022" widthpct="100"></df-md-img>

**Basic:**

- **Number (1):** Indicates the order or step when the accordion is used in numbered or sequential formats.
- **Title (2):** Primary label of the section; it summarizes the content.
- **Subtitle (3):** Optional secondary label used to provide additional context or clarify the scope of the section.
- **Button (4):** Optional action placed in the header for secondary or complementary tasks directly related to the panel content.
- **Accordion arrow (5):** Visual indicator of the expand/collapse state; rotates to show whether the panel is open or closed.
- **Content (6):** The information revealed when the panel is expanded; can include text, lists, media, or form elements.
- **Divider (7):** Visual separator used to distinguish between header and content for better readability.

**Radio button:**

- **Radio button (8):** Indicates exclusive selection.

# Main variants: Do/Don't

The accordion has 2 main variants depending on the types of actions.

## Basic

This is the default accordion variant. Each section can be opened or closed independently. It is useful for structuring dense information within a single page without overwhelming the user.

<df-md-img containmode url="assets/img/components/accordion/guidelines/basic_light.webp" darkurl="assets/img/components/accordion/guidelines/basic_dark.webp" alt="Basic accordion variant" widthpx="1258" heightpx="410" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use it when users only need to **focus on a few key pieces of content** on a page.
- Write short, **clear, and meaningful titles** for each section.
- Keep the **default state collapsed** to give users an overview of all topics.
- Add only relevant content inside each expanded panel to **prevent unnecessary scrolling**.
- Structure content with short paragraphs, bullet points, or subheaders when useful.
- Ensure the accordion header is a large, **easy-to-click target**.
- Keep the **same structure and layout** across your accordions.

</df-md-dos>
<df-md-donts>

- Don't nest an **accordion inside another accordion** - this significantly increases cognitive load.
- Don't overload the component with too many sections; reorganize or **group content if needed**.
- Don't use accordion if people need to open the majority of sections to have their questions answered, or to get the full story.
- Don't use overly **long or ambiguous titles**.
- Don't use **more than one subtitle position** in the same accordion (e.g. subtitle left and subtitle right).

</df-md-donts>
</df-md-col-2>

## Radio button

A mode where only one section can be opened at a time; selecting a section expands it while automatically closing the previous one, with one section always kept open. It behaves similarly to a radio button group.

<df-md-img containmode url="assets/img/components/accordion/guidelines/radioButton_light.webp" darkurl="assets/img/components/accordion/guidelines/radioButton_dark.webp" alt="Radio button accordion variant" widthpx="1258" heightpx="506" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use when the user must **make an exclusive choice** (e.g. payment method, configuration option).
- Use when the user needs to **quickly compare multiple options** without interaction conflicts.
- Ensure that the selected state is **visually distinct**.
- Use icons, badges, or indicators only when they add meaningful information.

</df-md-dos>
<df-md-donts>

- Don't use radio mode for **long text content** (collapsing/expanding repeatedly creates a poor reading experience).
- Don't include large logos or **visual elements in the header**.
- Don't use radio mode for **informational sections that are not mutually exclusive**.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="info">

This variant is most commonly used in the checkout pattern as shown in the example below

</df-md-alert>

<df-md-img containmode url="assets/img/components/accordion/guidelines/checkoutExample_light.webp" darkurl="assets/img/components/accordion/guidelines/checkoutExample_dark.webp" alt="Checkout example with radio button accordion" widthpx="1258" heightpx="522" widthpct="100"></df-md-img>

## Other variants: when to use which

### With subtitle

- Use when a title alone does not provide enough context.
- Useful for documentation topics, FAQs, and multi-level explanations.

<df-md-img containmode url="assets/img/components/accordion/guidelines/subtitles_light.webp" darkurl="assets/img/components/accordion/guidelines/subtitles_dark.webp" alt="Accordion with subtitle" widthpx="1258" heightpx="224" widthpct="100"></df-md-img>

### With action in the header

- Use when the section requires a secondary action directly related to the content, such as toggling a setting or opening an external link.
- Useful when the user needs to perform an action without opening the panel, or when the action complements the information inside the accordion.

<df-md-alert type="info">

When this variant is used, only the button becomes clickable. Clicking on the header will not expand the accordion

</df-md-alert>

<df-md-img containmode url="assets/img/components/accordion/guidelines/actionButton_light.webp" darkurl="assets/img/components/accordion/guidelines/actionButton_dark.webp" alt="Accordion with action button" widthpx="1258" heightpx="232" widthpct="100"></df-md-img>

<df-md-alert type="info">

This variant should be used as a replacement for the deprecated expandable card component.

</df-md-alert>

### With numbers

- Great for steps, instructions, or sequential processes.
- Use 1/2/3 for short lists (1 to 9 items)
- Use 01/02/03 for longer sequences (10+ items).

<df-md-img containmode url="assets/img/components/accordion/guidelines/numbered_light.webp" darkurl="assets/img/components/accordion/guidelines/numbered_dark.webp" alt="Accordion with numbers" widthpx="1258" heightpx="224" widthpct="100"></df-md-img>

### With icon

- Use only if the icon clearly enhances understanding.
- Never use an icon without a label.
- Keep icon placement consistent.

<df-md-img containmode url="assets/img/components/accordion/guidelines/icon_light.webp" darkurl="assets/img/components/accordion/guidelines/icon_dark.webp" alt="Accordion with icon" widthpx="1258" heightpx="224" widthpct="100"></df-md-img>

# Sizes

In case of doubt we recommend using to the medium size which is the standard size for Design Factory. When using a size, try to keep the same all across your pages.

<df-md-img containmode url="assets/img/components/accordion/guidelines/sizes_light.webp" darkurl="assets/img/components/accordion/guidelines/sizes_dark.webp" alt="Accordion sizes" widthpx="1258" heightpx="512" widthpct="100"></df-md-img>

# Interactions

## Expand/collapse

- Clicking the header toggles the section.
- The animation should follow DF motion principles.

<df-md-img containmode url="assets/img/components/accordion/guidelines/expand_light.webp" darkurl="assets/img/components/accordion/guidelines/expand_dark.webp" alt="Accordion expand and collapse interaction" widthpx="1258" heightpx="554" widthpct="100"></df-md-img>

# Responsive behaviour

For narrower mobile displays the accordion is to take the full width of the device when displayed.

<df-md-img containmode url="assets/img/components/accordion/guidelines/responsive_light.webp" darkurl="assets/img/components/accordion/guidelines/responsive_dark.webp" alt="Accordion responsive behaviour" widthpx="1258" heightpx="496" widthpct="100"></df-md-img>

| Screen size                                       | Component size                                                       |
| ------------------------------------------------- | -------------------------------------------------------------------- |
| L: [992px; n[<br>Desktop                          | 100% of space available for display minus 16px padding on each side. |
| M: [768px; 992px[<br>Tablets & larger smartphones | 100% of space available for display minus 16px padding on each side. |
| S: [576px; 768px[<br>Landscape phones             | 100% of space available for display minus 16px padding on each side. |
| XS: [-inf; 576px[<br>Portrait phones              | 100% of space available for display minus 8px padding on each side.  |

# Content/UX writing guidelines

Write short, clear titles that express the main idea.
Use subtitles only when additional context is necessary.
Avoid repeating the same information in both title and content.

Prioritize clarity:

- short paragraphs
- bullet points
- clear callouts when needed

Each section should convey one primary idea.
Avoid overly narrative text; keep content functional and to the point.

<df-demo-alert-ux-guidelines />
