---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/buttongroup/guidelines/anatomy_light.webp" darkurl="assets/img/components/buttongroup/guidelines/anatomy_dark.webp" alt="Button Group anatomy" widthpx="864" heightpx="1078" widthpct="100"></df-md-img>

A button group is built from a set of button instances sharing a common container:

1. Container **(1)**: A horizontal or vertical frame that holds the buttons and enforces visual connection between them.
2. Buttons **(2)**: Two or more button instances. In the Basic configuration the first button is solid (primary); subsequent buttons are outline (secondary).
3. Dropdown **(3)**: Optional. Only in the With dropdown configuration — replaces the last button with a Dropdown to expose overflow actions.

# Main variants: Do/Don’t

## Basic

<df-md-img containmode url="assets/img/components/buttongroup/guidelines/basic_light.webp" darkurl="assets/img/components/buttongroup/guidelines/basic_dark.webp" alt="Button Group basic variant" widthpx="1230" heightpx="200" widthpct="100"></df-md-img>

Basic groups a primary action (solid) with secondary actions (outline) in a shared container. The actions are independent, clicking one does not affect the others.

Use it to **surface a set of related actions with a clear hierarchy between the primary and its alternatives**.

<df-md-col-2>
<df-md-dos>

- Use Basic when you need a primary action alongside related secondary actions in a compact space — such as an 'Export' button with 'Share' and 'Print' alternatives. The solid first button draws attention to the main action while the outline buttons remain available without competing.

</df-md-dos>
<df-md-donts>

- **Don't use Basic when all actions have equal priority** - use Checkbox group or standalone outline buttons instead. Avoid using Basic to group unrelated actions just because they appear in the same area.

</df-md-donts>
</df-md-col-2>

## With dropdown

<df-md-img containmode url="assets/img/components/buttongroup/guidelines/with_dropdown_light.webp" darkurl="assets/img/components/buttongroup/guidelines/with_dropdown_dark.webp" alt="Button Group with dropdown variant" widthpx="1258" heightpx="200" widthpct="100"></df-md-img>

With dropdown extends the Basic configuration by replacing the last button with a Dropdown, allowing overflow or less frequent actions to be tucked away.

**Use it when the action set is longer than three items** but a single trigger would obscure the most-used actions.

<df-md-col-2>
<df-md-dos>

- Use dropdown when the group has more than three actions but most users will only need the first one or two. The dropdown keeps the interface clean while still surfacing all options on demand.
- Dropdown should always be the last button and use the outline style to indicate it is secondary to the main actions.

</df-md-dos>
<df-md-donts>

- Don't use dropdown when all actions are equally frequent. If users regularly open the dropdown, promote those actions to visible buttons. Don't use it purely to save space when the full set of actions is small enough to show directly.
- Don't use split dropdowns in a button group, it creates a confusing visual hierarchy and breaks the connected appearance of the group.

</df-md-donts>
</df-md-col-2>

# Other variants:

## Checkbox group

<df-md-img containmode url="assets/img/components/buttongroup/guidelines/checkbox_group_light.webp" darkurl="assets/img/components/buttongroup/guidelines/checkbox_group_dark.webp" alt="Button Group checkbox variant" widthpx="1230" heightpx="200" widthpct="100"></df-md-img>

Checkbox group **allows multiple buttons to be active simultaneously**. All buttons use the solid appearance, and each active state is independent of the others.

Use it for multi-select filter surfaces or any context where more than one option can be chosen at once.

<df-md-col-2>
<df-md-dos>

- Use Checkbox group for multi-select filter sets where more than one option can be active at once — such as content-type filters ('Images', 'Videos', 'Documents') or status filters ('Active', 'Pending', 'Archived').

</df-md-dos>
<df-md-donts>

- Don't use Checkbox group when only one selection is valid at a time — that is the purpose of Radio button group. Avoid labelling options as verbs in a Checkbox group; use nouns or adjectives to describe the state being toggled.

</df-md-donts>
</df-md-col-2>

## Radio button group

<df-md-img containmode url="assets/img/components/buttongroup/guidelines/radio_group_light.webp" darkurl="assets/img/components/buttongroup/guidelines/radio_group_dark.webp" alt="Button Group radio variant" widthpx="1230" heightpx="200" widthpct="100"></df-md-img>

Radio button group **presents a set of mutually exclusive options - only one can be active at a time**. All buttons use the solid appearance, with the active button visually emphasized against the others.

