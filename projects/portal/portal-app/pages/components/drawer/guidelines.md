---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/drawer/guidelines/anatomy_light.webp" darkurl="assets/img/components/drawer/guidelines/anatomy_dark.webp" alt="Anatomy of the Drawer component" widthpx="1144" heightpx="832" widthpct="100"></df-md-img>
<df-md-caption>Anatomy full configuration</df-md-caption>

The Drawer is composed of the following elements:

- **Header (1)**: The top section. It usually contains a title that clearly communicates the purpose of the Drawer and an optional close button that is always visible.
- **Body (2)**: The main content area. It hosts the contextual information or interactive elements such as forms, filters, or details.
- **Resizer (3)**: Allows users to adjust the drawer's dimensions.
- **Backdrop (4)**: An optional layer that appears behind the Drawer when using an overlay configuration.
- **Footer (5)**: Placed at the bottom of the drawer and is used for primary and secondary actions, such as "Apply," "Cancel," or "Save."
- **Close button (6)**: The most explicit way for users to dismiss the drawer whenever they want.

# Overlay Drawer

The Overlay Drawer **appears on top of the page content** and is **anchored to one edge of the viewport**. It temporarily covers part of the main interface and **can include a semi-transparent backdrop** to keep the user's attention on the Drawer content. This variant is best for **tasks that require focus**. The Overlay Drawer has a light shadow applied to it.

<df-md-img containmode url="assets/img/components/drawer/guidelines/overlay_backdrop_light.webp" darkurl="assets/img/components/drawer/guidelines/overlay_backdrop_dark.webp" alt="Overlay Drawer with backdrop and shadow variants" widthpx="1112" heightpx="808" widthpct="100"></df-md-img>
<df-md-caption>Overlay Drawer: with backdrop (left) and with shadow only (right)</df-md-caption>

<df-md-col-2>
<df-md-dos>

- Add a **semi-transparent backdrop to visually separate** the Overlay Drawer and prevent interaction with the underlying page (optional).

</df-md-dos>
<df-md-donts>

- **Don't place complex or long workflows** inside an Overlay Drawer.
- **Don't open a Drawer on top of another** because stacking Drawers creates confusion.
- **Don't allow interaction with the page behind** the Drawer when a backdrop is present.

</df-md-donts>
</df-md-col-2>

# Inline Drawer

**The Inline Drawer is integrated into the page layout** rather than floating above it. When opened, **it pushes or shifts the surrounding content** to make space, so the main page remains visible and interactive. This variant is **ideal for tasks that complement the primary content**, such as showing additional details or configuration options, without isolating the user from the rest of the interface. It feels like part of the page rather than a separate layer, and **it does not use a backdrop overlay**.

<df-md-img containmode url="assets/img/components/drawer/guidelines/inline_light.webp" darkurl="assets/img/components/drawer/guidelines/inline_dark.webp" alt="Inline Drawer" widthpx="464" heightpx="808" widthpct="100"></df-md-img>
<df-md-caption>Inline Drawer</df-md-caption>

<df-md-col-2>
<df-md-dos>

- Use an Inline Drawer **when you want to keep the main content visible and allow users to interact with both** areas at the same time.
- Make sure **the Drawer feels integrated into the page layout** and does not look like a floating element.
- **Keep the Drawer width reasonable** so the main content remains usable and readable.

</df-md-dos>
<df-md-donts>

- **Don't add a backdrop layer** because Inline Drawers are meant to coexist with visible content.
- **Avoid stacking multiple Inline Drawers** because this creates complexity and confusion.

</df-md-donts>
</df-md-col-2>

# Interactions

## Resize the Drawer

**Resizing gives users flexibility to adjust the Drawer's dimensions** based on their needs. This interaction is especially useful when the Drawer contains detailed content that benefits from more space.

The Drawer includes a resizer handle placed on the edge where resizing makes sense:

- **Vertical resizing for Drawers anchored at the top or bottom.**
- **Horizontal resizing for Drawers anchored on the left or right.**

Users can click and drag the handle to increase or decrease the Drawer's size. The resizing should feel smooth and responsive, with clear visual feedback during the drag action.

<df-md-img containmode url="assets/img/components/drawer/guidelines/resizable_light.webp" darkurl="assets/img/components/drawer/guidelines/resizable_dark.webp" alt="Resizable Drawer" widthpx="466" heightpx="807" widthpct="100"></df-md-img>
<df-md-caption>Drawer with resize handle</df-md-caption>

<df-md-col-2>
<df-md-dos>

- **Start with an initial size that fits the content perfectly** so users do not need to resize immediately.
- **Allow resizing only within reasonable limits** to keep the layout usable.
- **Set a maximum width around 2/3 of the viewport** so the Drawer never takes over the entire screen.
- **Keep resizing smooth and responsive** with clear visual feedback during the drag action.

</df-md-dos>
<df-md-donts>

- **Don't make the initial size too small or too large** because users expect it to feel right for the content.

