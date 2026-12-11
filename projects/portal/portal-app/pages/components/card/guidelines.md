---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/card/guidelines/anatomy_light.webp" darkurl="/assets/img/components/card/guidelines/anatomy_dark.webp" alt="Anatomy of the card" widthpx="1166" heightpx="1027" widthpct="100" />

- **Image (1):** Provides visual context and supports the Card's meaning.
- **Header (2):** Introduces the Card and can contain a title, subtitle, badge, or status information that helps users understand the content at a glance. It can also contains Radio and Checkbox controls.
- **Content (3):** Provides the details users need to understand the topic.
- **Footer (4):** Optional. Contains secondary information or related actions, such as buttons or links, that help users continue or interact with the content.

# Main variants: Do/Don't

## Basic

Use this variant when the primary goal is to present information in a structured and easy-to-scan format. It can be used to display content, summaries, or statuses.

<df-md-img containmode url="/assets/img/components/card/guidelines/basic_light.webp" darkurl="/assets/img/components/card/guidelines/basic_dark.webp" alt="Basic Card variant" widthpx="910" heightpx="984" widthpct="100" />

<df-md-col-2>
<df-md-dos>

- Use consistent structures when displaying multiple Cards together.
- Use meaningful content that helps users quickly understand the subject.

</df-md-dos>
<df-md-donts>

- Don't mix unrelated content within the same Card.
- Don't use different Card structures for similar content.

</df-md-donts>
</df-md-col-2>

## With call to action

Use this variant when users are expected to interact with a specific action rather than the entire Card.

<df-md-img containmode url="/assets/img/components/card/guidelines/with_call_to_action_light.webp" darkurl="/assets/img/components/card/guidelines/with_call_to_action_dark.webp" alt="Card with call to action variant" widthpx="910" heightpx="888" widthpct="100" />

<df-md-col-2>
<df-md-dos>

- Use actions that are directly related to the Card content.
- Use clear and concise action labels.
- Help users continue, learn more, or complete a task.
- Limit the Card to a single primary action whenever possible.

</df-md-dos>
<df-md-donts>

- Don't overload the Card with buttons and links (avoid more than 3 buttons).

</df-md-donts>
</df-md-col-2>

# Other variants: Do/Don't

## As a button

Use this variant when the entire Card acts as a navigation or action trigger.

<df-md-img containmode url="/assets/img/components/card/guidelines/as_a_button_light.webp" darkurl="/assets/img/components/card/guidelines/as_a_button_dark.webp" alt="Card as a button variant" widthpx="910" heightpx="632" widthpct="100" />

<df-md-col-2>
<df-md-dos>

- Use when the Card leads to a single destination or action.
- Make the purpose of the Card clear through its title and content.
- Use the entire Card as a single interaction target.

</df-md-dos>
<df-md-donts>

- Don't add any interactive element such as buttons or links inside a clickable Card.
- Don't mix clickable and non-clickable Cards within the same collection without a clear reason.

</df-md-donts>
</df-md-col-2>

## As a checkbox

Use this variant when users need to select multiple options from a collection of Cards. The Card provides enough context to help users evaluate each option independently while supporting a clear multi-selection experience.

<df-md-img containmode url="/assets/img/components/card/guidelines/as_a_checkbox_light.webp" darkurl="/assets/img/components/card/guidelines/as_a_checkbox_dark.webp" alt="Card as a checkbox variant" widthpx="910" heightpx="864" widthpct="100" />

<df-md-col-2>
<df-md-dos>

- Use when multiple selections are allowed.
- Provide enough information for users to evaluate each option.
- Use a consistent structure across all selectable Cards.

</df-md-dos>
<df-md-donts>

- Don't use checkboxes when only one selection is allowed.
- Don't combine checkbox selection with conflicting interactions.
- Don't mix selectable and non-selectable Cards in the same group.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="info">

The Checkbox control can be visually hidden while preserving the underlying checkbox behaviour.

</df-md-alert>

## As a radio button

Use this variant when the Card represents a choice within a mutually exclusive set of options. The Card provides additional context around each option, helping users compare alternatives while making a single selection. This pattern is particularly valuable when options contain more information than a traditional radio button can accommodate.

<df-md-img containmode url="/assets/img/components/card/guidelines/as_a_radio_button_light.webp" darkurl="/assets/img/components/card/guidelines/as_a_radio_button_dark.webp" alt="Card as a radio button variant" widthpx="910" heightpx="864" widthpct="100" />

<df-md-col-2>
<df-md-dos>

- Use when only one option can be selected.
- Present enough information for users to compare options.
- Use a consistent structure across all selectable Cards.

</df-md-dos>
<df-md-donts>

- Don't combine radio button selection with conflicting interactions.
- Don't mix selectable and non-selectable Cards in the same group.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="info">

The Radio control can be visually hidden while preserving the underlying checkbox behaviour.

</df-md-alert>

# States

Cards support different visual states to communicate availability, selection, and interaction. The states applied depend on the Card variant and its purpose.

<df-md-img containmode url="/assets/img/components/card/guidelines/states_light.webp" darkurl="/assets/img/components/card/guidelines/states_dark.webp" alt="Card states" widthpx="910" heightpx="1460" widthpct="100" />

- **Default:** Shows an available option or action before interaction.
- **Hovered:** Provides pointer feedback. In a call-to-action card, the Button or Link provides its own feedback.
- **Selected:** Shows a chosen radio or checkbox option.
- **Disabled:** Shows that an option or action is unavailable. Explain why when the reason is not clear.
- **Focused:** Shows the current keyboard target separately from selection.

# Card customization

Cards are designed to be flexible and adaptable to a variety of product needs. While Design Factory provides the Card structure, spacing, padding, and interaction states, **users can customize the content placed within the Card to support their specific use cases**. The goal is to create meaningful and focused content compositions while preserving a consistent user experience across products.

## Content

Build Cards around a single topic, entity, or task.

<df-md-col-2>
<df-md-dos>

- Prioritize the most important information near the top.
- Use the Header, Content, and Footer hierarchy whenever possible.
- Keep content focused on a single topic.
- Use supporting elements such as badges when they add value.

</df-md-dos>
<df-md-donts>

- Don't mix unrelated information in the same Card.

</df-md-donts>
</df-md-col-2>

## Density

Cards should remain easy to scan and understand. Favor concise content that helps users quickly identify key information.

<df-md-col-2>
<df-md-dos>

- Use short titles and concise descriptions.
- Include only the information necessary to support the user's task.
- Break content into clear visual groups when needed.

</df-md-dos>
<df-md-donts>

- Don't use Cards to display large blocks of content.
- Don't sacrifice readability to fit more information.

</df-md-donts>
</df-md-col-2>

## Image gap

The Card component supports different image placements to accommodate a variety of content needs. Images can either span the full width of the Card or be displayed within the Card's content area with surrounding spacing. This flexibility allows teams to adjust the visual emphasis. Don't mix both configurations in the same context, product.

# Content/UX writing guidelines

Start the card with a clear, concise title that describes its content or destination. Keep supporting text short and scannable, and avoid repeating the title. When the card has a call to action, use a specific verb label such as "View details" or "Book now" rather than generic text like "Click here".

<df-demo-alert-ux-guidelines />
