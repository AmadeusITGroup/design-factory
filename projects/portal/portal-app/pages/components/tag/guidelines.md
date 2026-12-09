---
order: 1
---

<df-md-alert type="info" title="Badge component split">

The former Badge component has been split into Badge and Tag. Informational (badge) and interactive (tag) use cases now have dedicated components, providing clearer semantics and more predictable behavior.

</df-md-alert>

# Anatomy

A tag is an interactive component that may contain an icon, a label and a closable button.

<df-md-img containmode url="/assets/img/components/tag/anatomy_light_2x.webp" darkurl="/assets/img/components/tag/anatomy_dark_2x.webp" alt="Tag anatomy: 1, optional leading icon; 2, label; 3, optional close button" widthpx="656" heightpx="572" widthpct="100"></df-md-img>

**Icon (1)** is optional and adds semantic value to increase context comprehension.

**Label (2)** communicates the Tag meaning in text.

**Close button (3)** is optional, it allows users to dismiss the tag.

<df-md-alert type="info" title="Interactivity">

Tags are inherently interactive components. They must either trigger an action when clicked or provide a close button. Actionable and closable behaviors are mutually exclusive. For static information with no user interaction, use a badge. A passive tag (`[closable]="false"`) is the narrow exception: use it only for a tag that is removable elsewhere, such as in the A2UI catalog, when its removal is not available in the current context.

</df-md-alert>

# Main variants

## Closable tag

A closable tag is useful when the tag represents a piece of user-controlled state that can be removed, but where clicking the tag itself has no meaningful secondary action.

<df-md-img containmode url="/assets/img/components/tag/closable_light_2x.webp" darkurl="/assets/img/components/tag/closable_dark_2x.webp" alt="A Tag with a close button for removing it" widthpx="342" heightpx="176" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use a closable tag for applied filters. Removing the tag should remove the filter and immediately update the results.
- Use a closable tag to give users control over temporary UI states (eg. active search criteria or optional preferences).

</df-md-dos>
<df-md-donts>

- Don't use a closable tag for persistent metadata or status information. Use a badge instead.
- Don't use a closable tag when removing it has destructive or high-impact implications.

</df-md-donts>
</df-md-col-2>

## Actionable tag

An actionable tag makes choices visible and easy to adjust. They help users quickly select, compare, and refine options while keeping the current state clear and accessible.

<df-md-img containmode url="/assets/img/components/tag/selectable_light_2x.webp" darkurl="/assets/img/components/tag/selectable_dark_2x.webp" alt="Actionable tags shown in unselected and selected states" widthpx="294" heightpx="248" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use an actionable tag when users may select multiple options from a set.
- Use an actionable tag to help users refine content, search results, recommendations, or settings.

</df-md-dos>
<df-md-donts>

- Don't use an actionable tag to trigger an action unrelated to selection, use a button instead.
- Don't use an actionable tag to represent status or metadata that users are not actively choosing.

</df-md-donts>
</df-md-col-2>

# Appearance variants

## Soft (default), Outline

Tag has two appearances: **Soft** as the default, uses a tinted background visually differentiating it from the badge component while keeping a strong visual presence. **Outline** uses a border. These variants differ in visual presentation, but they are equal choices. Semantic meaning, hierarchy and priority come from the label/status, not from choosing Soft or Outline.

<df-md-img containmode url="/assets/img/components/tag/main_solid_light_2x.webp" darkurl="/assets/img/components/tag/main_solid_dark_2x.webp" alt="Soft tag with a tinted background beside an outline tag with a border" widthpx="578" heightpx="176" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- **Use tags consistently within a collection.** Tags work best when displayed as a recognizable set of related labels.
- **Confirm the background and text combination passes WCAG 2.2 AA.**
- Prefer **outline appearance when a tag is used inside a select or multiselect** component.

</df-md-dos>
<df-md-donts>

- **Don't use tags for read-only information**, if users cannot interact with the element, use a badge instead.
- **Don't create tags without a clear interaction**, a tag should always provide a meaningful action.

</df-md-donts>
</df-md-col-2>

# Colors

Colors allow users to better categorize content in a tag collection, effectively improving recognition and reducing the effort required to scan and differentiate items. **Blue ("Info" variant) is the default color** and should be used unless a specific categorization need exists.

<df-md-img containmode url="/assets/img/components/tag/colors_light_2x.webp" darkurl="/assets/img/components/tag/colors_dark_2x.webp" alt="Tag categories shown with different soft and outline colors" widthpx="716" heightpx="392" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- **Use colors consistently.** Apply the same color to the same category throughout the experience.
- **Keep color meanings simple and memorable.** Limit the number of categories displayed together to help users build recognition over time.

</df-md-dos>
<df-md-donts>

- **Avoid semantic meaning.** Tag colors are intended for categorization, not for status awareness, severity, or system feedback. If the purpose is to communicate status, use a badge.
- Avoid introducing colors without a **clear categorization purpose**.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="info" title="White tag">

White is designed for use on dark or saturated backgrounds where colored tags would not provide sufficient contrast.

</df-md-alert>

# Sizes

Medium and Large sizes support different densities and type scales.

<df-md-img containmode url="/assets/img/components/tag/sizes_light_2x.webp" darkurl="/assets/img/components/tag/sizes_dark_2x.webp" alt="Medium and large tags with the same label, icon, and close button" widthpx="634" heightpx="192" widthpct="100"></df-md-img>

## Choose the right size

Use the size that best matches the surrounding content density and the emphasis you need. When in doubt, Medium is the Design Factory standard recommendation. Small is intentionally not available, as Medium represents the minimum size that provides a comfortable interaction target and helps prevent accidental activation of adjacent elements.

### Medium

Use as the default choice for most product surfaces.

### Large

Use alongside larger body text in spacious layouts, where a Medium tag would appear out of scale.

<df-md-alert type="info" title="Width limit">

We highly recommend to truncate the size of the tag after 30 characters (spaces included). A tooltip can then be used to let users read the full content of the tag label.

</df-md-alert>

# Interactions

Tag as an interactive component should always be either clickable or closable, except a passive tag (`[closable]="false"`), which has no interaction. Tags expose interactive states such as hover, focus, pressed, as appropriate to their behavior.

# Responsive behaviour

Tags remain attached to their associated content while the surrounding layout reflows. Individual labels remain intact, and tag collections can wrap onto additional lines as available width changes.

# Content/UX writing guidelines

Tag labels are short noun phrases or words that can be understood without punctuation or supporting sentences.

<df-demo-alert-ux-guidelines />