</df-md-donts>
</df-md-col-2>

## Close the Drawer

Closing the Drawer is essential for user control and a smooth experience. **Users should always have clear, predictable ways to dismiss the Drawer** without confusion or frustration.

<table class="table align-middle">
<thead>
<tr>
<th style="width: 50%;">Method</th>
<th style="width: 50%;">Options</th>
</tr>
</thead>

<tbody>
<tr>
<td>

**Close Button**

The most explicit and reliable method. It should always be visible in the header, easy to identify, and accessible via keyboard. Use a familiar icon (usually an "X") and provide an accessible label for screen readers.

</td>
<td>

<df-md-img containmode url="assets/img/components/drawer/guidelines/closebutton_light.webp" darkurl="assets/img/components/drawer/guidelines/closebutton_dark.webp" alt="Close button interaction" widthpx="928" heightpx="1198" widthpct="100"></df-md-img>

</td>
</tr>

<tr>
<td>

**Clicking on the backdrop** _(Overlay Drawer only)_

When a semi-transparent backdrop is used, clicking outside the Drawer can close it. This should be optional.

</td>
<td>

<df-md-img containmode url="assets/img/components/drawer/guidelines/closeclick_light.webp" darkurl="assets/img/components/drawer/guidelines/closeclick_dark.webp" alt="Close by clicking backdrop" widthpx="1178" heightpx="1198" widthpct="100"></df-md-img>

</td>
</tr>

<tr>
<td>

**Action completion**

When the Drawer is used for tasks like applying filters or saving settings, completing the main action can close the Drawer automatically. This should feel logical and expected, not abrupt.

</td>
<td>

<df-md-img containmode url="assets/img/components/drawer/guidelines/action_light.webp" darkurl="assets/img/components/drawer/guidelines/action_dark.webp" alt="Close on action completion" widthpx="928" heightpx="1198" widthpct="100"></df-md-img>

</td>
</tr>

<tr>
<td>

**Keyboard interaction**

Support the Escape key to close the Drawer quickly.

</td>
<td>

<df-md-img containmode url="assets/img/components/drawer/guidelines/keyboard_light.webp" darkurl="assets/img/components/drawer/guidelines/keyboard_dark.webp" alt="Close via keyboard" widthpx="1206" heightpx="1198" widthpct="100"></df-md-img>

</td>
</tr>
</tbody>

</table>

## Scroll in body

When the content inside the Drawer exceeds the available space, **scrolling becomes necessary to maintain usability and clarity**. The scroll should be handled in a way that keeps essential elements accessible at all times.

- The body of the Drawer should support vertical scrolling when content is long.
- The header and footer remain fixed so users can always see the title and key actions while scrolling through the content.

<df-md-img containmode url="assets/img/components/drawer/guidelines/scroll_light.webp" darkurl="assets/img/components/drawer/guidelines/scroll_dark.webp" alt="Scroll behaviour in the Drawer body" widthpx="464" heightpx="807" widthpct="100"></df-md-img>
<df-md-caption>Drawer with scrollable body content</df-md-caption>

# Responsive behaviour

Drawers should adapt to different screen sizes without breaking the user's sense of context. The goal is to maintain usability and clarity whether on desktop or mobile.

## Desktop behaviour

On desktop, the Drawer acts as **a secondary panel that slides in from one edge of the screen** without taking over the entire viewport. To maintain clarity and avoid disrupting the workflow, the Drawer should never occupy the full width (for left and right anchored Drawers) or the full height (for top and bottom anchored Drawers). It is recommended to leave at least one-third of the main content visible.

## Mobile behaviour

On smaller screens, the Drawer transforms into a full-screen view, **occupying the entire width and height of the viewport**. This approach ensures clarity and usability on devices where partial overlays can feel confusing. While open, the main content is hidden, and the user's focus shifts entirely to the Drawer. A clear close option is essential for easy navigation. This mobile behaviour supports the same tasks as desktop but optimizes for touch interaction and limited space.

<df-md-img containmode url="assets/img/components/drawer/guidelines/mobile_light.webp" darkurl="assets/img/components/drawer/guidelines/mobile_dark.webp" alt="Drawer on mobile" widthpx="525" heightpx="1001" widthpct="100"></df-md-img>
<df-md-caption>Full-screen Drawer on mobile</df-md-caption>

# Content/UX writing guidelines

When writing for Drawers, start by **making the header clear and descriptive** so users immediately understand the purpose, like "Filter Options" or "Edit Settings." **Keep the tone simple and direct**, avoiding jargon or vague terms. **In the body, use concise helper text only when necessary** and ensure all fields have visible labels for clarity and accessibility. **For actions, prioritize clarity**: the buttons should state exactly what they do, such as "Apply Filters" or "Save Changes," instead of generic words like "OK." Finally, **maintain consistency in tone across all elements**: friendly, professional, and focused on guiding the user through a short, contextual task without overwhelming them.

<df-demo-alert-ux-guidelines />
