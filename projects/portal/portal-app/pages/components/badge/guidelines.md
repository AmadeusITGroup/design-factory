---
order: 1
---

<df-md-alert type="info" title="Badge component split">

The former Badge component has been split into Badge and Tag. Informational (badge) and interactive (tag) use cases now have dedicated components, providing clearer semantics and more predictable behavior.

</df-md-alert>

# Anatomy

A badge contains a readable label and can include a leading icon or a dot as a semantic indicator.

<df-md-img containmode url="assets/img/components/badge/guidelines/anatomy_light.webp" darkurl="assets/img/components/badge/guidelines/anatomy_dark.webp" alt="Badge anatomy" widthpx="724" heightpx="560" widthpct="100"></df-md-img>

**Icon (1)** is optional and reinforces a familiar concept.
**Label (2)** communicates the badge meaning in text.
**Dot indicator (3)** appears in the Dot variant and carries the selected semantic status.

# Appearance variants

## Default

The Default appearance is the solid variant. Use it with the appropriate semantic status for categorization, metadata, and attributes whenever a lightweight Dot indicator is not appropriate.

<df-md-img containmode url="assets/img/components/badge/guidelines/main_solid_light.webp" darkurl="assets/img/components/badge/guidelines/main_solid_dark.webp" alt="Solid badge variant" widthpx="354" heightpx="176" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use the **Default badge** when information should stand out from surrounding content.
- Use the Default badge to **display metadata, categorization, or attributes**.
- Use the Default variant when badges need to remain **easily distinguishable in dense interfaces**.

</df-md-dos>
<df-md-donts>

- Don't use the Default variant **when a lightweight status indicator is sufficient**.
- Don't imply hierarchy through the use of Default and Dot variants. Both variants are equally important and should not communicate different levels of priority.
- Don't mix Default and Dot variants for the **same type of information within a single view**.

</df-md-donts>
</df-md-col-2>

## Dot

The Dot variant is a compact lightweight status indicator used to communicate the current state of an item.

<df-md-img containmode url="assets/img/components/badge/guidelines/main_dot_light.webp" darkurl="assets/img/components/badge/guidelines/main_dot_dark.webp" alt="Dot badge variant" widthpx="282" heightpx="176" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use **Dot only for dynamic states**; reserve it for statuses like Active, Pending, Failed, or Offline.

</df-md-dos>
<df-md-donts>

- Don't use **Dot for categorization, taxonomy, or metadata**. Dot badges are for dynamic states, not descriptive labels or static classification.

</df-md-donts>
</df-md-col-2>

## Semantic statuses

Semantic statuses communicate the meaning or state of information through a familiar and recognizable color system. Use semantic badges when the label represents a status, outcome, condition, or level of attention that users need to understand at a glance.

Available semantic statuses:

- **Info:** non-critical status, update, or state.
- **Success:** Completed, approved, valid, or successful outcomes.
- **Warning:** Conditions that may require attention or action before becoming an issue.
- **Error:** Failed, blocked, invalid, or high-priority conditions requiring resolution.
- **Neutral:** Categorization, metadata, or informational states without semantic urgency.
- **Tip:** Optional guidance, recommendations, hints, or best practices.

<df-md-img containmode url="assets/img/components/badge/guidelines/semantic_badges_light.webp" darkurl="assets/img/components/badge/guidelines/semantic_badges_dark.webp" alt="Semantic badge statuses" widthpx="612" heightpx="256" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use semantic badges to **communicate the state, outcome, or significance of information**.
- **Match the semantic color to the meaning** users would naturally expect.
- Keep the badge label **explicit and understandable** without relying on color alone.
- Use semantic badges **consistently across products and experiences**.

</df-md-dos>
<df-md-donts>

- Don't use semantic colors solely for **visual decoration**.
- Don't **assign different meanings** to the same semantic color.
- Don't **rely on color as the only way** to communicate meaning.

</df-md-donts>
</df-md-col-2>

## Non-semantic statuses

Unlike semantic statuses, non-semantic colors do not carry predefined meaning. Their purpose is categorization, differentiation, or product-specific labeling.

### Chromatic

Chromatic colors are reserved for product-specific categorization or highlighting that falls outside the standard semantic set.

<df-md-img containmode url="assets/img/components/badge/guidelines/other_chromatic2_light.webp" darkurl="assets/img/components/badge/guidelines/other_chromatic2_dark.webp" alt="Chromatic badge variants" widthpx="324" heightpx="256" widthpct="100"></df-md-img>

### White

The White badge provides a neutral, high-contrast alternative for dark surfaces and imagery when semantic colors are not appropriate.

<df-md-img containmode url="assets/img/components/badge/guidelines/other_white_light.webp" darkurl="assets/img/components/badge/guidelines/other_white_dark.webp" alt="White badge on dark background" widthpx="240" heightpx="168" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use Chromatic for **custom product taxonomies**. Apply it when your domain requires a distinct visual label that is not covered by Info, Warning, Success, or Error.
- Use White exclusively on **dark or image backgrounds**, like hero sections, dark navbars, or banners where other badge styles would be invisible.

</df-md-dos>
<df-md-donts>

- Don't use non-semantic colors as a **substitute for semantic status**.
- Don't **assign different meanings to non-semantic colors across products**. Inconsistent definitions create confusion when users move between Amadeus products.

</df-md-donts>
</df-md-col-2>

# Sizes

Small, Medium, Large, sizes support different density and type scales.

<df-md-img containmode url="assets/img/components/badge/guidelines/sizes_light.webp" darkurl="assets/img/components/badge/guidelines/sizes_dark.webp" alt="Badge sizes" widthpx="604" heightpx="192" widthpct="100"></df-md-img>

## Choose the right badge size

Use the size that best matches the surrounding content density and the emphasis you need. When in doubt, Medium is the Design Factory standard recommendation.

### Small

Use for dense tables, compact lists, and inline metadata where space is tight.

### Medium

Use as the default choice for most product surfaces, such as cards, summaries, and standard metadata.

### Large

Use alongside larger body text in spacious cards and detail views, where a Small or Medium badge would appear out of scale.

<df-md-alert type="info" title="Width limit">

We highly recommend to truncate the size of the badge after 30 characters (spaces included). A tooltip can then be used to let users read the full content of the badge label

</df-md-alert>

# Interactions

A badge is static informational content. It does not expose hover, pressed, selected, expanded, or focus states and does not trigger an action.

# Responsive behaviour

The badge remains attached to its subject while the surrounding layout reflows. Its label stays intact, and groups can wrap onto additional lines as available width changes.

# Content/UX writing guidelines

Badge labels are short noun phrases or state words that can be understood without punctuation or supporting sentences.

<df-demo-alert-ux-guidelines />