Use it wherever a single-select choice belongs in-context, such as view toggles, time ranges, or filter modes.

<df-md-col-2>
<df-md-dos>

- Use Radio button group for mutually exclusive choices where one option must always be selected and only one option can be active at a time (e.g. 'Grid', 'List'; 'Day', 'Week', 'Month'). The number of options should stay small (2-5) and all options must remain visible at once.

</df-md-dos>
<df-md-donts>

- Don't use Radio button group when no default selection is required, or when more than one option should be selectable simultaneously — use Checkbox group for multi-select and a dropdown for optional single-choice menus.

</df-md-donts>
</df-md-col-2>

## Orientation

<df-md-img containmode url="assets/img/components/buttongroup/guidelines/orientation_light.webp" darkurl="assets/img/components/buttongroup/guidelines/orientation_dark.webp" alt="Button Group orientation variants" widthpx="428" heightpx="480" widthpct="100"></df-md-img>

Button groups are horizontal by default, placing buttons in a row. Use the vertical orientation **when the group appears in a narrow layout**, or when label length would make the horizontal variant too wide for its container.

Maintain the same configuration logic regardless of orientation.

<df-md-col-2>
<df-md-dos>

- Use vertical orientation when the button group is placed in a sidebar, narrow panel, or stacked layout where horizontal space is limited. Vertical groups also help when button labels are long enough to create an uncomfortably wide row.

</df-md-dos>
<df-md-donts>

- Don't use vertical orientation as a default — horizontal is the standard expected layout. Only switch to vertical when there is a clear layout constraint, not simply because labels differ in length.

</df-md-donts>
</df-md-col-2>

## Spaced

<df-md-alert type="info" title="Button group composition">

This is **not** a standalone Design Factory component. It is a composition pattern that teams create by placing standard Button components side by side with consistent spacing.

This approach is intentional: a dedicated component for "buttons next to each other" would add API and maintenance complexity without adding meaningful behavior.

However for radio buttons, as the Design Factory manages the state of radio buttons through a parent component anyway, the `df-radio-button-group` component does have a `spaced` input on it, allowing to easily switch between the default joined button group and a spaced variant.

</df-md-alert>

<df-md-img containmode url="assets/img/components/buttongroup/guidelines/spaced_light.webp" darkurl="assets/img/components/buttongroup/guidelines/spaced_dark.webp" alt="Button Group spaced variant" widthpx="1088" heightpx="200" widthpct="100"></df-md-img>

The Spaced Button Group arranges individual buttons in a horizontal row with consistent gaps between them. Unlike joined button groups, each button remains visually distinct with its own border, providing clear separation between options.

Use it **when each option is independently actionable or selectable**, and no shared group behavior is required.

<df-md-col-2>
<df-md-dos>

- Use for clearly distinct actions: Each button should stand on its own without context from others
- Build it by applying layout spacing to regular buttons while keeping each button semantically independent.
- Use when actions have equal weight and can be understood in isolation.

</df-md-dos>
<df-md-donts>

- Don’t create grouping by using different spacings. If buttons belong together use the default button group
- Don’t treat this as a grouped-control variant with shared selection behavior.

</df-md-donts>
</df-md-col-2>

# Sizes

<df-md-img containmode url="assets/img/components/buttongroup/guidelines/sizes_light.webp" darkurl="assets/img/components/buttongroup/guidelines/sizes_dark.webp" alt="Button Group size variants" widthpx="1410" heightpx="452" widthpct="100"></df-md-img>

Button groups are available in three sizes that inherit directly from the Button component: Small, Medium (default), and Large.

Choose the size that matches the density of the surrounding context and apply it consistently. Mixing sizes within a group is not supported.

# Responsive behaviour

On smaller screens, button groups may stack vertically or collapse to fewer visible actions. Ensure touch targets remain at least 44 x 44 px per button. When horizontal space is constrained, switch to the vertical orientation or replace the group with a single Dropdown.

# Content/UX writing guidelines

Button labels within a group must be parallel in structure. Use all nouns, all verbs, or all adjectives.

Keep each label to one or two words. In Radio and Checkbox configurations, labels should describe the state being selected, such as "Day", "Week", or "Month", not the action of selecting it. In Basic and With dropdown configurations, labels should describe the action, such as "Export", "Share", or "Duplicate".

Don't write "Click to" or "Please". Buttons are not descriptions or instructions.

<df-demo-alert-ux-guidelines />
